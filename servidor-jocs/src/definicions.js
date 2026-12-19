// =============================================================================
// DEFINICIONS per a les Paraules encreuades (GET /api/definicio?ll=ca|es|en&w=paraula)
//   · castellà: DLE de la RAE (troba sol el lema: «halad» → «halar»); si falla, Wikcionario
//   · català: Viccionari (segueix les formes flexionades fins al lema) + enllaç al DIEC
//   · anglès: Wiktionary
// Les paraules del joc no porten accents: es recuperen amb la cerca del Viccionari.
// Les respostes es desen a la memòria cau de Cloudflare (30 dies; 1 dia si no s'ha trobat res).
// =============================================================================

const UA = { "User-Agent": "JocsIgnasiCorney/1.0 (https://ignasicorney.github.io/jocs/scrabble/; definicions per al joc)" };
const MAX_DEFS = 5;

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", middot: "·", laquo: "«", raquo: "»", ndash: "–", mdash: "—", hellip: "…" };
const decodifica = (s) => String(s || "").replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === "#") { const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return n ? String.fromCodePoint(n) : m; }
  const v = ENT[e.toLowerCase()]; return v == null ? m : v;
});
const neteja = (h) => decodifica(String(h || "")
  .replace(/<(style|script|sup)\b[\s\S]*?<\/\1>/gi, "")
  .replace(/<[^>]+>/g, " "))
  .replace(/\s+/g, " ").replace(/\s+([,.;:)])/g, "$1").replace(/\(\s+/g, "(").trim();
const retalla = (s, n = 320) => s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s;
const plega = (s) => String(s || "").toLowerCase().replace(/l·l|l\.l|ŀ/g, "ll").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

async function obte(url, tipus) {
  const r = await fetch(url, { headers: { ...UA, Accept: tipus === "json" ? "application/json" : "text/html" }, redirect: "follow", cf: { cacheTtl: 86400 } });
  if (!r.ok) return null;
  return tipus === "json" ? r.json().catch(() => null) : r.text();
}

// ------------------------------------------------------------------ DLE (RAE)
async function rae(w) {
  const h = await obte("https://dle.rae.es/" + encodeURIComponent(w), "text");
  if (!h) return null;
  const meta = (nom) => {
    const re1 = new RegExp("<meta[^>]+(?:name|property)=[\"']" + nom + "[\"'][^>]*content=([\"'])([\\s\\S]*?)\\1", "i");
    const re2 = new RegExp("<meta[^>]+content=([\"'])([\\s\\S]*?)\\1[^>]*(?:name|property)=[\"']" + nom + "[\"']", "i");
    const m = h.match(re1) || h.match(re2);
    return m ? decodifica(m[2]).trim() : "";
  };
  const titol = meta("og:title");
  const mt = titol.match(/^(.+?)\s*\|\s*Diccionario/i);
  if (!mt || /^diccionario/i.test(mt[1])) return null;
  const lema = mt[1].trim();
  let desc = meta("description") || meta("og:description");
  desc = desc.replace(/^[^:]*Diccionario[^:]*:\s*/i, "");
  if (!desc || /^versi[oó]n electr[oó]nica/i.test(desc)) return null;
  // la descripció porta les accepcions seguides («Tirar de un cabo… bogar. Tirar hacia sí. …»), amb número o sense
  let defs = (/(^|\s)\d{1,2}\.\s/.test(desc) ? desc.split(/\s+(?=\d{1,2}\.\s)/) : desc.split(/(?<=[.…])\s+(?=[A-ZÁÉÍÓÚÜÑ¿¡«])/))
    .map((d) => d.replace(/^\d{1,2}\.\s*/, "").trim()).filter(Boolean);
  defs = defs.slice(0, MAX_DEFS).map((d) => retalla(d));
  if (!defs.length) return null;
  return { entrades: [{ lema, nota: plega(lema) !== plega(w) ? "Forma de «" + lema + "»" : "", defs }], font: "DLE (RAE)", url: "https://dle.rae.es/" + encodeURIComponent(lema) };
}

// ------------------------------------------------------------------ Viccionari / Wikcionario
const LLENGUA = { ca: { host: "ca.wiktionary.org", seccio: ["Català"], font: "Viccionari" }, es: { host: "es.wiktionary.org", seccio: ["Español"], font: "Wikcionario" } };
const FORMA = {
  ca: /\b(forma|plural|femen[ií]|mascul[ií]|persona|participi|gerundi|infinitiu|imperatiu|singular|variant|grafia)\b[\s\S]*\bde\b/i,
  es: /\b(forma|plural|femenino|masculino|persona|participio|gerundio|infinitivo|imperativo|singular|variante|grafía)\b[\s\S]*\bde\b/i
};

async function wikiPagina(host, titol) {
  const d = await obte("https://" + host + "/w/api.php?action=parse&format=json&formatversion=2&redirects=1&prop=text&disableeditsection=1&disabletoc=1&page=" + encodeURIComponent(titol), "json");
  if (!d || d.error || !d.parse) return null;
  return { titol: d.parse.title, html: d.parse.text || "" };
}
async function wikiTitols(host, w) {   // títols que, sense accents, són la paraula (cantavem → cantàvem)
  const [o, c] = await Promise.all([
    obte("https://" + host + "/w/api.php?action=opensearch&format=json&namespace=0&limit=20&search=" + encodeURIComponent(w), "json").catch(() => null),
    obte("https://" + host + "/w/api.php?action=query&list=search&format=json&formatversion=2&srnamespace=0&srlimit=20&srwhat=title&srsearch=" + encodeURIComponent(w), "json").catch(() => null)
  ]);
  const t = [...((o && o[1]) || []), ...(((c && c.query && c.query.search) || []).map((x) => x.title))];
  return [...new Set(t)].filter((x) => plega(x) === plega(w) && x === x.toLowerCase());
}
function seccio(html, noms) {
  for (const nom of noms) {
    const ids = [nom, nom.replace(/[^\w-]/g, (c) => [...new TextEncoder().encode(c)].map((b) => "." + b.toString(16).toUpperCase()).join(""))];
    for (const id of ids) {
      const i = html.indexOf('id="' + id + '"');
      if (i < 0) continue;
      const resta = html.slice(i + id.length + 5);
      const f = resta.search(/<div class="mw-heading mw-heading2|<h2[\s>]/i);
      return f < 0 ? resta : resta.slice(0, f);
    }
  }
  return null;
}
// els elements de primer nivell de llista: <li> d'un <ol>, i <dt>/<dd> d'un <dl> (sense els exemples niats)
function elements(sec) {
  sec = sec.replace(/<(table|style|script)\b[\s\S]*?<\/\1>/gi, "");
  const re = /<(\/?)(ol|ul|dl|li|dd|dt)\b[^>]*>/gi;
  const pila = [], out = [];
  let darrer = 0, actual = null, m;
  while ((m = re.exec(sec))) {
    const tros = sec.slice(darrer, m.index); darrer = re.lastIndex;
    if (actual && pila[pila.length - 1] === actual.marca) actual.h += tros;
    const tag = m[2].toLowerCase();
    if (!m[1]) {
      const marca = { tag };
      const llistes = pila.filter((x) => x.tag === "ol" || x.tag === "ul" || x.tag === "dl").length;
      const pare = pila[pila.length - 1];
      if (llistes === 1 && pare && ((tag === "li" && pare.tag === "ol") || ((tag === "dd" || tag === "dt") && pare.tag === "dl"))) { actual = { tag, marca, h: "" }; out.push(actual); }
      pila.push(marca);
    } else {
      let i = pila.length - 1; while (i >= 0 && pila[i].tag !== tag) i--;
      if (i >= 0) pila.length = i;
    }
  }
  // ajunta cada <dt> (número i marca: «1 Náutica») amb el <dd> que el segueix
  const defs = []; let etiqueta = "";
  for (const e of out) {
    if (e.tag === "dt") { etiqueta = neteja(e.h).replace(/^\d+\s*/, "").replace(/[:.]\s*$/, ""); continue; }
    const t = neteja(e.h);
    if (t && t.length > 1) defs.push({ t: (etiqueta ? etiqueta + ": " : "") + t, h: e.h });
    etiqueta = "";
  }
  return defs;
}
function lemaDe(h, host) {
  const enllacos = [...h.matchAll(/<a\b[^>]*href="\/wiki\/([^"#?]+)[^"]*"/gi)].map((m) => { try { return decodeURIComponent(m[1]).replace(/_/g, " "); } catch (e) { return ""; } }).filter((x) => x && !x.includes(":"));
  return enllacos.length ? enllacos[enllacos.length - 1] : "";
}
async function wiki(ll, w) {
  const L = LLENGUA[ll];
  const prova = async (titol) => {
    const p = await wikiPagina(L.host, titol);
    if (!p) return null;
    const s = seccio(p.html, L.seccio);
    if (!s) return null;
    const defs = elements(s);
    return defs.length ? { titol: p.titol, defs } : null;
  };
  let pag = await prova(w);
  if (!pag) for (const t of await wikiTitols(L.host, w)) { if (t === w) continue; pag = await prova(t); if (pag) break; }
  if (!pag) return null;
  const url = (t) => "https://" + L.host + "/wiki/" + encodeURIComponent(t.replace(/ /g, "_"));
  // forma flexionada («Plural de lot», «Segunda persona … de halar»): busca'n el lema
  const f = pag.defs.find((d) => FORMA[ll].test(d.t) && d.t.length < 220);
  if (f && pag.defs.every((d) => FORMA[ll].test(d.t) || d.t.length < 30)) {
    const lema = lemaDe(f.h, L.host);
    if (lema && lema !== pag.titol) {
      const pl = await prova(lema);
      if (pl) return { entrades: [{ lema: pl.titol, nota: retalla(f.t, 200), defs: pl.defs.slice(0, MAX_DEFS).map((d) => retalla(d.t)) }], font: L.font, url: url(pl.titol) };
    }
  }
  return { entrades: [{ lema: pag.titol, nota: "", defs: pag.defs.slice(0, MAX_DEFS).map((d) => retalla(d.t)) }], font: L.font, url: url(pag.titol) };
}

// ------------------------------------------------------------------ Wiktionary (anglès)
async function wiktionaryEn(w, segueix = true) {
  let d = await obte("https://en.wiktionary.org/api/rest_v1/page/definition/" + encodeURIComponent(w), "json");
  let titol = w;
  if (!d || !d.en) {
    const alt = (await wikiTitols("en.wiktionary.org", w)).find((t) => t !== w);
    if (!alt) return null;
    d = await obte("https://en.wiktionary.org/api/rest_v1/page/definition/" + encodeURIComponent(alt), "json");
    titol = alt;
    if (!d || !d.en) return null;
  }
  const defs = [];
  for (const pos of d.en) for (const x of pos.definitions || []) {
    const h = String(x.definition || "").replace(/<(span|div)[^>]*class="[^"]*(maintenance|rfd|request)[^"]*"[^>]*>[\s\S]*?<\/\1>/gi, "");
    const t = neteja(h).replace(/\s*\(?\s*should we delete (this|these) senses?\?\s*\)?/gi, "").trim();
    const cat = String(pos.partOfSpeech || "").toLowerCase();
    // fora els codis (ISO 639…), els símbols i els sentits que s'han proposat d'esborrar
    if (!t || /^(symbol|letter|number|numeral)$/.test(cat) || /ISO 639|requested for deletion|\bRFD\b/i.test(t)) continue;
    defs.push({ t: (cat ? cat + ": " : "") + t, h, o: /^(noun|verb|adjective|adverb)$/.test(cat) ? 0 : 1 });
  }
  defs.sort((a, b) => a.o - b.o);   // primer els noms, verbs, adjectius i adverbis
  if (!defs.length) return null;
  const url = "https://en.wiktionary.org/wiki/" + encodeURIComponent(titol);
  const f = defs.find((x) => /form-of|\b(plural|past|participle|present|third-person|comparative|superlative|spelling) of\b/i.test(x.h + " " + x.t));
  if (segueix && f && defs.every((x) => /\bof\b/i.test(x.t))) {
    const lema = lemaDe(f.h);
    if (lema && plega(lema) !== plega(titol)) {
      const l = await wiktionaryEn(lema, false);
      if (l) return { entrades: [{ lema: l.entrades[0].lema, nota: retalla(f.t, 200), defs: l.entrades[0].defs }], font: "Wiktionary", url: l.url };
    }
  }
  return { entrades: [{ lema: titol, nota: "", defs: defs.slice(0, MAX_DEFS).map((x) => retalla(x.t)) }], font: "Wiktionary", url };
}

// ------------------------------------------------------------------ entrada
const segur = async (f) => { try { return await f(); } catch (e) { return null; } };

export async function definicio(url, ctx) {
  const ll = url.searchParams.get("ll");
  const w = String(url.searchParams.get("w") || "").toLowerCase().replace(/ŀ/g, "l·l").replace(/l\.l/g, "l·l").trim();
  const cap = { "Content-Type": "application/json; charset=utf-8", "Access-Control-Allow-Origin": "*" };
  if (!["ca", "es", "en"].includes(ll) || !/^[a-zà-ÿñç·]{2,24}$/.test(w)) return new Response(JSON.stringify({ ok: false, error: "Paraula no vàlida" }), { status: 400, headers: cap });
  const clau = new Request("https://definicions.jocs/v7/" + ll + "/" + encodeURIComponent(w));
  const cau = caches.default;
  const desat = await cau.match(clau);
  if (desat) return desat;
  let r = null;
  if (ll === "es") {
    r = await segur(() => rae(w));
    // les paraules del joc van sense accents («arbol»): busca'n la forma accentuada i torna-ho a provar a la RAE
    if (!r) for (const t of ((await segur(() => wikiTitols("es.wiktionary.org", w))) || []).filter((t) => t !== w).slice(0, 3)) { r = await segur(() => rae(t)); if (r) break; }
    if (!r) {
      r = await segur(() => wiki("es", w));
      // el Wikcionario ha trobat el lema («arbol» → «árbol»): si la RAE el té, millor la definició de la RAE
      const lema = r && r.entrades[0].lema;
      const deRae = lema && lema !== w ? await segur(() => rae(lema)) : null;
      if (deRae) { if (r.entrades[0].nota) deRae.entrades[0].nota = r.entrades[0].nota; r = deRae; }
    }
  }
  else if (ll === "ca") r = await segur(() => wiki("ca", w));
  else r = await segur(() => wiktionaryEn(w));
  // si el lema només canvia pels accents («arbol» → «árbol»), no cal cap nota: el joc ja mostra «→ árbol»
  if (r) for (const e of r.entrades) if (plega(e.lema) === plega(w)) e.nota = "";
  const lema = r ? r.entrades[0].lema : w;
  const altres = ll === "ca" ? [{ nom: "DIEC", url: "https://dlc.iec.cat/Results?DecEntradaText=" + encodeURIComponent(lema) }]
    : ll === "es" && r && r.font !== "DLE (RAE)" ? [{ nom: "DLE", url: "https://dle.rae.es/" + encodeURIComponent(lema) }] : [];
  const cos = r ? { ok: true, paraula: w, ...r, altres } : { ok: false, paraula: w, altres };
  const resp = new Response(JSON.stringify(cos), { headers: { ...cap, "Cache-Control": "public, max-age=" + (r ? 2592000 : 86400) } });
  if (ctx && ctx.waitUntil) ctx.waitUntil(cau.put(clau, resp.clone()));
  else await cau.put(clau, resp.clone());
  return resp;
}
