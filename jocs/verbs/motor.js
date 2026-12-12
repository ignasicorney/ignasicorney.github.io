// =============================================================================
// Motor del conjugador (català i castellà). Les formes surten de:
//  · català: diccionari de Softcatalà (catalan-dict-tools, LGPL), formes del
//    català central amb les variants normatives com a alternatives;
//  · castellà: models verbals de spanish-dict-tools (Jaume Ortolà, LGPL).
// Cada verb apunta a un paradigma (terminacions relatives a l'infinitiu) i al
// model amb què es conjuga. Els temps compostos i el perifràstic es fan aquí.
// =============================================================================
(function () {
  "use strict";
  const PERS = {
    ca: ["jo", "tu", "ell, ella, vostè", "nosaltres", "vosaltres, vós", "ells, elles, vostès"],
    es: ["yo", "tú", "él, ella, usted", "nosotros, nosotras", "vosotros, vosotras", "ellos, ellas, ustedes"]
  };
  const PERS_IMP = {
    ca: [null, "tu", "vostè", "nosaltres", "vosaltres", "vostès"],
    es: [null, "tú", "usted", "nosotros", "vosotros", "ustedes"]
  };
  const P6 = ["1S", "2S", "3S", "1P", "2P", "3P"];
  // m: mode · s: arrel de les claus simples · aux: temps de l'auxiliar · per: perifràstic
  const TEMPS = {
    ca: [
      { k: "ip", m: "ind", n: "Present", s: "IP" },
      { k: "ii", m: "ind", n: "Imperfet", s: "II" },
      { k: "is", m: "ind", n: "Passat simple", s: "IS" },
      { k: "pp", m: "ind", n: "Passat perifràstic", per: "inf" },
      { k: "if", m: "ind", n: "Futur", s: "IF" },
      { k: "ic", m: "ind", n: "Condicional", s: "IC" },
      { k: "pf", m: "ind", n: "Perfet", aux: "IP", comp: 1 },
      { k: "pq", m: "ind", n: "Plusquamperfet", aux: "II", comp: 1 },
      { k: "pa", m: "ind", n: "Passat anterior", aux: "IS", comp: 1 },
      { k: "pap", m: "ind", n: "Passat anterior perifràstic", per: "haver", comp: 1 },
      { k: "fp", m: "ind", n: "Futur perfet", aux: "IF", comp: 1 },
      { k: "cp", m: "ind", n: "Condicional perfet", aux: "IC", comp: 1 },
      { k: "sp", m: "sub", n: "Present", s: "SP" },
      { k: "si", m: "sub", n: "Imperfet", s: "SI" },
      { k: "spf", m: "sub", n: "Perfet", aux: "SP", comp: 1 },
      { k: "spq", m: "sub", n: "Plusquamperfet", aux: "SI", comp: 1 },
      { k: "im", m: "imp", n: "Imperatiu" }
    ],
    es: [
      { k: "ip", m: "ind", n: "Presente", s: "IP" },
      { k: "ii", m: "ind", n: "Pretérito imperfecto", s: "II" },
      { k: "is", m: "ind", n: "Pretérito perfecto simple", s: "IS" },
      { k: "if", m: "ind", n: "Futuro simple", s: "IF" },
      { k: "ic", m: "ind", n: "Condicional simple", s: "IC" },
      { k: "pf", m: "ind", n: "Pretérito perfecto compuesto", aux: "IP", comp: 1 },
      { k: "pq", m: "ind", n: "Pretérito pluscuamperfecto", aux: "II", comp: 1 },
      { k: "pa", m: "ind", n: "Pretérito anterior", aux: "IS", comp: 1 },
      { k: "fp", m: "ind", n: "Futuro compuesto", aux: "IF", comp: 1 },
      { k: "cp", m: "ind", n: "Condicional compuesto", aux: "IC", comp: 1 },
      { k: "sp", m: "sub", n: "Presente", s: "SP" },
      { k: "si", m: "sub", n: "Pretérito imperfecto", s: "SI" },
      { k: "sf", m: "sub", n: "Futuro simple", s: "SF" },
      { k: "spf", m: "sub", n: "Pretérito perfecto compuesto", aux: "SP", comp: 1 },
      { k: "spq", m: "sub", n: "Pretérito pluscuamperfecto", aux: "SI", comp: 1 },
      { k: "sfc", m: "sub", n: "Futuro compuesto", aux: "SF", comp: 1 },
      { k: "im", m: "imp", n: "Imperativo" }
    ]
  };
  const MODES = {
    ca: { ind: "Indicatiu", sub: "Subjuntiu", imp: "Imperatiu" },
    es: { ind: "Indicativo", sub: "Subjuntivo", imp: "Imperativo" }
  };
  // Present del verb «anar» auxiliar del perifràstic (la primera és la que es mostra)
  const ANAR_AUX = [["vaig"], ["vas", "vares"], ["va"], ["vam", "vàrem"], ["vau", "vàreu"], ["van", "varen"]];
  const AUX = { ca: "haver", es: "haber" };
  const REF = {
    ca: { ar: ["cantar"], ir: ["servir", "sentir"], re: ["perdre"], er: ["témer"] },
    es: { ar: ["amar"], er: ["temer"], ir: ["partir"] }
  };

  const D = {};
  const promeses = {};
  function carrega(ll) {
    if (D[ll]) return Promise.resolve(D[ll]);
    if (!promeses[ll]) {
      promeses[ll] = fetch(new URL(ll + ".json?v=1", MOTOR_URL).href).then((r) => { if (!r.ok) throw new Error("No s'han pogut carregar els verbs (" + r.status + ")"); return r.json(); }).then((j) => {
        const idx = {}; j.slots.forEach((s, i) => { idx[s] = i; });
        const par = j.par.map((p) => p.split("|").map((x) => x ? x.split("/").map((e) => { const i = e.indexOf(":"); return [Number(e.slice(0, i)), e.slice(i + 1)]; }) : []));
        // Model que es mostra: el verb més freqüent dels que es conjuguen igual (rebre, i no apercebre)
        const rep = {};
        Object.keys(j.v).forEach((inf) => { const [, m, fq] = j.v[inf]; if (!m) return; const r = rep[m]; if (!r || fq > j.v[r][2] || (fq === j.v[r][2] && inf.length < r.length)) rep[m] = inf; });
        D[ll] = { ll, idx, par, v: j.v, rep, cache: {}, invers: null };
        return D[ll];
      });
    }
    return promeses[ll];
  }
  const MOTOR_URL = (document.currentScript && document.currentScript.src) || location.href;

  const aplica = (inf, enc) => enc.map(([n, s]) => inf.slice(0, inf.length - n) + s);
  const net = (s) => String(s || "").trim().toLowerCase().replace(/[’`´]/g, "'").replace(/\s+/g, " ");
  const senseAccents = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ñ/g, "n");

  // Troba l'infinitiu: accepta majúscules, «-se» / «se» (pronominals) i un espai de més
  function resol(d, text) {
    let t = net(text);
    if (!t) return null;
    if (d.v[t]) return t;
    const sensePron = d.ll === "ca" ? t.replace(/-?(-se|'s|-s')$/, "").replace(/-se$/, "") : t.replace(/(se)$/, "");
    if (sensePron !== t && d.v[sensePron]) return sensePron;
    if (d.ll === "es" && /[áéí]r$/.test(t.replace(/se$/, ""))) { const s2 = t.replace(/se$/, "").replace(/ár$/, "ar").replace(/ér$/, "er").replace(/ír$/, "ir"); if (d.v[s2]) return s2; }
    return null;
  }

  // Formes simples d'un verb: { slot: [formes] }
  function simples(d, inf) {
    if (d.cache[inf]) return d.cache[inf];
    const e = d.v[inf]; if (!e) return null;
    const p = d.par[e[0]], f = {};
    Object.keys(d.idx).forEach((s) => { f[s] = aplica(inf, p[d.idx[s]]); });
    d.cache[inf] = f;
    return f;
  }

  // Totes les formes d'un temps: llista de 6 caselles; cada casella = [formes] (la 1a es mostra)
  function temps(d, inf, k) {
    const ll = d.ll, T = TEMPS[ll].find((t) => t.k === k), f = simples(d, inf);
    if (!T || !f) return null;
    if (T.s) return P6.map((p) => f[T.s + p + "0"] || []);
    const part = f.P00SM || [];
    if (k === "im") return [null].concat(["M02S0", "M03S0", "M01P0", "M02P0", "M03P0"].map((s) => f[s] || []));
    if (T.per === "inf") return ANAR_AUX.map((a) => combina(a, [inf]));
    if (T.per === "haver") return ANAR_AUX.map((a) => combina(a.map((x) => x + " haver"), part));
    const h = simples(d, AUX[ll]);
    return P6.map((p) => combina((h[T.aux + p + "0"] || []).filter((x) => x !== "hay"), part));
  }
  function combina(auxs, parts) {
    if (!auxs.length || !parts.length) return [];
    const r = [];
    auxs.forEach((a) => parts.forEach((p) => r.push(a + " " + p)));
    // la combinació principal (primer auxiliar + primer participi) va al davant
    return r;
  }
  function noPersonals(d, inf) {
    const f = simples(d, inf), h = simples(d, AUX[d.ll]), part = f.P00SM || [];
    return {
      inf: f.N0000 || [inf], ger: f.G0000 || [], part,
      partF: [f.P00SF, f.P00PM, f.P00PF].map((x) => (x || [])[0]).filter(Boolean),
      infC: combina([h.N0000[0]], part), gerC: combina([h.G0000[0]], part)
    };
  }

  // Paradigma regular de referència per detectar formes que se n'aparten:
  // s'agafen les formes del verb model regular i se'n canvia l'arrel.
  function referencia(d, inf) {
    const ll = d.ll, term = inf.slice(-2).replace("í", "i");
    const refs = (REF[ll][term] || []).filter((r) => d.v[r]);
    const S = senseAccents(inf.slice(0, -2)), reals = simples(d, inf);
    let millor = null;
    refs.forEach((r) => {
      const R = senseAccents(r.slice(0, -2)), fr = simples(d, r);
      let dif = 0; const forms = {};
      Object.keys(fr).forEach((s) => {
        if (s === "N0000") return;
        const x = (fr[s] || [])[0];
        if (!x || senseAccents(x).slice(0, R.length) !== R) return;
        forms[s] = [S + x.slice(R.length)];
        if (reals[s] && reals[s].length && reals[s][0] !== forms[s][0]) dif++;
      });
      if (!millor || dif < millor.dif) millor = { r, dif, forms };
    });
    return millor;
  }
  // Forma marcada (irregular o amb canvi ortogràfic) dins un temps simple
  function marques(d, inf) {
    const ref = referencia(d, inf), f = simples(d, inf), m = {};
    if (!ref) return { ref: null, m };
    Object.keys(f).forEach((s) => { const a = f[s][0], b = (ref.forms[s] || [])[0]; if (a && b && a !== b) m[s] = b; });
    return { ref: ref.r, m, dif: ref.dif };
  }

  // Cerca invertida: de quin verb és una forma («tinc» → tenir)
  function invers(d, forma) {
    const q = net(forma); if (!q) return [];
    if (!d.invers) {
      const ix = new Map();
      Object.keys(d.v).forEach((inf) => {
        const f = simples(d, inf);
        Object.keys(f).forEach((s) => f[s].forEach((x) => { if (!ix.has(x)) ix.set(x, []); const l = ix.get(x); if (l.length < 12) l.push([inf, s]); }));
      });
      d.invers = ix;
      d.cache = {};
    }
    return d.invers.get(q) || [];
  }

  function suggereix(d, text, n) {
    const q = senseAccents(net(text)); if (!q) return [];
    const out = [];
    for (const inf in d.v) { if (senseAccents(inf).startsWith(q)) out.push(inf); }
    out.sort((a, b) => (d.v[b][2] - d.v[a][2]) || a.length - b.length || a.localeCompare(b));
    return out.slice(0, n || 8);
  }

    const model = (d, inf) => { const e = d.v[inf]; return e && e[1] ? (d.rep[e[1]] || e[1]) : ""; };
  window.Verbs = { model, carrega, resol, simples, temps, noPersonals, marques, referencia, invers, suggereix, net, senseAccents, TEMPS, MODES, PERS, PERS_IMP, P6, AUX };
})();
