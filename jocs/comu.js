// =============================================================================
// Comú a tots els jocs: servidor, identificació de l'alumne i registre de
// resultats. Si l'alumne no s'ha identificat, els jocs funcionen igual i no
// s'envia res.
// =============================================================================
(function () {
  "use strict";
  const SERVIDOR = (function () {
    try { const s = localStorage.getItem("jocs-servidor"); if (s) return s.replace(/\/+$/, ""); } catch (e) {}
    return "https://jocs.ignasicorney.workers.dev";
  })();
  const llegeix = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const desa = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  async function api(cami, opcions) {
    opcions = opcions || {};
    const cap = { "Content-Type": "application/json" };
    const clau = opcions.profe ? Jocs.clauProfe() : "";
    if (clau) cap["X-Profe"] = clau;
    const r = await fetch(SERVIDOR + cami, { method: opcions.method || (opcions.body ? "POST" : "GET"), headers: cap, body: opcions.body ? JSON.stringify(opcions.body) : undefined });
    let dades = null;
    try { dades = await r.json(); } catch (e) {}
    if (!r.ok) throw new Error((dades && dades.error) || ("Error " + r.status));
    // 23.12.2026: les consultes de teoria, mapes i fitxes es desen com a resultats del «joc» consulta; no són partides i no compten enlloc més
    if (!opcions.consultes && Array.isArray(dades) && /^\/api\/(meus-)?resultats(\?|$)/.test(cami)) dades = dades.filter((x) => x.joc !== "consulta");
    return dades;
  }

  let mirant = null;   // material de consulta obert ara
  const Jocs = {
    SERVIDOR,
    api,
    jo() { return llegeix("jocs-jo"); },                        // { correu, token, classe, classeNom, alumne, classes } (o, sense correu: { classe, classeNom, alumne })
    posaJo(v) { desa("jocs-jo", v); Jocs.pintaJo(); },
    clauProfe() { const c = llegeix("jocs-profe"); return c || ""; },
    posaClauProfe(c) { desa("jocs-profe", c || null); },
    cosResultat(r) { const jo = Jocs.jo(); return Object.assign(jo.token ? { token: jo.token, classe: jo.classe } : { classe: jo.classe, alumne: jo.alumne }, r); },
    // Partides a mitges: mentre es juga, el joc hi deixa el resultat provisional amb Jocs.enCurs({ ..., fetes }).
    // Si l'alumne no l'acaba (tanca o canvia de pàgina, o en comença una altra), s'envia marcada «⏸ A mitges».
    enCurs(r) { desa("jocs-encurs", r || null); },
    enCursActual() { return llegeix("jocs-encurs"); },
    abandona() {
      const e = llegeix("jocs-encurs");
      desa("jocs-encurs", null);
      const jo = Jocs.jo();
      if (!e || !jo || !jo.classe || !jo.alumne) return;
      if (!(e.fetes > 0 || e.encerts > 0 || e.punts > 0 || e.movs >= 2)) return;   // no ha fet res
      const cos = Jocs.cosResultat({ joc: e.joc, tema: e.tema, nivell: e.nivell, encerts: e.encerts, total: e.fetes > 0 ? e.fetes : e.total, punts: e.punts, tasca: "",
        detall: "⏸ A mitges" + (e.fetes > 0 && e.total ? ": " + e.fetes + " de " + e.total : e.total && !e.senseNota ? " · encerts: " + (e.encerts | 0) + " de " + e.total : "") + (e.tasca ? " · Tasca " + e.tasca : "") + (e.detall ? " · " + e.detall : "") });
      try { fetch(SERVIDOR + "/api/resultat", { method: "POST", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(cos) }).catch(() => {}); } catch (err) {}
    },
    async registra(r) {
      desa("jocs-encurs", null);
      const jo = Jocs.jo();
      if (!jo || !jo.classe || !jo.alumne) return { enviat: false };
      const cos = Jocs.cosResultat(r);
      try { await api("/api/resultat", { body: cos }); return { enviat: true }; }
      catch (e) {
        if (/identifica/.test(e.message)) { Jocs.posaJo(null); return { enviat: false, error: e.message }; }
        // Si no hi ha connexió, es guarda i s'envia la propera vegada.
        const cua = llegeix("jocs-cua") || [];
        cua.push(cos);
        desa("jocs-cua", cua.slice(-50));
        return { enviat: false, error: e.message };
      }
    },
    // 23.12.2026: consulta de material (mapes, teoria, fitxes). Jocs.mira(tema) en obrir-lo i Jocs.deixaDeMirar() en sortir-ne:
    // s'envia quan se'n surt, amb els segons que ha estat a la vista (mínim 5). Només si l'alumne s'ha identificat.
    visita(tema, segons, detall) {
      const jo = Jocs.jo(); if (!jo || !jo.classe || !jo.alumne) return;
      const cos = Jocs.cosResultat({ joc: "consulta", tema: String(tema).slice(0, 80), encerts: 0, total: 0, punts: Math.min(1800, Math.round(segons || 0)), detall: detall || "" });
      const cua = () => { const q = llegeix("jocs-cua") || []; q.push(cos); desa("jocs-cua", q.slice(-50)); };
      try { fetch(SERVIDOR + "/api/resultat", { method: "POST", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(cos) }).catch(cua); } catch (e) { cua(); }
    },
    mira(tema) {
      if (mirant && mirant.tema === tema) return;
      Jocs.deixaDeMirar();
      mirant = { tema, ms: 0, ini: document.hidden ? 0 : Date.now() };
    },
    deixaDeMirar(segueix) {
      const m = mirant; if (!m) return;
      if (m.ini) m.ms += Date.now() - m.ini;
      if (m.ms >= 5000) { Jocs.visita(m.tema, m.ms / 1000); m.ms = 0; }
      m.ini = 0; if (!segueix) mirant = null;
    },
    async buidaCua() {
      const cua = llegeix("jocs-cua") || [];
      if (!cua.length) return;
      const resta = [];
      for (const r of cua) { try { await api("/api/resultat", { body: r }); } catch (e) { if (!/llista|desconeguda|identifica/.test(e.message)) resta.push(r); } }
      desa("jocs-cua", resta);
    },
    // -------------------------------------------------------------------------
    // Preguntes ja vistes d'un joc (perquè no tornin a sortir fins que s'hagin
    // vist les altres). Es desen al navegador i, si l'alumne s'ha identificat
    // amb el correu, també al servidor: així compten a tots els dispositius.
    // Es guarda una empremta curta de cada pregunta, per ordre (la darrera, al final).
    vistes(joc, max) {
      max = max || 8000;
      const clauLocal = "vistes-" + joc;
      const emp = (t) => { let h1 = 5381, h2 = 52711; const s = String(t); for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = (h1 * 33) ^ c; h2 = (h2 * 33) ^ c; } return (h1 >>> 0).toString(36) + (h2 >>> 0).toString(36).slice(0, 3); };
      let ordre = (llegeix(clauLocal) || []).filter((x) => typeof x === "string");
      let set = new Set(ordre);
      let temp = null;
      const desaLocal = () => { if (ordre.length > max) { ordre = ordre.slice(-max); set = new Set(ordre); } desa(clauLocal, ordre); };
      const pujaServ = () => {
        clearTimeout(temp);
        temp = setTimeout(() => { const jo = Jocs.jo(); if (jo && jo.token) api("/api/vistes", { body: { token: jo.token, joc, claus: ordre } }).catch(() => {}); }, 2500);
      };
      const V = {
        emp,
        te: (t) => set.has(emp(t)),
        afegeix(t) { const e = emp(t); if (set.has(e)) ordre = ordre.filter((x) => x !== e); else set.add(e); ordre.push(e); desaLocal(); pujaServ(); },
        // Allibera la meitat més antiga (o la fracció que es digui) de les preguntes donades
        allibera(textos, fraccio) {
          const es = new Set(textos.map(emp)), dins = ordre.filter((x) => es.has(x));
          const fora = new Set(dins.slice(0, Math.max(1, Math.ceil(dins.length * (fraccio || 0.5)))));
          ordre = ordre.filter((x) => !fora.has(x)); set = new Set(ordre); desaLocal(); pujaServ();
        },
        // Ordre en què es van veure (per triar primer les que fa més temps)
        quan: (t) => ordre.indexOf(emp(t)),
        // Porta les del servidor (altres dispositius) i hi puja les d'aquí
        async sincronitza() {
          const jo = Jocs.jo(); if (!jo || !jo.token) return;
          try {
            const r = await api("/api/vistes", { body: { token: jo.token, joc } });
            const serv = (r && r.claus) || [];
            const nou = serv.filter((x) => !set.has(x));
            if (nou.length || ordre.some((x) => !serv.includes(x))) { ordre = serv.filter((x) => !set.has(x)).concat(ordre); ordre = [...new Set(ordre)]; set = new Set(ordre); desaLocal(); pujaServ(); }
          } catch (e) {}
        },
        migra(textos) { (textos || []).forEach((t) => { const e = emp(t); if (!set.has(e)) { set.add(e); ordre.push(e); } }); desaLocal(); }
      };
      V.sincronitza();
      return V;
    },
    // Caixa petita «Jugues com a …» per a qualsevol joc: <div id="jocs-jo"></div>
    // 19.12.2026: l'avatar de cada jugador, el mateix a tots els jocs (es tria a la caixa «Jugues com a…»)
    AVATARS: ["🦊", "🐼", "🐯", "🦁", "🐸", "🐙", "🦉", "🐧", "🐨", "🐵", "🦄", "🐲", "🐢", "🦖", "🐬", "🦋", "🐝", "🐞", "🦀", "🐳", "🐺", "🦝", "🐻", "🐰", "🐱", "🐶", "🦔", "🦩", "🦜", "🐌", "👽", "🤖", "👻", "🧙", "🦸", "🥷", "🐷", "🐮", "🐔", "🦒", "🐘", "🦈", "🐠", "🦥", "🦦", "🐹", "🦅", "🐭", "🦓", "🦚", "🐊"],
    avatar() {
      let a = ""; try { a = localStorage.getItem("dr-avatar") || ""; } catch (e) {}
      if (!Jocs.AVATARS.includes(a)) { a = Jocs.AVATARS[Math.floor(Math.random() * Jocs.AVATARS.length)]; try { localStorage.setItem("dr-avatar", a); } catch (e) {} }
      return a;
    },
    posaAvatar(a) { try { localStorage.setItem("dr-avatar", a); } catch (e) {} Jocs.pintaJo(); try { document.dispatchEvent(new CustomEvent("jocs-avatar", { detail: a })); } catch (e) {} },
    dialegAvatar() {
      let d = document.getElementById("jocs-dialeg"); if (d) d.remove();
      d = document.createElement("div"); d.id = "jocs-dialeg";
      const ara = Jocs.avatar();
      d.innerHTML = '<div class="jd-caixa" role="dialog" aria-modal="true" aria-label="Tria el teu avatar"><h2>Tria el teu avatar</h2><p class="jd-suau">Et sortirà a tots els jocs: al marcador, a les partides en directe i al podi.</p><div class="jd-avs">' +
        Jocs.AVATARS.map((a) => '<button type="button" data-a="' + a + '" aria-pressed="' + (a === ara) + '">' + a + "</button>").join("") + '</div><div class="jd-botons"><button type="button" id="jdTanca">Tanca</button></div></div>';
      document.body.appendChild(d);
      const tanca = () => d.remove();
      d.addEventListener("click", (e) => { if (e.target === d) tanca(); });
      d.querySelector("#jdTanca").addEventListener("click", tanca);
      d.querySelectorAll("[data-a]").forEach((b) => b.addEventListener("click", () => { Jocs.posaAvatar(b.dataset.a); tanca(); }));
    },
    pintaJo() {
      let el = document.getElementById("jocs-jo");
      if (!el) {   // 19.12.2026: els jocs que no tenien la caixa també la tenen (per l'avatar)
        const h = document.querySelector("header"); if (!h) return;
        el = document.createElement("div"); el.id = "jocs-jo"; h.insertAdjacentElement("afterend", el);
      }
      const jo = Jocs.jo();
      el.className = "jocs-jo";
      const avB = '<button type="button" class="jd-avb" data-jo="av" title="Canvia el teu avatar" aria-label="El teu avatar: ' + Jocs.avatar() + '. Canvia\'l">' + Jocs.avatar() + "</button> ";
      el.innerHTML = avB + (jo && jo.alumne
        ? '<b>' + esc(jo.alumne) + "</b> · " + esc(jo.classeNom || "") + (jo.correu ? ' <span class="jd-cor">(' + esc(jo.correu) + ")</span>" : "") + ' <button type="button" data-jo="canvia">Canvia</button>' + (jo.token ? ' <button type="button" data-jo="progres">📈 El meu progrés</button>' : "")
        : 'Si vols que el professor vegi els teus resultats, <button type="button" data-jo="entra">identifica\'t</button>');
      el.querySelector('[data-jo="av"]').addEventListener("click", () => Jocs.dialegAvatar());
      el.querySelector('[data-jo="canvia"],[data-jo="entra"]').addEventListener("click", () => Jocs.dialegJo());
      const bp = el.querySelector('[data-jo="progres"]'); if (bp) bp.addEventListener("click", () => Jocs.progres());
    },
    // 15.12.2026: «El meu progrés» per a l'alumne: per temes, com li anava al principi i com li va ara (sense el detall del professor)
    temes(rs) {
      const noms = Jocs.nomsJocs || {}, g = {};
      const pct = (l) => { const t = l.reduce((s, r) => s + r.total, 0); return t ? Math.round((100 * l.reduce((s, r) => s + r.encerts, 0)) / t) : null; };
      rs.slice().sort((a, b) => a.quan - b.quan).forEach((r) => { const j = noms[r.joc] || r.joc, t = String(r.tema || "").trim(), k = t && t !== j ? j + " · " + t : j; (g[k] = g[k] || []).push(r); });
      return Object.entries(g).map(([k, l]) => {
        const amb = l.filter((r) => r.total > 0), o = { k, n: l.length, pct: pct(amb), ini: null, ara: null, estat: "sense" };
        if (!amb.length) return o;
        if (amb.length >= 2) { const m = Math.floor(amb.length / 2); o.ini = pct(amb.slice(0, m)); o.ara = pct(amb.slice(amb.length - m)); }
        const ara = o.ara != null ? o.ara : o.pct, d = o.ini != null ? o.ara - o.ini : 0;
        o.estat = ara >= 80 ? "domina" : d >= 10 ? "millora" : d <= -10 ? "baixa" : ara < 50 ? "treballar" : "practica";
        return o;
      });
    },
    async progres() {
      const jo = Jocs.jo(); if (!jo || !jo.token) return;
      let d = document.getElementById("jocs-dialeg"); if (d) d.remove();
      d = document.createElement("div"); d.id = "jocs-dialeg";
      d.innerHTML = '<div class="jd-caixa" role="dialog" aria-modal="true" aria-label="El meu progrés"><h2>📈 El meu progrés</h2><div id="jdProg"><p>Carregant…</p></div><div class="jd-botons"><button type="button" id="jdTanca">Tanca</button></div></div>';
      document.body.appendChild(d);
      d.querySelector("#jdTanca").addEventListener("click", () => d.remove());
      d.addEventListener("click", (e) => { if (e.target === d) d.remove(); });
      const cos = d.querySelector("#jdProg");
      try {
        const rs = await api("/api/meus-resultats", { body: { token: jo.token } });
        if (!rs.length) { cos.innerHTML = "<p>Encara no hi ha cap partida teva desada. Juga identificat i aquí veuràs com millores.</p>"; return; }
        const ts = Jocs.temes(rs).filter((t) => t.estat !== "sense");
        const fila = (t) => '<li><b>' + esc(t.k) + "</b><br><span class=\"jd-suau\">" + (t.ini != null ? "al principi " + t.ini + " % → ara " + t.ara + " %" : t.pct + " % (una partida)") + "</span></li>";
        const bloc = (tit, l) => l.length ? "<h3>" + tit + '</h3><ul class="jd-prog">' + l.map(fila).join("") + "</ul>" : "";
        const de = (...e) => ts.filter((t) => e.includes(t.estat));
        cos.innerHTML = "<p>Has jugat <b>" + rs.length + "</b> partid" + (rs.length === 1 ? "a" : "es") + ".</p>" +
          bloc("📈 On has millorat", de("millora")) + bloc("✅ Ho domines", de("domina")) + bloc("💪 Per practicar més", de("treballar", "baixa")) + bloc("➖ Hi vas practicant", de("practica")) +
          (ts.length ? '<p class="jd-suau">«Al principi» són les teves primeres partides de cada tema i «ara», les darreres.</p>' : "<p>Els jocs que has fet no compten encerts. Prova els de preguntes per veure com millores.</p>");
      } catch (e) { cos.innerHTML = '<p class="jd-avis">' + esc(/identifica/.test(e.message) ? "Torna't a identificar amb el correu per veure el teu progrés." : e.message === "Failed to fetch" ? "No hi ha connexió amb el servidor." : e.message) + "</p>"; }
    },
    // Identificació amb el correu de l'institut: s'hi envia un codi de 6 xifres.
    // opcions.fet(jo): es crida quan l'alumne ja s'ha identificat.
    dialegJo(opcions) {
      opcions = opcions || {};
      let d = document.getElementById("jocs-dialeg");
      if (d) d.remove();
      d = document.createElement("div");
      d.id = "jocs-dialeg";
      const jo = Jocs.jo();
      d.innerHTML = '<div class="jd-caixa" role="dialog" aria-modal="true" aria-label="Identifica\'t">' +
        "<h2>Qui ets?</h2>" + (opcions.motiu ? "<p><b>" + esc(opcions.motiu) + "</b></p>" : "") +
        '<div id="jdPas1"><p>Escriu el teu correu de l\'institut. T\'hi enviarem un codi de 6 xifres.</p>' +
        '<label>Correu <input id="jdCorreu" type="email" autocomplete="email" placeholder="nom.cognom@ieslabisbal.cat" value="' + esc(jo && jo.correu ? jo.correu : "") + '"></label>' +
        '<div class="jd-botons"><button type="button" class="jd-pri" id="jdEnvia">Envia\'m el codi</button></div></div>' +
        '<div id="jdPas2" hidden><p>T\'hem enviat un codi a <b id="jdA"></b>. Mira el correu (també el correu brossa) i escriu-lo aquí:</p>' +
        '<label>Codi <input id="jdCodiC" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="000000"></label>' +
        '<div class="jd-botons"><button type="button" id="jdTorna">← Un altre correu</button><button type="button" class="jd-pri" id="jdConf">Confirma</button></div></div>' +
        '<div id="jdTria" hidden></div>' +
        '<p id="jdAvis" class="jd-avis"></p>' +
        '<div class="jd-botons">' + (jo ? '<button type="button" id="jdSurt">Deixa de jugar identificat</button>' : "") + '<button type="button" id="jdTanca">Tanca</button></div></div>';
      document.body.appendChild(d);
      const avis = (t) => { d.querySelector("#jdAvis").textContent = t || ""; };
      const err = (e) => e.message === "Failed to fetch" ? "No hi ha connexió amb el servidor." : e.message;
      const acaba = (v) => { Jocs.posaJo(v); d.remove(); Jocs.buidaCua(); if (opcions.fet) opcions.fet(v); };
      let correu = "";
      const envia = async () => {
        correu = d.querySelector("#jdCorreu").value.trim().toLowerCase();
        if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(correu)) { avis("Escriu bé el teu correu."); return; }
        const b = d.querySelector("#jdEnvia"); b.disabled = true; avis("Enviant el codi…");
        try { await api("/api/identifica", { body: { correu } }); avis(""); d.querySelector("#jdPas1").hidden = true; d.querySelector("#jdPas2").hidden = false; d.querySelector("#jdA").textContent = correu; setTimeout(() => d.querySelector("#jdCodiC").focus(), 30); }
        catch (e) { avis(err(e)); }
        b.disabled = false;
      };
      const confirma = async () => {
        const codi = d.querySelector("#jdCodiC").value.replace(/\D/g, "");
        if (codi.length !== 6) { avis("El codi té 6 xifres."); return; }
        avis("Comprovant…");
        try {
          const r = await api("/api/verifica", { body: { correu, codi } });
          const fes = (k) => acaba({ correu: r.correu, token: r.token, classe: k.codi, classeNom: k.nom, alumne: k.alumne, classes: r.classes });
          if (r.classes.length === 1 || opcions.classe) return fes(r.classes.find((k) => k.codi === opcions.classe) || r.classes[0]);
          // És a més d'una classe: tria amb quina juga.
          d.querySelector("#jdPas2").hidden = true; avis("");
          const t = d.querySelector("#jdTria"); t.hidden = false;
          t.innerHTML = "<p>Ets a més d'una classe. Amb quina jugues ara?</p>" + '<div class="jd-llista">' + r.classes.map((k, i) => '<button type="button" class="jd-nom" data-k="' + i + '">' + esc(k.nom) + "</button>").join("") + "</div>";
          t.querySelectorAll(".jd-nom").forEach((b) => b.addEventListener("click", () => fes(r.classes[Number(b.dataset.k)])));
        } catch (e) { avis(err(e)); }
      };
      d.querySelector("#jdEnvia").addEventListener("click", envia);
      d.querySelector("#jdCorreu").addEventListener("keydown", (e) => { if (e.key === "Enter") envia(); });
      d.querySelector("#jdConf").addEventListener("click", confirma);
      d.querySelector("#jdCodiC").addEventListener("keydown", (e) => { if (e.key === "Enter") confirma(); });
      d.querySelector("#jdTorna").addEventListener("click", () => { d.querySelector("#jdPas2").hidden = true; d.querySelector("#jdPas1").hidden = false; avis(""); });
      d.querySelector("#jdTanca").addEventListener("click", () => d.remove());
      const s2 = d.querySelector("#jdSurt"); if (s2) s2.addEventListener("click", () => { Jocs.posaJo(null); d.remove(); });
      d.addEventListener("click", (e) => { if (e.target === d) d.remove(); });
      setTimeout(() => d.querySelector("#jdCorreu").focus(), 30);
    }
  };
  // Una partida a mitges de la vegada anterior (pestanya tancada de cop) s'envia en obrir qualsevol joc;
  // la d'ara, quan se surt de la pàgina.
  setTimeout(() => Jocs.abandona(), 1500);
  window.addEventListener("pagehide", () => { Jocs.deixaDeMirar(true); Jocs.abandona(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) Jocs.deixaDeMirar(true); else if (mirant && !mirant.ini) mirant.ini = Date.now(); });
  window.addEventListener("pageshow", () => { if (mirant && !mirant.ini && !document.hidden) mirant.ini = Date.now(); });
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  const estil = document.createElement("style");
  estil.textContent = ".jocs-jo{font-size:.85rem;color:#6b6b66;margin:6px 0}.jocs-jo button,.jd-botons button{font:inherit;color:#b4462c;background:#fff;border:1px solid #e3e1db;border-radius:999px;padding:1px 10px;cursor:pointer}" +
    "#jocs-dialeg{position:fixed;inset:0;background:#0006;display:flex;align-items:center;justify-content:center;z-index:50;padding:12px}" +
    ".jd-caixa{background:#fff;border-radius:14px;padding:18px 20px;max-width:460px;width:100%;max-height:90vh;overflow:auto;font:16px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif;color:#1d1d1b}" +
    ".jd-caixa h2{margin:0 0 6px;font-size:1.2rem}.jd-caixa label{display:block;margin:8px 0}.jd-caixa input{font:inherit;font-size:1.3rem;letter-spacing:.2em;width:7em;padding:6px 10px;border:2px solid #e3e1db;border-radius:10px;margin-left:6px}" +
    ".jd-llista{display:grid;gap:6px;grid-template-columns:1fr 1fr}.jd-nom{font:inherit;text-align:left;padding:8px 10px;border:1px solid #e3e1db;border-radius:10px;background:#f6f5f2;cursor:pointer}.jd-nom:hover{border-color:#b4462c}" +
    ".jd-caixa h3{font-size:1rem;margin:12px 0 4px}.jd-prog{margin:0;padding-left:18px}.jd-prog li{margin:4px 0}.jd-suau{color:#6b6b66;font-size:.9rem}" +
    ".jd-avis{color:#c33;min-height:1em}.jd-caixa input[type=email]{font:inherit;font-size:1rem;letter-spacing:0;margin-left:0;width:100%;box-sizing:border-box;padding:8px 10px;border:2px solid #e3e1db;border-radius:10px;margin-top:4px}.jd-pri{background:#b4462c!important;color:#fff!important;border-color:#b4462c!important;padding:6px 14px!important}.jd-antic{margin-top:10px;font-size:.9rem;color:#6b6b66}.jd-cor{color:#6b6b66;font-size:.8rem}"+".jd-botons{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}@media(max-width:480px){.jd-llista{grid-template-columns:1fr}}";
  estil.textContent += ".jocs-jo .jd-avb{font-size:1.6rem;line-height:1;padding:2px 6px;border-radius:12px;vertical-align:middle;margin-right:4px;background:#f6f3ec}.jd-avs{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px;margin:10px 0}.jd-avs button{font-size:1.9rem;line-height:1;padding:6px;border-radius:12px;border:2px solid #e3e1db;background:#f6f5f2;cursor:pointer}.jd-avs button[aria-pressed=true]{border-color:#b4462c;background:#fbe9e4}";
  document.head.appendChild(estil);

  // 19.12.2026: els avatars es veuen com a imatges 3D (Fluent Emoji de Microsoft, MIT) a tots els jocs.
  // L'avatar es continua guardant i enviant com a emoji; aquí només es canvia com es dibuixa.
  const BASE_AV = (function () { try { return new URL("avatars/", document.currentScript.src).href; } catch (e) { return "/jocs/avatars/"; } })();
  const codiAv = (a) => Array.from(a).filter((c) => c !== "\ufe0f").map((c) => c.codePointAt(0).toString(16)).join("-");
  const RE_AV = new RegExp("(" + Jocs.AVATARS.map((a) => a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\ufe0f?", "gu");
  Jocs.avImg = (a, cls) => Jocs.AVATARS.includes(a) ? '<img class="jav' + (cls ? " " + cls : "") + '" src="' + BASE_AV + codiAv(a) + '.webp" alt="' + a + '" draggable="false">' : esc(a || "");
  const SALTA = /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|SELECT|TITLE|CANVAS|SVG|CODE|PRE)$/;
  function canviaAvatars(arrel) {
    const tw = document.createTreeWalker(arrel, NodeFilter.SHOW_TEXT, { acceptNode: (n) => {
      for (let p = n.parentNode; p && p !== document.body; p = p.parentNode) { if (SALTA.test(p.nodeName) || (p.classList && p.classList.contains("sense-av")) || p.isContentEditable) return NodeFilter.FILTER_REJECT; }
      RE_AV.lastIndex = 0; return RE_AV.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    } });
    const llista = []; while (tw.nextNode()) llista.push(tw.currentNode);
    llista.forEach((n) => {
      const f = document.createDocumentFragment(); let i = 0, m; RE_AV.lastIndex = 0;
      const t = n.nodeValue;
      while ((m = RE_AV.exec(t))) {
        if (m.index > i) f.appendChild(document.createTextNode(t.slice(i, m.index)));
        const img = document.createElement("img"); img.className = "jav"; img.alt = m[1]; img.draggable = false; img.src = BASE_AV + codiAv(m[1]) + ".webp";
        f.appendChild(img); i = m.index + m[0].length;
      }
      if (i < t.length) f.appendChild(document.createTextNode(t.slice(i)));
      n.parentNode.replaceChild(f, n);
    });
  }
  const estilAv = document.createElement("style");
  estilAv.textContent = "img.jav{height:1.3em;width:1.3em;vertical-align:-.3em;object-fit:contain;display:inline-block;margin:0 .05em;pointer-events:none;user-select:none}";
  document.head.appendChild(estilAv);
  let pendentAv = false;
  const obsAv = new MutationObserver(() => { if (pendentAv) return; pendentAv = true; requestAnimationFrame(() => { pendentAv = false; canviaAvatars(document.body); }); });
  document.addEventListener("DOMContentLoaded", () => { canviaAvatars(document.body); obsAv.observe(document.body, { childList: true, subtree: true, characterData: true }); });
  window.Jocs = Jocs;
  document.addEventListener("DOMContentLoaded", () => { Jocs.pintaJo(); Jocs.buidaCua(); });
})();
