// =============================================================================
// Jocs en directe: tota la classe juga la mateixa partida alhora, cadascú al seu
// portàtil, i el professor veu la classificació a la pissarra.
//
// Cada joc hi posa:
//   Directe.configura({ joc, nom, tema(), prepara(n), juga(dades), temps, quantitat })
//     · prepara(n): el contingut d'una partida nova amb les opcions triades (professor);
//       n és la quantitat triada (preguntes, paraules, rondes…) si el joc en dona a triar
//     · quantitat: { et: "Paraules", v: [5, 10, 15], def: 5 } (opcional)
//     · juga(dades): comença aquesta partida (alumne)
//   Directe.progres({ punts, encerts, total, fet, detall }) a mesura que l'alumne juga.
// Mentre l'alumne és en una sala, els resultats no s'envien pel camí habitual:
// els desa la sala en acabar.
// =============================================================================
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const SERV = () => (window.Jocs ? Jocs.SERVIDOR : "https://jocs.ignasicorney.workers.dev");
  const wsUrl = (codi, rol, nom) => SERV().replace(/^http/, "ws") + "/ws/cursa/" + codi + "?rol=" + rol + (nom ? "&nom=" + encodeURIComponent(nom) : "") + (rol === "profe" ? "&clau=" + encodeURIComponent(Jocs.clauProfe()) : "");
  const mmss = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const ordinal = (n) => n + (n === 1 || n === 3 ? "r" : n === 2 ? "n" : n === 4 ? "t" : "è");
  const codiBonic = (c) => String(c).slice(0, 3) + " " + String(c).slice(3);
  const ssLleg = (k) => { try { return JSON.parse(sessionStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const ssDesa = (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  let C = null;                 // configuració del joc
  let ws = null, tancat = false, reintent = null, rellotge = null;
  let A = null;                 // alumne: { codi, nom, est, jugant, darrer }
  let PR = null;                // professor: { codi, est }

  const Directe = {
    actiu: false,
    configura(cfg) {
      C = cfg;
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", munta); else munta();
    },
    progres(p) {
      if (!A || !A.est || A.est.fase !== "joc") return;
      A.darrer = { t: "progres", punts: p.punts | 0, encerts: p.encerts | 0, total: p.total | 0, fet: !!p.fet, detall: p.detall || "" };
      if (p.fet) A.fet = true;
      envia(A.darrer);
      barra();
    }
  };
  window.Directe = Directe;

  // Mentre es juga en directe, la sala desa els resultats: no s'envien dues vegades.
  function tapaRegistre() {
    if (!window.Jocs || Jocs._directe) return;
    const original = Jocs.registra;
    Jocs.registra = function (r) { return Directe.actiu ? Promise.resolve({ enviat: false, directe: true }) : original.call(Jocs, r); };
    Jocs._directe = true;
  }

  function envia(m) { try { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); } catch (e) {} }
  function connecta(url, onEstat) {
    tancat = false;
    clearTimeout(reintent);
    try { ws = new WebSocket(url); } catch (e) { reintent = setTimeout(() => connecta(url, onEstat), 2500); return; }
    ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } onEstat(m); };
    ws.onclose = () => { if (!tancat) reintent = setTimeout(() => connecta(url, onEstat), 2000); };
    ws.onopen = () => { if (A && A.darrer && A.est && A.est.fase === "joc") envia(A.darrer); };
  }
  function desconnecta() { tancat = true; clearTimeout(reintent); try { ws && ws.close(); } catch (e) {} ws = null; }

  // ---------------------------------------------------------------- botons
  function munta() {
    tapaRegistre();
    estil();
    const lloc = (C.lloc && document.querySelector(C.lloc)) || document.querySelector(".marc");
    const caixa = document.createElement("span");
    caixa.className = "dr-botons";
    caixa.innerHTML = '<button type="button" class="dr-b" id="drCodi" title="Entra a una partida en directe amb el codi que et dona el professor">🔢 Tinc un codi</button>' +
      '<button type="button" class="dr-b" id="drProfe" title="Professorat: tota la classe juga aquesta partida alhora">📡 En directe</button>';
    if (lloc) lloc.appendChild(caixa);
    else { const j = $("jocs-jo") || document.querySelector("header"); j.insertAdjacentElement("afterend", caixa); }
    $("drCodi").addEventListener("click", () => dialegCodi());
    $("drProfe").addEventListener("click", () => dialegProfe());
    // Enllaç directe: …/?sala=123456
    const q = new URLSearchParams(location.search).get("sala");
    const s = ssLleg("dr-sala");
    if (q && /^\d{6}$/.test(q)) {
      if (s && s.codi === q && s.nom) entra(q, s.nom); else dialegCodi(q);
    } else if (s && s.joc === C.joc && s.nom) {
      // Si s'ha recarregat la pàgina, torna a la sala (si encara existeix).
      fetch(SERV() + "/api/cursa/" + s.codi).then((r) => r.ok ? r.json() : null).then((i) => { if (i && i.fase !== "final") entra(s.codi, s.nom); else ssDesa("dr-sala", null); }).catch(() => {});
    }
  }

  // ---------------------------------------------------------------- finestres
  function finestra(html, opcions) {
    tanca();
    const d = document.createElement("div");
    d.id = "drFinestra";
    d.className = "dr-fons" + (opcions && opcions.gran ? " gran" : "");
    d.innerHTML = '<div class="dr-caixa" role="dialog" aria-modal="true">' + html + "</div>";
    document.body.appendChild(d);
    if (!opcions || !opcions.fixa) d.addEventListener("click", (e) => { if (e.target === d) tanca(); });
    return d;
  }
  let retorna = null;   // torna les opcions del joc al seu lloc
  function tanca() { if (retorna) { retorna(); retorna = null; } const d = $("drFinestra"); if (d) d.remove(); }
  // Porta les opcions del joc (llengua, tema, nivell…) dins de la finestra, i en tancar-la les torna on eren.
  function portaOpcions(dins, refresca) {
    const els = [...document.querySelectorAll(C.opcions || ".tria")].filter((e) => !dins.contains(e));
    if (!els.length) return false;
    const marques = els.map((e) => { const m = document.createComment("dr"); e.parentNode.insertBefore(m, e); return m; });
    els.forEach((e) => dins.appendChild(e));
    const escolta = () => setTimeout(refresca, 60);
    dins.addEventListener("click", escolta); dins.addEventListener("change", escolta);
    retorna = () => { els.forEach((e, k) => { marques[k].parentNode.insertBefore(e, marques[k]); marques[k].remove(); }); };
    return true;
  }

  // ---------------------------------------------------------------- alumne
  async function dialegCodi(codiInicial) {
    const jo = window.Jocs && Jocs.jo();
    const d = finestra('<h2>🔢 Partida en directe</h2><p>Escriu el codi que surt a la pissarra.</p>' +
      '<label class="dr-l">Codi <input id="drC" class="dr-codi" inputmode="numeric" maxlength="7" autocomplete="off" placeholder="000 000"></label>' +
      '<div id="drNoms"></div><p class="dr-avis" id="drAvis"></p><div class="dr-peu"><button type="button" class="dr-b" id="drTanca">Tanca</button></div>');
    $("drTanca").addEventListener("click", tanca);
    const inp = $("drC");
    const mira = async () => {
      const v = inp.value.replace(/\D/g, "");
      $("drNoms").innerHTML = ""; $("drAvis").textContent = "";
      if (v.length !== 6) return;
      $("drAvis").textContent = "Buscant la partida…";
      let info;
      try { const r = await fetch(SERV() + "/api/cursa/" + v); info = await r.json(); if (!r.ok) throw new Error(info.error || "No trobada"); }
      catch (e) { $("drAvis").textContent = e.message === "Failed to fetch" ? "No hi ha connexió amb el servidor." : "No hi ha cap partida amb aquest codi."; return; }
      if (info.joc !== C.joc) {
        $("drAvis").innerHTML = "Aquesta partida és del joc <b>" + esc(info.nom) + "</b>. T'hi porto…";
        setTimeout(() => { location.href = "../" + encodeURIComponent(info.joc) + "/?sala=" + v; }, 700);
        return;
      }
      if (info.fase === "final") { $("drAvis").textContent = "Aquesta partida ja s'ha acabat."; return; }
      $("drAvis").textContent = "";
      let noms = null;
      if (info.classe) { try { const r = await fetch(SERV() + "/api/classe/" + info.classe); const c = await r.json(); if (r.ok) noms = c.alumnes; } catch (e) {} }
      if (noms && noms.length) {
        $("drNoms").innerHTML = "<p><b>" + esc(info.nom) + "</b>" + (info.tema ? " · " + esc(info.tema) : "") + "<br>Tria el teu nom:</p>" + '<div class="dr-llista">' + noms.map((n) => '<button type="button" class="dr-nom' + (jo && jo.alumne === n ? " dr-jo" : "") + '">' + esc(n) + "</button>").join("") + "</div>";
        $("drNoms").querySelectorAll(".dr-nom").forEach((b) => b.addEventListener("click", () => entra(v, b.textContent)));
      } else {
        $("drNoms").innerHTML = "<p><b>" + esc(info.nom) + "</b>" + (info.tema ? " · " + esc(info.tema) : "") + '</p><label class="dr-l">El teu nom <input id="drN" maxlength="40" autocomplete="off" value="' + esc(jo && jo.alumne ? jo.alumne : "") + '"></label><div class="dr-peu"><button type="button" class="dr-b dr-pri" id="drEntra">Entra</button></div>';
        const go = () => { const n = $("drN").value.trim(); if (n) entra(v, n); };
        $("drEntra").addEventListener("click", go);
        $("drN").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
        $("drN").focus();
      }
    };
    inp.addEventListener("input", mira);
    if (codiInicial) { inp.value = codiInicial; mira(); }
    setTimeout(() => inp.focus(), 30);
  }

  function entra(codi, nom) {
    tanca();
    A = { codi, nom, est: null, jugant: false, fet: false, darrer: null };
    Directe.actiu = true;
    ssDesa("dr-sala", { codi, nom, joc: C.joc });
    document.body.classList.add("dr-alumne");
    if (!$("drBarra")) { const b = document.createElement("div"); b.id = "drBarra"; b.className = "dr-barra"; document.body.prepend(b); }
    barra();
    connecta(wsUrl(codi, "alumne", nom), estatAlumne);
    clearInterval(rellotge); rellotge = setInterval(barra, 1000);
  }
  function surt() {
    desconnecta(); clearInterval(rellotge);
    ssDesa("dr-sala", null);
    Directe.actiu = false;
    const u = new URL(location.href); u.searchParams.delete("sala");
    location.href = u.toString();
  }
  function estatAlumne(m) {
    if (m.t === "expulsat") { ssDesa("dr-sala", null); Directe.actiu = false; desconnecta(); finestra("<h2>Has sortit de la partida</h2><p>El professor t'ha tret de la sala.</p>", { fixa: true }); setTimeout(surt, 2500); return; }
    if (m.t !== "estat") return;
    m.desfas = Date.now() - m.ara;
    A.est = m;
    if (m.fase === "espera") {
      finestra('<h2>📡 Ja hi ets, ' + esc(A.nom) + "!</h2><p><b>" + esc(m.nom) + "</b>" + (m.tema ? " · " + esc(m.tema) : "") + "</p><p>Esperant que el professor comenci la partida… (" + m.n + (m.n === 1 ? " jugador" : " jugadors") + ')</p><div class="dr-peu"><button type="button" class="dr-b" id="drSurt">Surt</button></div>', { fixa: true });
      $("drSurt").addEventListener("click", surt);
    } else if (m.fase === "joc") {
      if (!A.jugant) {
        A.jugant = true; tanca();
        try { C.juga(m.dades); } catch (e) { console.error(e); }
        window.scrollTo(0, 0);
      }
    } else if (m.fase === "final") {
      final(m);
    }
    barra();
  }
  function barra() {
    const b = $("drBarra"); if (!b || !A) return;
    const m = A.est;
    let h = '<span>📡 <b>' + esc(C.nom) + "</b> · sala " + codiBonic(A.codi) + " · " + esc(A.nom) + "</span>";
    if (m && m.fase === "joc") {
      if (m.temps) { const resta = m.inici + m.temps * 1000 - (Date.now() - m.desfas); h += '<span class="dr-t' + (resta < 30000 ? " poc" : "") + '">⏱ ' + mmss(resta) + "</span>"; }
      else h += '<span class="dr-t">⏱ ' + mmss(Date.now() - m.desfas - m.inici) + "</span>";
      if (m.jo) h += "<span>" + m.jo.punts + " punts · " + ordinal(m.jo.posicio) + " de " + m.n + "</span>";
      if (A.fet) h += "<span>✔ Has acabat! Esperant els altres…</span>";
    } else if (m && m.fase === "espera") h += "<span>Esperant que comenci…</span>";
    else if (!m) h += "<span>Connectant…</span>";
    b.innerHTML = h;
  }
  function final(m) {
    clearInterval(rellotge); barra();
    const jo = m.jo;
    const cl = m.classificacio || [];
    finestra("<h2>🏁 Fi de la partida</h2>" + (jo ? '<p class="dr-gran">' + (jo.posicio <= 3 ? ["🥇", "🥈", "🥉"][jo.posicio - 1] + " " : "") + ordinal(jo.posicio) + " de " + m.n + "</p><p>" + jo.punts + " punts" + (jo.total ? " · " + jo.encerts + " de " + jo.total : "") + "</p>" : "") +
      taula(cl.slice(0, 10), A.nom) + '<div class="dr-peu"><button type="button" class="dr-b dr-pri" id="drSurt">D\'acord</button></div>', { fixa: true });
    $("drSurt").addEventListener("click", surt);
  }
  function taula(cl, jo, profe) {
    if (!cl.length) return '<p class="dr-suau">Encara no hi ha ningú.</p>';
    const max = Math.max(1, ...cl.map((x) => x.punts));
    return '<table class="dr-taula"><tbody>' + cl.map((x, k) => '<tr class="' + (x.nom === jo ? "dr-jo" : "") + '"><td class="dr-pos">' + (k < 3 && x.punts > 0 ? ["🥇", "🥈", "🥉"][k] : k + 1) + "</td><td>" + (profe ? '<span class="dr-on' + (x.on ? "" : " off") + '"></span>' : "") + esc(x.nom) + (x.fet ? ' <span class="dr-fet">✔ ' + mmss(x.ms) + "</span>" : "") + '</td><td class="dr-barres"><span style="width:' + Math.round(100 * x.punts / max) + '%"></span></td><td class="dr-p"><b>' + x.punts + "</b>" + (x.total ? ' <small>' + x.encerts + "/" + x.total + "</small>" : "") + "</td></tr>").join("") + "</tbody></table>";
  }

  // ---------------------------------------------------------------- professor
  async function dialegProfe(avis) {
    if (!window.Jocs) return;
    if (!Jocs.clauProfe()) {
      finestra('<h2>👩‍🏫 Partida en directe</h2><p>Escriu la clau del professor (la mateixa de les Preguntes).</p><label class="dr-l">Clau <input id="drK" type="password" autocomplete="off"></label><p class="dr-avis">' + esc(avis || "") + '</p><div class="dr-peu"><button type="button" class="dr-b" id="drTanca">Tanca</button><button type="button" class="dr-b dr-pri" id="drOk">Entra</button></div>');
      const go = async () => {
        const k = $("drK").value.trim(); if (!k) return;
        Jocs.posaClauProfe(k);
        try { await Jocs.api("/api/profe", { profe: true }); dialegProfe(); } catch (e) { Jocs.posaClauProfe(null); dialegProfe(e.message === "Failed to fetch" ? "No hi ha connexió amb el servidor." : "Clau incorrecta."); }
      };
      $("drOk").addEventListener("click", go); $("drK").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
      $("drTanca").addEventListener("click", tanca); $("drK").focus();
      return;
    }
    let classes = [];
    try { classes = await Jocs.api("/api/classes", { profe: true }); } catch (e) { if (/Clau/.test(e.message)) { Jocs.posaClauProfe(null); return dialegProfe("Clau incorrecta."); } }
    const llegeix = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
    const desa = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
    const tDef = String(C.temps != null ? C.temps : 0);
    finestra("<h2>📡 " + esc(C.nom) + " en directe</h2><p>Tota la classe jugarà la mateixa partida, cadascú al seu portàtil: <b id=\"drTema\">" + esc(C.tema ? C.tema() : "") + "</b>.</p>" +
      '<div class="dr-opc" id="drOpc"></div>' +
      '<label class="dr-l">Classe <select id="drCl"><option value="">Sense desar resultats</option>' + classes.map((c) => '<option value="' + c.codi + '">' + esc(c.nom) + "</option>").join("") + "</select></label>" +
      (C.quantitat ? '<label class="dr-l">' + esc(C.quantitat.et) + ' <select id="drQ">' + C.quantitat.v.map((v) => '<option value="' + v + '">' + v + "</option>").join("") + "</select></label>" : "") +
      '<label class="dr-l">Temps <select id="drT">' + [[0, "Sense límit"], [60, "1 min"], [120, "2 min"], [180, "3 min"], [300, "5 min"], [420, "7 min"], [600, "10 min"], [900, "15 min"], [1200, "20 min"]].map(([v, t]) => '<option value="' + v + '">' + t + "</option>").join("") + "</select></label>" +
      '<p class="dr-suau">Si tries una classe, cada alumne tria el seu nom de la llista i, en acabar, el resultat es desa amb el seu nom (el trobaràs a «Notes dels jocs»).</p><p class="dr-avis" id="drAvis"></p>' +
      '<div class="dr-peu"><button type="button" class="dr-b" id="drTanca">Tanca</button><button type="button" class="dr-b dr-pri" id="drCrea">Crea la sala</button></div>');
    if (!portaOpcions($("drOpc"), () => { const t = $("drTema"); if (t && C.tema) t.textContent = C.tema(); })) $("drOpc").remove();
    $("drCl").value = llegeix("dr-classe", "");
    $("drT").value = llegeix("dr-temps-" + C.joc, tDef);
    if (!$("drT").value) $("drT").value = tDef;
    if (C.quantitat) { $("drQ").value = llegeix("dr-q-" + C.joc, String(C.quantitat.def)); if (!$("drQ").value) $("drQ").value = String(C.quantitat.def); }
    $("drTanca").addEventListener("click", tanca);
    $("drCrea").addEventListener("click", async () => {
      $("drCrea").disabled = true; $("drAvis").textContent = "Preparant la partida…";
      desa("dr-classe", $("drCl").value); desa("dr-temps-" + C.joc, $("drT").value);
      if (C.quantitat) desa("dr-q-" + C.joc, $("drQ").value);
      try {
        const dades = await C.prepara(C.quantitat ? Number($("drQ").value) : undefined);
        const r = await Jocs.api("/api/cursa", { profe: true, body: { joc: C.joc, nom: C.nom, tema: C.tema ? C.tema() : "", classe: $("drCl").value, temps: Number($("drT").value), dades } });
        obreProfe(r.codi);
      } catch (e) { $("drCrea").disabled = false; $("drAvis").textContent = e.message === "Failed to fetch" ? "No hi ha connexió amb el servidor." : e.message; }
    });
  }
  function obreProfe(codi) {
    tanca();
    PR = { codi, est: null };
    let d = $("drProfePanell");
    if (!d) { d = document.createElement("div"); d.id = "drProfePanell"; d.className = "dr-panell"; document.body.appendChild(d); }
    document.body.classList.add("dr-profe");
    d.innerHTML = '<p class="dr-suau">Connectant…</p>';
    connecta(wsUrl(codi, "profe"), (m) => { if (m.t === "estat") { m.desfas = Date.now() - m.ara; PR.est = m; pintaProfe(); } });
    clearInterval(rellotge); rellotge = setInterval(() => { if (PR && PR.est && PR.est.fase === "joc") pintaRellotge(); }, 1000);
  }
  function pintaRellotge() {
    const m = PR.est, el = $("drRel"); if (!el) return;
    if (m.temps) { const resta = m.inici + m.temps * 1000 - (Date.now() - m.desfas); el.textContent = mmss(resta); el.classList.toggle("poc", resta < 30000); }
    else el.textContent = mmss(Date.now() - m.desfas - m.inici);
  }
  function pintaProfe() {
    const m = PR.est, d = $("drProfePanell");
    const adreca = location.host + location.pathname.replace(/index\.html$/, "");
    let h = '<div class="dr-cap"><div><div class="dr-suau">📡 ' + esc(m.nom) + (m.tema ? " · " + esc(m.tema) : "") + "</div>";
    if (m.fase === "espera") {
      h += '<div class="dr-instr">Entreu a <b>' + esc(adreca) + '</b>, premeu «🔢 Tinc un codi» i escriviu:</div></div><div class="dr-codigran">' + codiBonic(m.codi) + "</div></div>";
      const cl = m.classificacio || [];
      h += '<div class="dr-xips">' + (cl.length ? cl.map((x) => '<button type="button" class="dr-xip' + (x.on ? "" : " off") + '" data-nom="' + esc(x.nom) + '" title="Treu-lo de la sala">' + esc(x.nom) + "</button>").join("") : '<span class="dr-suau">Encara no ha entrat ningú.</span>') + "</div>";
      h += '<div class="dr-peu"><span class="dr-suau">' + cl.length + (cl.length === 1 ? " jugador" : " jugadors") + '</span><button type="button" class="dr-b" id="drTancaP">Tanca la sala</button><button type="button" class="dr-b dr-pri dr-gran-b" id="drCom"' + (cl.length ? "" : " disabled") + ">▶ Comença</button></div>";
    } else {
      const cl = m.classificacio || [];
      const fets = cl.filter((x) => x.fet).length;
      h += '<div class="dr-instr">Sala <b>' + codiBonic(m.codi) + "</b> · " + (m.fase === "final" ? "partida acabada" : fets + " de " + cl.length + " han acabat") + "</div></div>" +
        (m.fase === "joc" ? '<div class="dr-codigran" id="drRel"></div>' : '<div class="dr-codigran">🏁</div>') + "</div>";
      if (m.fase === "final" && cl.length) h += '<div class="dr-podi">' + cl.slice(0, 3).map((x, k) => '<div class="dr-p' + k + '"><div>' + ["🥇", "🥈", "🥉"][k] + "</div><b>" + esc(x.nom) + "</b><span>" + x.punts + " punts</span></div>").join("") + "</div>";
      h += taula(cl, "", true);
      h += '<div class="dr-peu">' + (m.fase === "final" ? (m.classe ? '<span class="dr-suau">✔ Resultats desats a la classe.</span>' : "") + '<button type="button" class="dr-b dr-pri" id="drTancaP">Tanca</button>' : '<button type="button" class="dr-b" id="drAcaba">⏹ Acaba la partida</button>') + "</div>";
    }
    d.innerHTML = h;
    if (m.fase === "joc") pintaRellotge();
    d.querySelectorAll(".dr-xip").forEach((b) => b.addEventListener("click", () => { if (confirm("Vols treure «" + b.dataset.nom + "» de la sala?")) envia({ t: "expulsa", nom: b.dataset.nom }); }));
    const bc = $("drCom"); if (bc) bc.addEventListener("click", () => envia({ t: "comenca" }));
    const ba = $("drAcaba"); if (ba) ba.addEventListener("click", () => { if (confirm("Vols acabar la partida ara?")) envia({ t: "acaba" }); });
    const bt = $("drTancaP"); if (bt) bt.addEventListener("click", () => { if (m.fase === "espera" && !confirm("Vols tancar la sala?")) return; desconnecta(); clearInterval(rellotge); PR = null; d.remove(); document.body.classList.remove("dr-profe"); });
  }

  // ---------------------------------------------------------------- estil
  function estil() {
    if ($("drEstil")) return;
    const s = document.createElement("style");
    s.id = "drEstil";
    s.textContent =
      ".dr-botons{display:inline-flex;gap:8px;flex-wrap:wrap}" +
      ".dr-b{font:inherit;padding:8px 14px;border-radius:10px;border:1px solid #b4462c;background:#fff;color:#b4462c;cursor:pointer;white-space:nowrap}" +
      ".dr-b:disabled{opacity:.5;cursor:default}.dr-b.dr-pri{background:#b4462c;color:#fff}.dr-gran-b{font-size:1.2rem;padding:10px 22px}" +
      ".dr-fons{position:fixed;inset:0;background:#0007;display:flex;align-items:center;justify-content:center;z-index:2000;padding:12px}" +
      ".dr-caixa{background:#fff;color:#1d1d1b;border-radius:14px;padding:18px 20px;max-width:520px;width:100%;max-height:92vh;overflow:auto;font:16px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif}" +
      ".dr-caixa h2{margin:0 0 8px;font-size:1.25rem}.dr-l{display:block;margin:10px 0}.dr-l input,.dr-l select{font:inherit;padding:6px 10px;border:2px solid #e3e1db;border-radius:10px;margin-left:6px;max-width:100%}" +
      ".dr-opc{background:#f6f5f2;border-radius:12px;padding:8px 10px;margin:8px 0}.dr-opc .tria{margin:4px 0}.dr-opc .tria .et{min-width:0}.dr-caixa:has(.dr-opc){max-width:760px}" +
      ".dr-codi{font-size:1.5rem!important;letter-spacing:.15em;width:8em}.dr-avis{color:#c33;min-height:1.2em}.dr-suau{color:#6b6b66;font-size:.92rem}.dr-gran{font-size:2rem;font-weight:700;color:#b4462c;margin:4px 0}" +
      ".dr-peu{display:flex;gap:8px;justify-content:flex-end;align-items:center;flex-wrap:wrap;margin-top:12px}" +
      ".dr-llista{display:grid;gap:6px;grid-template-columns:1fr 1fr}.dr-nom{font:inherit;text-align:left;padding:8px 10px;border:1px solid #e3e1db;border-radius:10px;background:#f6f5f2;cursor:pointer}.dr-nom:hover,.dr-nom.dr-jo{border-color:#b4462c}" +
      ".dr-barra{position:sticky;top:0;z-index:1500;background:#1d1d1b;color:#fff;display:flex;gap:14px;flex-wrap:wrap;justify-content:center;padding:6px 12px;font:15px/1.4 system-ui,-apple-system,'Segoe UI',sans-serif}" +
      ".dr-t{font-variant-numeric:tabular-nums;font-weight:700}.dr-t.poc{color:#ff8f7a}" +
      "body.dr-alumne .tria:not([data-dr-visible]),body.dr-alumne #bNova,body.dr-alumne #bTorna,body.dr-alumne #bOtra,body.dr-alumne .dr-botons,body.dr-alumne [data-no-directe]{display:none!important}" +
      ".dr-panell{position:fixed;inset:0;z-index:1800;background:#f6f5f2;overflow:auto;padding:20px max(16px,calc((100vw - 1100px)/2));font:16px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif;color:#1d1d1b}" +
      ".dr-cap{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:14px}.dr-instr{font-size:1.25rem;margin-top:4px}" +
      ".dr-codigran{font-size:clamp(2.6rem,9vw,5.5rem);font-weight:800;letter-spacing:.06em;color:#b4462c;font-variant-numeric:tabular-nums;line-height:1}.dr-codigran.poc{color:#c33}" +
      ".dr-xips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.dr-xip{font:inherit;font-size:1.1rem;padding:6px 14px;border-radius:999px;border:1px solid #e3e1db;background:#fff;cursor:pointer}.dr-xip.off{opacity:.5}" +
      ".dr-taula{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden}.dr-taula td{padding:7px 10px;border-bottom:1px solid #eee;font-size:1.05rem}" +
      ".dr-taula tr.dr-jo td{background:#fbecc2}.dr-pos{width:2.5em;text-align:center;font-weight:700}.dr-p{text-align:right;white-space:nowrap}.dr-p small{color:#6b6b66}" +
      ".dr-barres{width:35%}.dr-barres span{display:block;height:10px;border-radius:5px;background:#b4462c;min-width:2px}.dr-fet{color:#2f8f5b;font-size:.85rem;font-weight:700}" +
      ".dr-on{display:inline-block;width:8px;height:8px;border-radius:50%;background:#2f8f5b;margin-right:6px;vertical-align:middle}.dr-on.off{background:#ccc}" +
      ".dr-podi{display:flex;justify-content:center;gap:14px;margin:6px 0 16px;flex-wrap:wrap}.dr-podi>div{background:#fff;border-radius:12px;padding:10px 18px;text-align:center;min-width:140px}.dr-podi>div div{font-size:2.2rem}.dr-podi b{display:block;font-size:1.2rem}.dr-podi span{color:#6b6b66}" +
      ".dr-podi .dr-p0{order:2;transform:translateY(-8px)}.dr-podi .dr-p1{order:1}.dr-podi .dr-p2{order:3}" +
      "@media(max-width:600px){.dr-llista{grid-template-columns:1fr}.dr-barres{display:none}.dr-panell{padding:12px}}";
    document.head.appendChild(s);
  }
})();
