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
  const AVATARS = ["🦊", "🐼", "🐯", "🦁", "🐸", "🐙", "🦉", "🐧", "🐨", "🐵", "🦄", "🐲", "🐢", "🦖", "🐬", "🦋", "🐝", "🐞", "🦀", "🐳", "🐺", "🦝", "🐻", "🐰", "🐱", "🐶", "🦔", "🦩", "🦜", "🐌", "👽", "🤖", "👻", "🧙", "🦸", "🥷"];
  const tokenJo = () => { const jo = window.Jocs && Jocs.jo(); return jo && jo.token ? jo.token : ""; };
  const wsUrl = (codi, rol, nom, av) => SERV().replace(/^http/, "ws") + "/ws/cursa/" + codi + "?rol=" + rol + (nom ? "&nom=" + encodeURIComponent(nom) : "") + (av ? "&av=" + encodeURIComponent(av) : "") + (rol === "alumne" && tokenJo() ? "&tok=" + encodeURIComponent(tokenJo()) : "") + (rol === "alumne" && amfDe(codi) ? "&amf=" + amfDe(codi) : "") + (rol === "profe" ? "&clau=" + encodeURIComponent(Jocs.clauProfe()) : "");
  // Partides «amb amics» (sense classe): qui la crea en té la clau d'amfitrió per començar-la i acabar-la.
  const amfDe = (codi) => { try { const o = JSON.parse(sessionStorage.getItem("dr-amf") || "null"); return o && o.codi === codi ? o.amf : ""; } catch (e) { return ""; } };
  const mmss = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const ordinal = (n) => n + (n === 1 || n === 3 ? "r" : n === 2 ? "n" : n === 4 ? "t" : "è");
  const codiBonic = (c) => String(c).slice(0, 3) + " " + String(c).slice(3);
  const ssLleg = (k) => { try { return JSON.parse(sessionStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const ssDesa = (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  let C = null;                 // configuració del joc
  let ws = null, tancat = false, reintent = null, rellotge = null;
  let A = null;                 // alumne: { codi, nom, est, jugant, darrer }
  let PR = null;                // professor: { codi, est }
  // Partides a mitges fora del directe: cada Directe.progres hi deixa l'estat (comu.js l'envia si l'alumne no acaba).
  // p.tema pot ser una funció. Si els comptadors baixen o canvia el total, és una partida nova: l'anterior queda a mitges.
  function enCursAuto(p) {
    if (!window.Jocs || !Jocs.enCurs) return;
    if (p.fet) { Jocs.enCurs(null); return; }
    const joc = (location.pathname.match(/\/jocs\/([^/]+)/) || [])[1] || "joc";
    let tema = "";
    try { tema = typeof p.tema === "function" ? p.tema() : (p.tema || ""); } catch (e) {}
    if (!tema) { const h = document.querySelector("h1"); tema = h ? h.textContent.trim() : ""; }
    let ant = Jocs.enCursActual();
    if (ant && ant.auto && (ant.joc !== joc || ant.total !== (p.total | 0) || (p.punts | 0) < (ant.punts | 0) || (p.encerts | 0) < (ant.encerts | 0))) { Jocs.abandona(); ant = null; }
    Jocs.enCurs({ auto: true, joc, tema: String(tema).slice(0, 80), encerts: p.encerts | 0, punts: p.punts | 0, total: p.total | 0, movs: (ant && ant.auto ? ant.movs | 0 : 0) + 1, detall: p.detall || "" });
  }


  const Directe = {
    actiu: false,
    configura(cfg) {
      C = cfg;
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", munta); else munta();
    },
    progres(p) {
      if (!A || !A.est) { try { enCursAuto(p); } catch (e) {} }
      if (!A || !A.est || A.est.fase !== "joc") return;
      A.darrer = { t: "progres", punts: p.punts | 0, encerts: p.encerts | 0, total: p.total | 0, fet: !!p.fet, detall: p.detall || "" };
      if (p.fet) A.fet = true;
      envia(A.darrer);
      barra();
    },
    // Partides per torns: la jugada només s'aplica quan el servidor la reparteix a tothom (C.torns).
    jugada(l) { if (A && A.est && A.est.torns) envia({ t: "jugada", l, k: A.est.torns.jugades.length }); },
    salta() { if (A && A.est && A.est.torns) envia({ t: "salta", k: A.est.torns.jugades.length }); },
    ara() { return A && A.est ? Date.now() - (A.est.desfas || 0) : Date.now(); }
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
    // A dalt, sota el títol: entrar amb un codi (alumnes).
    const cont = document.querySelector(".cont") || document.body;
    const caixa = document.createElement("div");
    caixa.className = "dr-baix";
    caixa.setAttribute("data-no-directe", "");
    caixa.innerHTML = '<div class="dr-unir"><b>🎮 Uneix-te a una partida en directe</b><div class="dr-unir-f"><input id="drCodiIn" class="dr-codi" inputmode="numeric" maxlength="7" placeholder="000 000" aria-label="Codi de la partida" autocomplete="off"><button type="button" class="dr-b dr-pri" id="drUnir">Entra</button><button type="button" class="dr-b" id="drAmics" title="Crea una partida per jugar amb qui vulguis">👫 Crea una partida</button></div></div>';
    const ancora = $("jocs-jo") || document.querySelector("header");
    if (ancora && ancora.parentNode) ancora.insertAdjacentElement("afterend", caixa); else cont.prepend(caixa);
    // El mode professor, a dalt a la dreta (al costat de «← Jocs»).
    const bp = document.createElement("button");
    bp.type = "button"; bp.id = "drProfe"; bp.className = "dr-hprofe"; bp.setAttribute("data-no-directe", "");
    bp.textContent = "👩‍🏫 Mode professor";
    const cap = document.querySelector("header");
    if (cap) cap.appendChild(bp); else document.body.prepend(bp);
    const unir = () => { const v = $("drCodiIn").value.replace(/\D/g, ""); if (v.length === 6) dialegCodi(v); else $("drCodiIn").focus(); };
    $("drUnir").addEventListener("click", unir);
    $("drCodiIn").addEventListener("keydown", (e) => { if (e.key === "Enter") unir(); });
    $("drProfe").addEventListener("click", () => modeProfe());
    $("drAmics").addEventListener("click", dialegAmics);
    // Enllaç directe: …/?sala=123456 (alumnes) o …/?profe (professor)
    const qs = new URLSearchParams(location.search);
    const q = qs.get("sala");
    const s = ssLleg("dr-sala");
    if (q && /^\d{6}$/.test(q)) {
      if (s && s.codi === q && s.nom) entra(q, s.nom, s.av); else dialegCodi(q);
    } else if (s && s.joc === C.joc && s.nom) {
      // Si s'ha recarregat la pàgina, torna a la sala (si encara existeix).
      fetch(SERV() + "/api/cursa/" + s.codi).then((r) => r.ok ? r.json() : null).then((i) => { if (i && i.fase !== "final") entra(s.codi, s.nom, s.av); else ssDesa("dr-sala", null); }).catch(() => {});
    } else if (qs.has("profe")) modeProfe();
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
      // Classe amb correu: l'alumne entra amb el seu correu (verificat), no tria el nom.
      if (info.ambCorreu) {
        const jo = window.Jocs && Jocs.jo();
        const k = jo && jo.token && (jo.classes || []).find((x) => x.codi === info.classe);
        if (k) { triaAvatar(v, k.alumne); return; }
        $("drNoms").innerHTML = "<p><b>" + esc(info.nom) + "</b>" + (info.tema ? " · " + esc(info.tema) : "") + "</p><p>Per jugar aquesta partida, identifica't amb el teu correu de l'institut (només cal fer-ho una vegada).</p>" +
          '<div class="dr-peu"><button type="button" class="dr-b dr-pri" id="drIdent">✉️ Identifica\'m amb el correu</button></div>';
        $("drIdent").addEventListener("click", () => { tanca(); Jocs.dialegJo({ classe: info.classe, motiu: "Per jugar a «" + info.nom + "»", fet: () => dialegCodi(v) }); });
        return;
      }
      let noms = null;
      if (info.classe) { try { const r = await fetch(SERV() + "/api/classe/" + info.classe); const c = await r.json(); if (r.ok) noms = c.alumnes; } catch (e) {} }
      if (noms && noms.length) {
        $("drNoms").innerHTML = "<p><b>" + esc(info.nom) + "</b>" + (info.tema ? " · " + esc(info.tema) : "") + "<br>Tria el teu nom:</p>" + '<div class="dr-llista">' + noms.map((n) => '<button type="button" class="dr-nom' + (jo && jo.alumne === n ? " dr-jo" : "") + '">' + esc(n) + "</button>").join("") + "</div>";
        $("drNoms").querySelectorAll(".dr-nom").forEach((b) => b.addEventListener("click", () => triaAvatar(v, b.textContent)));
      } else {
        $("drNoms").innerHTML = "<p><b>" + esc(info.nom) + "</b>" + (info.tema ? " · " + esc(info.tema) : "") + '</p><label class="dr-l">El teu nom <input id="drN" maxlength="40" autocomplete="off" value="' + esc(jo && jo.alumne ? jo.alumne : "") + '"></label><div class="dr-peu"><button type="button" class="dr-b dr-pri" id="drEntra">Entra</button></div>';
        const go = () => { const n = $("drN").value.trim(); if (n) triaAvatar(v, n); };
        $("drEntra").addEventListener("click", go);
        $("drN").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
        $("drN").focus();
      }
    };
    inp.addEventListener("input", mira);
    if (codiInicial) { inp.value = codiInicial; mira(); }
    setTimeout(() => inp.focus(), 30);
  }

  // ---------------------------------------------------------------- amb amics (sense classe)
  function dialegAmics() {
    const tDef = String(C.temps != null ? C.temps : 0);
    const jo = window.Jocs && Jocs.jo();
    const nomDef = llegeixL("dr-nom-lliure", "") || (jo && jo.alumne) || "";
    finestra("<h2>👫 Partida amb qui vulguis</h2><p class=\"dr-suau\">Crea una partida, envia el codi per WhatsApp i jugueu-hi tots alhora, cadascú al seu mòbil o ordinador. Tu també hi jugues. No es desa cap nota.</p>" +
      '<div class="dr-opc" id="drOpcA"></div><p>Jugareu: <b id="drTemaA">' + esc(C.tema ? C.tema() : "") + "</b></p>" +
      '<div class="dr-fila">' + (C.quantitat ? '<label class="dr-l">' + esc(C.quantitat.et) + ' <select id="drQA">' + C.quantitat.v.map((v) => '<option value="' + v + '">' + v + "</option>").join("") + "</select></label>" : "") +
      '<label class="dr-l">Temps <select id="drTA">' + [[0, "Sense límit"], [60, "1 min"], [120, "2 min"], [180, "3 min"], [300, "5 min"], [600, "10 min"], [900, "15 min"]].map(([v, t]) => '<option value="' + v + '">' + t + "</option>").join("") + "</select></label>" +
      '<label class="dr-l">El teu nom <input type="text" id="drNA" maxlength="40" value="' + esc(nomDef) + '"></label></div><p class="dr-avis" id="drAvisA"></p>' +
      '<div class="dr-peu"><button type="button" class="dr-b" id="drNoA">Cancel·la</button><button type="button" class="dr-b dr-pri dr-gran-b" id="drCreaA">Crea la partida</button></div>', { gran: true });
    if (!portaOpcions($("drOpcA"), () => { const t = $("drTemaA"); if (t && C.tema) t.textContent = C.tema(); })) $("drOpcA").remove();
    $("drTA").value = llegeixL("dr-temps-" + C.joc, tDef); if (!$("drTA").value) $("drTA").value = tDef;
    if (C.quantitat) { $("drQA").value = llegeixL("dr-q-" + C.joc, String(C.quantitat.def)); if (!$("drQA").value) $("drQA").value = String(C.quantitat.def); }
    $("drNoA").addEventListener("click", tanca);
    $("drCreaA").addEventListener("click", async () => {
      const nom = $("drNA").value.trim();
      if (!nom) { $("drAvisA").textContent = "Escriu el teu nom."; $("drNA").focus(); return; }
      $("drCreaA").disabled = true; $("drAvisA").textContent = "Preparant la partida…";
      desaL("dr-nom-lliure", nom); desaL("dr-temps-" + C.joc, $("drTA").value);
      if (C.quantitat) desaL("dr-q-" + C.joc, $("drQA").value);
      try {
        const dades = await C.prepara(C.quantitat ? Number($("drQA").value) : undefined);
        const r = await Jocs.api("/api/cursa", { body: { joc: C.joc, nom: C.nom, tema: C.tema ? C.tema() : "", classe: "", temps: Number($("drTA").value), dades } });
        try { sessionStorage.setItem("dr-amf", JSON.stringify({ codi: r.codi, amf: r.amf })); } catch (e) {}
        triaAvatar(r.codi, nom);
      } catch (e) { $("drCreaA").disabled = false; $("drAvisA").textContent = e.message === "Failed to fetch" ? "No hi ha connexió amb el servidor." : e.message; }
    });
  }
  function botonsComparteix() {
    return '<div class="dr-comp"><button type="button" class="dr-b" id="drWa">🟢 Envia per WhatsApp</button><button type="button" class="dr-b" id="drComp">📲 Comparteix</button><button type="button" class="dr-b" id="drCopia">🔗 Copia l\'enllaç</button><span class="dr-suau" id="drCopiat"></span></div>';
  }
  function lligaComparteix(codi, nom) {
    const enllac = location.origin + location.pathname.replace(/index\.html$/, "") + "?sala=" + codi;
    const text = "Juguem a «" + nom + "»! Entra a " + enllac + " (codi " + codiBonic(codi) + ")";
    const bw = $("drWa"); if (bw) bw.addEventListener("click", () => window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener"));
    const bs = $("drComp"); if (bs) { if (!navigator.share) bs.remove(); else bs.addEventListener("click", () => navigator.share({ title: nom, text: "Juguem a «" + nom + "»! Codi " + codiBonic(codi), url: enllac }).catch(() => {})); }
    const bk = $("drCopia"); if (bk) bk.addEventListener("click", async () => { try { await navigator.clipboard.writeText(enllac); $("drCopiat").textContent = "✔ Copiat"; } catch (e) { $("drCopiat").textContent = enllac; } });
  }

  function triaAvatar(codi, nom) {
    let av = "";
    try { av = localStorage.getItem("dr-avatar") || ""; } catch (e) {}
    if (!AVATARS.includes(av)) av = AVATARS[Math.floor(Math.random() * AVATARS.length)];
    finestra("<h2>Hola, " + esc(nom) + "!</h2><p>Tria el teu avatar:</p>" +
      '<div class="dr-avs">' + AVATARS.map((a) => '<button type="button" data-av="' + a + '" aria-pressed="' + (a === av) + '">' + a + "</button>").join("") + "</div>" +
      '<div class="dr-peu"><button type="button" class="dr-b dr-pri dr-gran-b" id="drEntra">Entra a la partida</button></div>', { fixa: true });
    document.querySelectorAll(".dr-avs button").forEach((b) => b.addEventListener("click", () => {
      av = b.dataset.av;
      document.querySelectorAll(".dr-avs button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    }));
    $("drEntra").addEventListener("click", () => { try { localStorage.setItem("dr-avatar", av); } catch (e) {} entra(codi, nom, av); });
  }
  function entra(codi, nom, av) {
    tanca();
    A = { codi, nom, av: av || "", est: null, jugant: false, fet: false, darrer: null };
    Directe.actiu = true;
    ssDesa("dr-sala", { codi, nom, av: A.av, joc: C.joc });
    document.body.classList.add("dr-alumne");
    if (!$("drBarra")) { const b = document.createElement("div"); b.id = "drBarra"; b.className = "dr-barra"; document.body.prepend(b); }
    barra();
    connecta(wsUrl(codi, "alumne", nom, A.av), estatAlumne);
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
    if (m.fase === "espera" && m.amf) {
      const cl = m.classificacio || [];
      finestra('<h2 style="text-align:center">' + esc(A.av ? A.av + " " : "") + "Ja hi ets, " + esc(A.nom) + '!</h2><p style="text-align:center"><b>' + esc(m.nom) + "</b>" + (m.tema ? " · " + esc(m.tema) : "") + '</p><p style="text-align:center" class="dr-suau">Envia aquest codi als altres. L\'han d\'escriure a «Uneix-te a una partida en directe», o obrir l\'enllaç que els enviïs:</p><div class="dr-codigran" style="text-align:center">' + codiBonic(m.codi) + "</div>" +
        botonsComparteix() + '<div class="dr-xips">' + cl.map((x) => '<span class="dr-xip' + (x.on ? "" : " off") + '">' + esc(x.av ? x.av + " " : "") + esc(x.nom) + "</span>").join("") + "</div>" +
        '<div class="dr-peu"><span class="dr-suau">' + cl.length + (cl.length === 1 ? " jugador" : " jugadors") + (cl.length > 1 ? "" : " · quan entri algú més, podreu començar") + '</span><button type="button" class="dr-b" id="drSurtA">Surt</button><button type="button" class="dr-b dr-pri dr-gran-b" id="drComA"' + (cl.length > 1 ? "" : " disabled") + ">▶ Comença</button></div>", { fixa: true });
      lligaComparteix(m.codi, m.nom);
      $("drComA").addEventListener("click", () => envia({ t: "comenca" }));
      $("drSurtA").addEventListener("click", () => { if (confirm("Vols sortir? La partida es tancarà per a tothom.")) { envia({ t: "acaba" }); setTimeout(surt, 300); } });
    } else if (m.fase === "espera") {
      finestra('<div style="font-size:3rem;text-align:center;line-height:1.1">' + esc(A.av || "📡") + '</div><h2 style="text-align:center">Ja hi ets, ' + esc(A.nom) + '!</h2><p style="text-align:center"><b>' + esc(m.nom) + "</b>" + (m.tema ? " · " + esc(m.tema) : "") + '</p><p style="text-align:center">' + (m.classe ? "Esperant que el professor comenci la partida… (" : "Esperant que comenci la partida… (") + m.n + (m.n === 1 ? " jugador" : " jugadors") + ")</p>" + (m.lliure ? '<div class="dr-peu"><button type="button" class="dr-b" id="drSurtL">Surt</button></div>' : ""), { fixa: true });
      const bsl = $("drSurtL"); if (bsl) bsl.addEventListener("click", surt);
    } else if (m.fase === "joc") {
      if (!A.jugant) {
        A.jugant = true; tanca();
        try { C.juga(m.dades); } catch (e) { console.error(e); }
        window.scrollTo(0, 0);
      }
      if (m.torns && C.torns) { try { C.torns(m.torns, A.nom); } catch (e) { console.error(e); } }
    } else if (m.fase === "final") {
      final(m);
    }
    barra();
  }
  function barra() {
    const b = $("drBarra"); if (!b || !A) return;
    const m = A.est;
    let h = '<span>📡 <b>' + esc(C.nom) + "</b> · sala " + codiBonic(A.codi) + " · " + esc(A.av ? A.av + " " : "") + esc(A.nom) + "</span>";
    if (m && m.fase === "joc") {
      if (m.temps) { const resta = m.inici + m.temps * 1000 - (Date.now() - m.desfas); h += '<span class="dr-t' + (resta < 30000 ? " poc" : "") + '">⏱ ' + mmss(resta) + "</span>"; }
      else h += '<span class="dr-t">⏱ ' + mmss(Date.now() - m.desfas - m.inici) + "</span>";
      if (m.jo) h += "<span>" + m.jo.punts + " punts · " + ordinal(m.jo.posicio) + " de " + m.n + "</span>";
      if (A.fet) h += "<span>✔ Has acabat! Esperant els altres…</span>";
      if (m.amf) h += '<button type="button" class="dr-b" data-acaba-amf>⏹ Acaba la partida</button>';
      else if (m.lliure) h += '<button type="button" class="dr-b" data-surt-lliure>Surt</button>';
    } else if (m && m.fase === "espera") h += "<span>Esperant que comenci…</span>";
    else if (!m) h += "<span>Connectant…</span>";
    b.innerHTML = h;
  }
  document.addEventListener("click", (e) => { if (e.target.closest("[data-acaba-amf]") && confirm("Vols acabar la partida ara per a tothom?")) envia({ t: "acaba" }); if (e.target.closest("[data-surt-lliure]") && confirm("Vols sortir de la partida?")) surt(); });
  function final(m) {
    clearInterval(rellotge); barra();
    if (!m.inici) { finestra("<h2>La partida s'ha tancat</h2><p>S'ha tancat abans de començar.</p><div class=\"dr-peu\"><button type=\"button\" class=\"dr-b dr-pri\" id=\"drSurt\">D'acord</button></div>", { fixa: true }); $("drSurt").addEventListener("click", surt); return; }
    const jo = m.jo;
    const cl = m.classificacio || [];
    finestra("<h2>🏁 Fi de la partida</h2>" + (jo ? '<p class="dr-gran">' + (jo.posicio <= 3 ? ["🥇", "🥈", "🥉"][jo.posicio - 1] + " " : "") + ordinal(jo.posicio) + " de " + m.n + "</p><p>" + jo.punts + " punts" + (jo.total ? " · " + jo.encerts + " de " + jo.total : "") + "</p>" : "") +
      taula(cl.slice(0, 10), A.nom) + '<div class="dr-peu"><button type="button" class="dr-b dr-pri" id="drSurt">D\'acord</button></div>', { fixa: true });
    $("drSurt").addEventListener("click", surt);
  }
  function taula(cl, jo, profe) {
    if (!cl.length) return '<p class="dr-suau">Encara no hi ha ningú.</p>';
    const max = Math.max(1, ...cl.map((x) => x.punts));
    return '<table class="dr-taula"><tbody>' + cl.map((x, k) => '<tr class="' + (x.nom === jo ? "dr-jo" : "") + '"><td class="dr-pos">' + (k < 3 && x.punts > 0 ? ["🥇", "🥈", "🥉"][k] : k + 1) + "</td><td>" + (profe ? '<span class="dr-on' + (x.on ? "" : " off") + '"></span>' : "") + (x.av ? '<span class="dr-av">' + esc(x.av) + "</span>" : "") + esc(x.nom) + (x.fet ? ' <span class="dr-fet">✔ ' + mmss(x.ms) + "</span>" : "") + '</td><td class="dr-barres"><span style="width:' + Math.round(100 * x.punts / max) + '%"></span></td><td class="dr-p"><b>' + x.punts + "</b>" + (x.total ? ' <small>' + x.encerts + "/" + x.total + "</small>" : "") + "</td></tr>").join("") + "</tbody></table>";
  }

  // ---------------------------------------------------------------- professor
  const llegeixL = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  const desaL = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const dosD = (n) => String(n).padStart(2, "0");
  const dataHora = (ms) => { const d = new Date(ms); return dosD(d.getDate()) + "." + dosD(d.getMonth() + 1) + "." + d.getFullYear() + " " + dosD(d.getHours()) + ":" + dosD(d.getMinutes()); };
  const NOMS_JOCS = { preguntes: "Preguntes", directe: "En directe", literatura: "Autors i obres", paraula: "Endevina la paraula", sudoku: "Sudoku", lletres: "Set lletres", scrabble: "Paraules encreuades", municipis: "Quants municipis saps?",
    rosco: "El Rosco", connexions: "Connexions", temps: "Línia del temps", mapa: "Mapa literari", endevina: "Endevina l'autor", poema: "Reconstrueix el poema", sillabes: "Compta les síl·labes", errors: "Caçador d'errors", refranys: "Refranys i falsos amics", penjat: "El penjat", sopa: "Sopa de lletres", trivial: "Trivial", a1: "Primeres passes en català", verbs: "Els verbs", pinball: "Pinball", memory: "Memory de les Gavarres", escacs: "Escacs", tres: "Tres en ratlla", parxis: "Parxís" };
  if (window.Jocs) Jocs.nomsJocs = NOMS_JOCS;   // 15.12.2026: per a «El meu progrés» de l'alumne
  let CLASSES = [], pestanya = "directe";
  function panell() {
    let d = $("drProfePanell");
    if (!d) { d = document.createElement("div"); d.id = "drProfePanell"; d.className = "dr-panell"; document.body.appendChild(d); }
    document.body.classList.add("dr-profe");
    return d;
  }
  function tancaPanell() {
    if (retorna) { retorna(); retorna = null; }
    desconnecta(); clearInterval(rellotge); PR = null;
    const d = $("drProfePanell"); if (d) d.remove();
    document.body.classList.remove("dr-profe");
  }
  async function modeProfe(pest, avis) {
    if (!window.Jocs) return;
    if (retorna) { retorna(); retorna = null; }
    const d = panell();
    if (!Jocs.clauProfe()) {
      d.innerHTML = '<div class="dr-pcap"><h2>👩‍🏫 Mode professor · ' + esc(C.nom) + '</h2><button type="button" class="dr-b" id="drTornaJoc">← Torna al joc</button></div>' +
        '<div class="dr-pcarta"><p>Escriu la clau del professor (la mateixa a tots els jocs).</p><label class="dr-l">Clau <input id="drK" type="password" autocomplete="off"></label><p class="dr-avis">' + esc(avis || "") + '</p><button type="button" class="dr-b dr-pri" id="drOk">Entra</button></div>';
      const go = async () => {
        const k = $("drK").value.trim(); if (!k) return;
        Jocs.posaClauProfe(k);
        try { await Jocs.api("/api/profe", { profe: true }); modeProfe(pest); } catch (e) { Jocs.posaClauProfe(null); modeProfe(pest, e.message === "Failed to fetch" ? "No hi ha connexió amb el servidor." : "Clau incorrecta."); }
      };
      $("drOk").addEventListener("click", go); $("drK").addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
      $("drTornaJoc").addEventListener("click", tancaPanell); $("drK").focus();
      return;
    }
    pestanya = pest || pestanya || "directe";
    try { CLASSES = await Jocs.api("/api/classes", { profe: true }); }
    catch (e) { if (/Clau/.test(e.message)) { Jocs.posaClauProfe(null); return modeProfe(pest, "Clau incorrecta."); } CLASSES = []; }
    try { await sincronitza(false); } catch (e) {}
    const pests = [["directe", "🎮 Partida en directe"], ["resultats", "📊 Resultats"], ["classes", "👥 Classes"]];
    d.innerHTML = '<div class="dr-pcap"><h2>👩‍🏫 Mode professor · ' + esc(C.nom) + '</h2><span style="flex:1"></span><button type="button" class="dr-b" id="drSurtP">Surt del mode professor</button><button type="button" class="dr-b" id="drTornaJoc">← Torna al joc</button></div>' +
      '<div class="dr-pests" id="drPests">' + pests.map(([k, t]) => '<button type="button" class="dr-pest" data-p="' + k + '" aria-pressed="' + (k === pestanya) + '">' + t + "</button>").join("") + '</div><div id="drPCos"></div>';
    d.querySelectorAll(".dr-pest").forEach((b) => b.addEventListener("click", () => modeProfe(b.dataset.p)));
    $("drSurtP").addEventListener("click", () => { Jocs.posaClauProfe(null); tancaPanell(); });
    $("drTornaJoc").addEventListener("click", tancaPanell);
    ({ directe: pDirecte, resultats: pResultats, classes: pClasses })[pestanya]();
  }
  const optsClasse = (amb) => (amb ? '<option value="">Sense desar resultats</option>' : "") + CLASSES.map((c) => '<option value="' + c.codi + '">' + esc(c.nom) + " (" + c.codi + ")</option>").join("");

  // --- partida en directe
  function pDirecte() {
    const tDef = String(C.temps != null ? C.temps : 0);
    $("drPCos").innerHTML = '<div class="dr-pcarta"><h3>Com serà la partida</h3><div class="dr-opc" id="drOpc"></div><p>Tota la classe jugarà: <b id="drTema">' + esc(C.tema ? C.tema() : "") + "</b></p>" +
      '<div class="dr-fila"><label class="dr-l">Classe <select id="drCl">' + optsClasse(true) + "</select></label>" +
      (C.quantitat ? '<label class="dr-l">' + esc(C.quantitat.et) + ' <select id="drQ">' + C.quantitat.v.map((v) => '<option value="' + v + '">' + v + "</option>").join("") + "</select></label>" : "") +
      '<label class="dr-l">Temps <select id="drT">' + [[0, "Sense límit"], [60, "1 min"], [120, "2 min"], [180, "3 min"], [300, "5 min"], [420, "7 min"], [600, "10 min"], [900, "15 min"], [1200, "20 min"]].map(([v, t]) => '<option value="' + v + '">' + t + "</option>").join("") + "</select></label></div>" +
      '<p class="dr-suau">Els alumnes entren al joc i escriuen el codi que sortirà a la pantalla (o els envies l\'enllaç per WhatsApp). Si tries una classe, cada alumne tria el seu nom de la llista i el resultat es desa amb el seu nom: el trobaràs a «📊 Resultats» i a la Bitàcola, a «Notes dels jocs».' + (CLASSES.length ? "" : " Encara no tens cap classe: crea-la a «👥 Classes».") + '</p><p class="dr-avis" id="drAvis"></p>' +
      '<button type="button" class="dr-b dr-pri dr-gran-b" id="drCrea">Crea la partida</button></div>';
    if (!portaOpcions($("drOpc"), () => { const t = $("drTema"); if (t && C.tema) t.textContent = C.tema(); })) $("drOpc").remove();
    $("drCl").value = llegeixL("dr-classe", ""); if ($("drCl").value === undefined) $("drCl").value = "";
    $("drT").value = llegeixL("dr-temps-" + C.joc, tDef); if (!$("drT").value) $("drT").value = tDef;
    if (C.quantitat) { $("drQ").value = llegeixL("dr-q-" + C.joc, String(C.quantitat.def)); if (!$("drQ").value) $("drQ").value = String(C.quantitat.def); }
    $("drCrea").addEventListener("click", async () => {
      $("drCrea").disabled = true; $("drAvis").textContent = "Preparant la partida…";
      desaL("dr-classe", $("drCl").value); desaL("dr-temps-" + C.joc, $("drT").value);
      if (C.quantitat) desaL("dr-q-" + C.joc, $("drQ").value);
      try {
        const dades = await C.prepara(C.quantitat ? Number($("drQ").value) : undefined);
        const r = await Jocs.api("/api/cursa", { profe: true, body: { joc: C.joc, nom: C.nom, tema: C.tema ? C.tema() : "", classe: $("drCl").value, temps: Number($("drT").value), dades } });
        obreProfe(r.codi);
      } catch (e) { $("drCrea").disabled = false; $("drAvis").textContent = e.message === "Failed to fetch" ? "No hi ha connexió amb el servidor." : e.message; }
    });
  }

  // --- resultats
  let RES = [];
  function pResultats() {
    if (!CLASSES.length) { $("drPCos").innerHTML = '<div class="dr-pcarta"><p>Primer crea una classe a «👥 Classes».</p></div>'; return; }
    $("drPCos").innerHTML = '<div class="dr-pcarta"><div class="dr-fila"><label class="dr-l">Classe <select id="rC">' + optsClasse(false) + '</select></label><label class="dr-l">Des del <input type="date" id="rDes"></label><label class="dr-l"><input type="checkbox" id="rAquest"' + (llegeixL("dr-r-aquest", "1") === "1" ? " checked" : "") + "> Només " + esc(C.nom) + '</label><button type="button" class="dr-b" id="rCsv">⬇ Descarrega (CSV)</button></div><div id="rCos"><p class="dr-suau">Carregant…</p></div></div>';
    $("rC").value = llegeixL("dr-rclasse", CLASSES[0].codi); if (!$("rC").value) $("rC").value = CLASSES[0].codi;
    $("rC").addEventListener("change", () => { desaL("dr-rclasse", $("rC").value); RES_AL = null; mostraResultats(); });
    $("rDes").addEventListener("change", mostraResultats);
    $("rAquest").addEventListener("change", () => { desaL("dr-r-aquest", $("rAquest").checked ? "1" : "0"); mostraResultats(); });
    mostraResultats();
  }
  const esDAquest = (r) => r.joc === C.joc || (r.joc === "directe" && String(r.tema || "").startsWith(C.nom));
  // 14.12.2026: resum visual (colors de les notes de la Bitàcola: <47 vermell, 47-66 groc, 67-86 verd, ≥87 blau)
  const colorPct = (p) => (p == null ? "#c9c7c0" : p < 47 ? "#d0473a" : p < 67 ? "#e0a800" : p < 87 ? "#2f8f5b" : "#2b6cb0");
  function sparkline(v) {
    if (v.length < 2) return "";
    const W = 96, H = 26, x = (i) => 3 + (i * (W - 6)) / (v.length - 1), y = (p) => H - 3 - (p * (H - 6)) / 100;
    const pts = v.map((p, i) => x(i).toFixed(1) + "," + y(p).toFixed(1)).join(" "), u = v[v.length - 1];
    return '<svg class="dr-spark" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Evolució: ' + v.join(" %, ") + ' %"><title>Evolució de les darreres partides: ' + v.join(" % · ") + ' %</title><line x1="0" x2="' + W + '" y1="' + y(50).toFixed(1) + '" y2="' + y(50).toFixed(1) + '" stroke="#e3e1db" stroke-dasharray="2 3"/><polyline points="' + pts + '" fill="none" stroke="#8a877f" stroke-width="1.5" stroke-linejoin="round"/><circle cx="' + x(v.length - 1).toFixed(1) + '" cy="' + y(u).toFixed(1) + '" r="3" fill="' + colorPct(u) + '"/></svg>';
  }
  function graficResultats(fitxa, ordre) {
    const n = fitxa.length, jugat = fitxa.filter((f) => f.rs.length), amb = fitxa.filter((f) => f.m != null);
    const partides = fitxa.reduce((s, f) => s + f.rs.length, 0);
    const mitjClasse = amb.length ? Math.round(amb.reduce((s, f) => s + f.m, 0) / amb.length) : null;
    const maxP = Math.max(1, ...fitxa.map((f) => f.rs.length));
    const ord = fitxa.slice();
    if (ordre === "mitjana") ord.sort((a, b) => (b.m == null ? -1 : b.m) - (a.m == null ? -1 : a.m));
    else if (ordre === "partides") ord.sort((a, b) => b.rs.length - a.rs.length);
    const pctJ = n ? Math.round((100 * jugat.length) / n) : 0;
    const kpi = '<div class="dr-kpis"><div class="dr-kpi"><span>Han jugat</span><b>' + jugat.length + ' <small>de ' + n + '</small></b><i class="dr-kbar"><i style="width:' + pctJ + '%"></i></i></div>' +
      '<div class="dr-kpi"><span>Partides</span><b>' + partides + "</b><small>" + (jugat.length ? "≈ " + (partides / jugat.length).toFixed(1).replace(".", ",") + " per alumne que juga" : "cap encara") + "</small></div>" +
      '<div class="dr-kpi"><span>Mitjana de la classe</span><b style="color:' + colorPct(mitjClasse) + '">' + (mitjClasse == null ? "—" : mitjClasse + " %") + "</b><small>dels qui han jugat</small></div>" +
      '<div class="dr-kpi"><span>Sense jugar</span><b class="' + (n - jugat.length ? "dr-mal" : "") + '">' + (n - jugat.length) + "</b><small>" + (n - jugat.length ? "alumnes" : "tothom ha jugat ✔") + "</small></div></div>";
    const files = ord.map((f) => {
      const np = f.rs.length;
      const barra = np ? (f.m == null ? '<span class="dr-suau">sense encerts comptats</span>' : '<span class="dr-gbar"><i style="width:' + Math.max(f.m, 2) + "%;background:" + colorPct(f.m) + '"></i></span><b class="dr-gpct" style="color:' + colorPct(f.m) + '">' + f.m + " %</b>") : '<span class="dr-suau">no ha jugat</span>';
      return '<div class="dr-gfila' + (np ? " dr-gclic" : " dr-gzero") + '"' + (np ? ' data-al="' + esc(f.a) + '" title="Què aprèn ' + esc(f.a) + '"' : "") + '><span class="dr-gnom">' + esc(f.a) + (np ? ' <span class="dr-gveu">🔎</span>' : "") + '</span><span class="dr-gpart" title="' + np + ' partides"><i style="width:' + Math.round((100 * np) / maxP) + '%"></i><em class="' + (np ? "" : "dr-mal") + '">' + np + '<span class="dr-gpu"> ' + (np === 1 ? "partida" : "partides") + "</span></em></span>" + '<span class="dr-gmitj">' + barra + '</span><span class="dr-gevol">' + sparkline(f.evol) + '</span><span class="dr-gdata dr-suau">' + (np ? dataHora(f.rs[0].quan) : "") + "</span></div>";
    }).join("");
    return kpi + '<div class="dr-fila dr-gopc"><label class="dr-l">Ordena per <select id="rOrdre"><option value="alfa">llista de la classe</option><option value="mitjana">mitjana d\'encerts</option><option value="partides">partides jugades</option></select></label>' +
      '<span class="dr-llegenda"><i style="background:#d0473a"></i>&lt; 47 %<i style="background:#e0a800"></i>47-66 %<i style="background:#2f8f5b"></i>67-86 %<i style="background:#2b6cb0"></i>≥ 87 %</span></div>' +
      '<div class="dr-graf"><div class="dr-gfila dr-gcap"><span>Alumne</span><span>Partides</span><span>Mitjana d\'encerts</span><span>Evolució</span><span>Darrera vegada</span></div>' + files + "</div>";
  }
  // 15.12.2026: «Què aprèn»: per a cada joc i tema, com li va al principi i ara (primera meitat de les partides i darrera)
  let RES_AL = null;
  const etTema = (r) => { const j = NOMS_JOCS[r.joc] || r.joc, t = String(r.tema || "").trim(); return t && t !== j ? j + " · " + t : j; };
  const pctDe = (l) => { const t = l.reduce((s, r) => s + r.total, 0); return t ? Math.round((100 * l.reduce((s, r) => s + r.encerts, 0)) / t) : null; };
  function temesDe(rs) {
    const g = {};
    rs.slice().sort((a, b) => a.quan - b.quan).forEach((r) => { const k = etTema(r); (g[k] = g[k] || []).push(r); });
    return Object.entries(g).map(([k, l]) => {
      const amb = l.filter((r) => r.total > 0);
      const o = { k, n: l.length, amb: amb.length, pct: pctDe(amb), ini: null, ara: null, darrer: l[l.length - 1].quan, estat: "sense" };
      if (!amb.length) return o;
      if (amb.length >= 2) { const m = Math.floor(amb.length / 2); o.ini = pctDe(amb.slice(0, m)); o.ara = pctDe(amb.slice(amb.length - m)); }
      const ara = o.ara != null ? o.ara : o.pct, d = o.ini != null ? o.ara - o.ini : 0;
      o.estat = ara >= 80 ? "domina" : d >= 10 ? "millora" : d <= -10 ? "baixa" : ara < 50 ? "treballar" : "practica";
      return o;
    });
  }
  const ESTATS = { domina: ["✅", "Domina", "#2b6cb0"], millora: ["📈", "Millora", "#2f8f5b"], practica: ["➖", "Hi practica, sense canvis clars", "#8a877f"], baixa: ["📉", "Ha baixat", "#e0a800"], treballar: ["⚠️", "A treballar", "#d0473a"], sense: ["🎲", "Jocs sense encerts comptats", "#8a877f"] };
  function resumAprenentatge(ts) {
    const nom = (e) => ts.filter((t) => t.estat === e).map((t) => t.k);
    const parts = [];
    const dm = ts.filter((t) => t.estat === "domina");
    if (dm.length) parts.push("Domina " + dm.map((t) => t.k + (t.ini != null && t.ara - t.ini >= 10 ? " (ha passat del " + t.ini + " % al " + t.ara + " %)" : "")).join(", ") + ".");
    const mi = ts.filter((t) => t.estat === "millora");
    if (mi.length) parts.push("Millora en " + mi.map((t) => t.k + " (del " + t.ini + " % al " + t.ara + " %)").join(", ") + ".");
    if (nom("baixa").length) parts.push("Ha baixat a " + nom("baixa").join(", ") + ".");
    if (nom("treballar").length) parts.push("Ha de treballar " + nom("treballar").join(", ") + ".");
    return parts.join(" ") || "Encara hi ha poques partides per veure què aprèn.";
  }
  // 15.12.2026: gràfic gran de totes les partides de l'alumne (encerts de cada partida, en ordre de temps)
  function graficAlumne(rs) {
    const l = rs.filter((r) => r.total > 0).slice().sort((a, b) => a.quan - b.quan).slice(-40);
    if (!l.length) return "";
    const W = 640, H = 170, L = 50, R = 10, T = 10, B = 26, v = l.map((r) => Math.round((100 * r.encerts) / r.total));
    const x = (i) => L + (l.length === 1 ? (W - L - R) / 2 : (i * (W - L - R)) / (l.length - 1)), y = (p) => T + ((100 - p) * (H - T - B)) / 100;
    const linia = (p, t) => '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(p) + '" y2="' + y(p) + '" stroke="#e3e1db"' + (p ? ' stroke-dasharray="3 4"' : "") + '/><text x="' + (L - 6) + '" y="' + (y(p) + 4) + '" text-anchor="end" font-size="11" fill="#8a877f">' + t + "</text>";
    return '<div class="dr-agraf"><svg viewBox="0 0 ' + W + " " + H + '" width="100%" role="img" aria-label="Encerts de cada partida">' +
      linia(0, "0") + linia(50, "50 %") + linia(100, "100 %") +
      (l.length > 1 ? '<polyline points="' + v.map((p, i) => x(i).toFixed(1) + "," + y(p).toFixed(1)).join(" ") + '" fill="none" stroke="#8a877f" stroke-width="2" stroke-linejoin="round"/>' : "") +
      v.map((p, i) => '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p).toFixed(1) + '" r="5" fill="' + colorPct(p) + '"><title>' + esc(dataHora(l[i].quan) + " · " + etTema(l[i]) + " · " + p + " %") + "</title></circle>").join("") +
      '<text x="' + L + '" y="' + (H - 6) + '" font-size="11" fill="#8a877f">' + dataHora(l[0].quan).slice(0, 10) + '</text><text x="' + (W - R) + '" y="' + (H - 6) + '" font-size="11" fill="#8a877f" text-anchor="end">' + dataHora(l[l.length - 1].quan).slice(0, 10) + "</text></svg>" +
      '<p class="dr-suau" style="margin:2px 0 0">Cada punt és una partida (encerts en %), de la més antiga a la més nova.</p></div>';
  }
  // Barra de 0 a 100 amb el punt d'«abans» (gris) i el d'«ara» (de color), unides per una fletxa
  function barraEvol(ini, ara) {
    const pt = (p, c, r) => '<i class="dr-bpt" style="left:' + p + "%;background:" + c + (r ? ";width:" + r + "px;height:" + r + "px" : "") + '"></i>';
    if (ini == null) return '<span class="dr-bev"><span class="dr-btr"><i class="dr-bfill" style="width:' + ara + "%;background:" + colorPct(ara) + '"></i></span></span>';
    const a = Math.min(ini, ara), b = Math.max(ini, ara), col = ara > ini ? "#2f8f5b" : ara < ini ? "#d0473a" : "#8a877f";
    return '<span class="dr-bev"><span class="dr-btr"><i class="dr-bseg" style="left:' + a + "%;width:" + (b - a) + "%;background:" + col + '"></i>' + pt(ini, "#c9c7c0", 12) + pt(ara, colorPct(ara), 16) + "</span></span>";
  }
  const pctEtiq = (t) => t.ini != null ? '<span class="dr-bnum"><span class="dr-suau">' + t.ini + ' %</span> → <b style="color:' + colorPct(t.ara) + '">' + t.ara + " %</b></span>" : '<span class="dr-bnum"><b style="color:' + colorPct(t.pct) + '">' + t.pct + ' %</b> <span class="dr-suau">(1 partida)</span></span>';
  function fitxaAlumne(a, rs) {
    const ts = temesDe(rs), ordre = ["treballar", "baixa", "millora", "practica", "domina", "sense"];
    ts.sort((x, y) => ordre.indexOf(x.estat) - ordre.indexOf(y.estat) || y.n - x.n);
    const ambN = ts.filter((t) => t.estat !== "sense"), senseN = ts.filter((t) => t.estat === "sense");
    const fila = (t) => { const e = ESTATS[t.estat]; return '<div class="dr-bfila"><span class="dr-btema"><b>' + esc(t.k) + '</b><span class="dr-xip" style="background:' + e[2] + '1f;color:' + e[2] + '">' + e[0] + " " + esc(e[1]) + '</span><span class="dr-suau"> ' + t.n + " " + (t.n === 1 ? "partida" : "partides") + "</span></span>" + barraEvol(t.ini, t.ara != null ? t.ara : t.pct) + pctEtiq(t) + "</div>"; };
    return '<div class="dr-rcap"><button type="button" class="dr-b" id="rTorna">← Tota la classe</button><h3>' + esc(a) + "</h3></div>" +
      graficAlumne(rs) +
      '<p class="dr-aresum">' + esc(resumAprenentatge(ts)) + ' <button type="button" class="dr-b dr-bpetit" id="rCopiaAl">📋 Copia</button></p>' +
      (ambN.length ? '<h3>Per temes</h3><p class="dr-suau" style="margin:0 0 6px">Punt gris: com li anava al principi. Punt de color: com li va ara. Verd si ha pujat, vermell si ha baixat.</p><div class="dr-bllista">' + ambN.map(fila).join("") + "</div>" : "") +
      (senseN.length ? '<p class="dr-suau">També hi ha jugat (sense encerts comptats): ' + senseN.map((t) => esc(t.k) + " (" + t.n + ")").join(", ") + ".</p>" : "");
  }
  function fitxaClasse(per) {
    const g = {};
    Object.entries(per).forEach(([a, rs]) => temesDe(rs).forEach((t) => { if (t.estat === "sense") return; const x = g[t.k] = g[t.k] || { al: 0, ini: [], ara: [], tr: [] }; x.al++; if (t.ini != null) x.ini.push(t.ini); x.ara.push(t.ara != null ? t.ara : t.pct); if (t.estat === "treballar" || t.estat === "baixa") x.tr.push(a); }));
    const mitj = (v) => (v.length ? Math.round(v.reduce((s, y) => s + y, 0) / v.length) : null);
    const l = Object.entries(g).map(([k, x]) => ({ k, al: x.al, ini: mitj(x.ini), ara: mitj(x.ara), tr: x.tr })).sort((a, b) => a.ara - b.ara);
    if (!l.length) return "";
    return '<h3>Temes de la classe (del més fluix al més fort)</h3><div class="dr-bllista">' + l.map((t) => '<div class="dr-bfila"><span class="dr-btema"><b>' + esc(t.k) + '</b><span class="dr-suau"> ' + t.al + " alumne" + (t.al === 1 ? "" : "s") + "</span>" + (t.tr.length ? '<span class="dr-suau dr-btr2">⚠️ ' + esc(t.tr.join(", ")) + "</span>" : "") + "</span>" + barraEvol(t.ini, t.ara) + pctEtiq({ ini: t.ini, ara: t.ara, pct: t.ara }) + "</div>").join("") + "</div>" +
      '<p class="dr-suau">Mitjana dels alumnes que hi han jugat. Toca el nom d\'un alumne (🔎) per veure la seva evolució.</p>';
  }
  async function mostraResultats() {
    const cl = $("rC").value, des = $("rDes").value ? new Date($("rDes").value + "T00:00").getTime() : 0;
    try {
      const tots = await Jocs.api("/api/resultats?classe=" + cl + "&des=" + des, { profe: true });
      RES = $("rAquest").checked ? tots.filter(esDAquest) : tots;
      const c = CLASSES.find((x) => x.codi === cl);
      const per = {};
      for (const a of c.alumnes) per[a] = [];
      for (const r of RES) (per[r.alumne] = per[r.alumne] || []).push(r);
      const nom = (r) => NOMS_JOCS[r.joc] || r.joc;
      const vista = llegeixL("dr-r-vista", "grafic"), ordre = llegeixL("dr-r-ordre", "alfa");
      const fitxa = Object.entries(per).map(([a, rs]) => {
        const amb = rs.filter((r) => r.total > 0);
        const m = amb.length ? Math.round(100 * amb.reduce((s, r) => s + r.encerts / r.total, 0) / amb.length) : null;
        return { a, rs, m, evol: amb.slice(0, 12).reverse().map((r) => Math.round(100 * r.encerts / r.total)) };
      });
      if (RES_AL && per[RES_AL]) {
        $("rCos").innerHTML = fitxaAlumne(RES_AL, per[RES_AL]);
        $("rTorna").addEventListener("click", () => { RES_AL = null; mostraResultats(); });
        $("rCopiaAl").addEventListener("click", () => { const t = "Què aprèn " + RES_AL + ": " + resumAprenentatge(temesDe(per[RES_AL])); navigator.clipboard.writeText(t).then(() => { $("rCopiaAl").textContent = "✔ Copiat"; }).catch(() => {}); });
        return;
      }
      RES_AL = null;
      const taula = '<div class="dr-tcont"><table class="dr-t2"><tr><th>Alumne</th><th>Partides</th><th>Mitjana d\'encerts</th><th>Darrera vegada</th></tr>' +
        fitxa.map((f) => "<tr><td>" + esc(f.a) + "</td><td>" + (f.rs.length || '<span class="dr-mal">0</span>') + "</td><td>" + (f.m == null ? "—" : f.m + " %") + "</td><td>" + (f.rs.length ? dataHora(f.rs[0].quan) : "—") + "</td></tr>").join("") + "</table></div>";
      $("rCos").innerHTML = '<div class="dr-rcap"><h3>Resum per alumne</h3><span class="dr-seg" id="rVista"><button type="button" data-v="grafic" aria-pressed="' + (vista !== "taula") + '">📊 Gràfic</button><button type="button" data-v="taula" aria-pressed="' + (vista === "taula") + '">📋 Taula</button></span></div>' +
        (vista === "taula" ? taula : graficResultats(fitxa, ordre)) + fitxaClasse(per) +
        '<h3>Totes les partides</h3><div class="dr-tcont"><table class="dr-t2"><tr><th>Quan</th><th>Alumne</th><th>Joc</th><th>Tema</th><th>Encerts</th><th>Punts</th></tr>' +
        (RES.length ? RES.map((r) => "<tr><td>" + dataHora(r.quan) + "</td><td>" + esc(r.alumne) + "</td><td>" + esc(nom(r)) + "</td><td>" + esc(r.tema || "") + (r.detall ? '<br><span class="dr-suau">' + esc(r.detall) + "</span>" : "") + "</td><td>" + (r.total ? r.encerts + "/" + r.total : "") + "</td><td>" + (r.punts || "") + "</td></tr>").join("") : '<tr><td colspan="6" class="dr-suau">Encara no hi ha cap partida.</td></tr>') + "</table></div>";
      $("rCos").querySelectorAll("[data-al]").forEach((el) => el.addEventListener("click", () => { RES_AL = el.dataset.al; mostraResultats(); $("rCos").scrollIntoView({ block: "start" }); }));
      $("rVista").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { desaL("dr-r-vista", b.dataset.v); mostraResultats(); }));
      if ($("rOrdre")) { $("rOrdre").value = ordre; $("rOrdre").addEventListener("change", () => { desaL("dr-r-ordre", $("rOrdre").value); mostraResultats(); }); }
      $("rCsv").onclick = () => {
        const files = [["Data", "Alumne", "Joc", "Tema", "Encerts", "Total", "Punts", "Detall"]].concat(RES.map((r) => [dataHora(r.quan), r.alumne, nom(r), r.tema, r.encerts, r.total, r.punts, r.detall]));
        const csv = "﻿" + files.map((f) => f.map((x) => '"' + String(x == null ? "" : x).replace(/"/g, '""') + '"').join(";")).join("\r\n");
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
        a.download = "resultats-" + (c ? c.nom : cl).replace(/[^\wàèéíòóúïüç·-]+/gi, "_") + ".csv"; a.click();
      };
    } catch (e) { $("rCos").innerHTML = '<p class="dr-avis">' + esc(e.message) + "</p>"; }
  }

  // --- classes (com a les Preguntes, també des dels grups de la Bitàcola)
  let BITACOLA = null;
  // 13.12.2026: els fulls de notes de cada trimestre són en fitxers a part (marcats amb { $f } al fitxer comú)
  function ajuntaTrimestres(d, parts) {
    const q = d && d.qualificacions; if (!parts || !q || !Array.isArray(q.grups)) return d;
    q.grups.forEach((g) => {
      if (!g || !Array.isArray(g.fulls)) return;
      const usats = {};
      g.fulls = g.fulls.flatMap((f) => {
        if (!f || !f.$f) return [f];
        const p = parts[f.$f] && parts[f.$f].dades, l = p && p.items && p.items["q:" + g.nom];
        const i = usats[f.$f] = (usats[f.$f] || 0) + 1;
        return l && l[i - 1] ? [l[i - 1]] : [];
      });
    });
    return d;
  }
  async function grupsBitacola() {
    if (BITACOLA) return BITACOLA;
    let d = null;
    const clau = llegeixL("tauler.clau", "");
    if (clau) {
      try {
        const r = await fetch("https://latdg-agenda.ignasicorney.workers.dev", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pin: clau, accio: "institut-llegeix" }) });
        const j = await r.json(); if (r.ok && j.ok) d = ajuntaTrimestres(j.dades, j.parts);
      } catch (e) {}
    }
    if (!d) { try { d = JSON.parse(llegeixL("tauler.dades", "null")); } catch (e) { d = null; } }
    const grups = d && d.qualificacions && Array.isArray(d.qualificacions.grups) ? d.qualificacions.grups : null;
    if (!grups) return null;
    BITACOLA = grups.map((g) => { const noms = []; (g.fulls || []).forEach((f) => (f.files || []).forEach((r) => { if (r && r.nom && !noms.includes(r.nom)) noms.push(r.nom); })); return { nom: String(g.nom || ""), alumnes: noms, correus: g.correus || {} }; }).filter((g) => g.nom && g.alumnes.length);
    return BITACOLA;
  }
  const senseMarques = (n) => String(n).replace(/\s+(DIS|PSI)\b/gi, "").replace(/\s{2,}/g, " ").trim();
  function nomJoc(n, format) {
    const net = senseMarques(n);
    if (format !== "curt") return net;
    const m = net.match(/^([^,]+),\s*(.+)$/);
    return m ? (m[2].trim() + " " + m[1].trim().split(/\s+/)[0]).trim() : net;
  }
  // 06.12.2026: els grups de la Bitàcola passen sols a classes dels jocs, amb els correus.
  // Classe nova per a cada grup que no en tingui; a les que ja hi són, s'hi posen els correus i s'hi afegeixen els alumnes nous (no se n'esborra cap).
  async function sincronitza(forca) {
    if (!forca && sessionStorage.getItem("dr-sinc")) return null;
    const gs = await grupsBitacola();
    if (!gs || !gs.length) return null;
    sessionStorage.setItem("dr-sinc", "1");
    let noves = 0, posats = 0;
    for (const g of gs) {
      const curts = g.alumnes.map((a) => nomJoc(a, "curt"));
      const nomDe = (a, i) => (curts.filter((x) => x === curts[i]).length > 1 ? nomJoc(a, "complet") : curts[i]);
      const c = CLASSES.find((x) => x.nom === g.nom);
      if (!c) {
        const alumnes = g.alumnes.map(nomDe), correus = {};
        g.alumnes.forEach((a, i) => { if (g.correus[a]) correus[alumnes[i]] = String(g.correus[a]).toLowerCase(); });
        try { await Jocs.api("/api/classe", { profe: true, body: { nom: g.nom, alumnes, correus } }); noves++; posats += Object.keys(correus).length; } catch (e) {}
        continue;
      }
      const alumnes = c.alumnes.slice(), correus = Object.assign({}, c.correus || {});
      let canvi = false;
      g.alumnes.forEach((a, i) => {
        let nom = alumnes.find((x) => x === nomJoc(a, "curt") || x === nomJoc(a, "complet") || x === senseMarques(a));
        if (!nom) { nom = nomDe(a, i); alumnes.push(nom); canvi = true; }
        const co = String(g.correus[a] || "").toLowerCase();
        if (co && correus[nom] !== co) { correus[nom] = co; canvi = true; posats++; }
      });
      if (canvi) { try { await Jocs.api("/api/classe/" + c.codi, { profe: true, method: "PUT", body: { nom: c.nom, alumnes, correus } }); } catch (e) {} }
    }
    try { CLASSES = await Jocs.api("/api/classes", { profe: true }); } catch (e) {}
    return { noves, posats };
  }
  // «Anna Puig ; anna.puig@ieslabisbal.cat» → { nom, correu }
  function llegeixLinia(l) {
    const m = String(l).match(/[^\s;,<>]+@[^\s;,<>]+\.[a-z]{2,}/i);
    const correu = m ? m[0].toLowerCase() : "";
    const nom = senseMarques(String(l).replace(m ? m[0] : "", "").replace(/[;,<>\t]+/g, " ").replace(/\s{2,}/g, " ").trim());
    return { nom, correu };
  }
  // Enviament dels codis: es fa amb l'Apps Script del correu d'ieslabisbal.cat que ja fa servir la Bitàcola.
  async function pintaCfgCorreu() {
    const el = $("drCfgCorreu"); if (!el) return;
    let st = null; try { st = await Jocs.api("/api/config-correu", { profe: true }); } catch (e) {}
    let comptes = [];
    try { const d = JSON.parse(llegeixL("tauler.dades", "null")); comptes = ((d && d.correu && d.correu.comptes) || []).filter((c) => c && c.url); } catch (e) {}
    const clau = llegeixL("tauler.clau", "");
    const ins = comptes.find((c) => /ieslabisbal/i.test((c.nom || "") + " " + (c.url || ""))) || null;
    let h = "<h3>✉️ Enviament dels codis als alumnes</h3>" + (st && st.connectat ? '<p>✔ Connectat: els codis surten de <b>' + esc(st.nom || "el compte de l'institut") + "</b>.</p>" : '<p class="dr-mal">Encara no està connectat: sense això els alumnes no poden rebre el codi.</p>');
    if (comptes.length && clau) {
      h += '<div class="dr-fila"><label class="dr-l">Compte <select id="cfgC">' + comptes.map((c, i) => '<option value="' + i + '"' + (c === ins ? " selected" : "") + ">" + esc(c.nom || c.url) + "</option>").join("") + '</select></label><button type="button" class="dr-b' + (st && st.connectat ? "" : " dr-pri") + '" id="cfgOk">' + (st && st.connectat ? "Torna a connectar" : "🔗 Connecta") + '</button><span class="dr-suau" id="cfgAv"></span></div>' +
        '<p class="dr-suau">Es fa servir el mateix Apps Script de correu que ja tens a la Bitàcola (el de l\'ieslabisbal.cat), i la seva clau queda desada al servidor dels jocs.</p>';
    } else h += '<p class="dr-suau">Per connectar-lo, obre abans la Bitàcola en aquest mateix navegador (amb el compte de correu de l\'ieslabisbal.cat configurat al bloc Correu) i torna aquí.</p>';
    el.innerHTML = h;
    const b = $("cfgOk"); if (b) b.addEventListener("click", async () => {
      const c = comptes[Number($("cfgC").value)];
      try { await Jocs.api("/api/config-correu", { profe: true, body: { url: c.url, pin: clau, nom: c.nom || "" } }); pintaCfgCorreu(); }
      catch (e) { $("cfgAv").textContent = e.message; }
    });
  }
  function pClasses() {
    const nc = (c) => Object.keys(c.correus || {}).length;
    $("drPCos").innerHTML = '<div class="dr-pcarta" id="drCfgCorreu"><p class="dr-suau">Comprovant l\'enviament dels codis…</p></div>' +
      '<div class="dr-pcarta"><h3>Les teves classes</h3>' + (CLASSES.length ? '<div class="dr-tcont"><table class="dr-t2"><tr><th>Classe</th><th>Alumnes</th><th>Amb correu</th><th>Codi antic</th><th></th></tr>' + CLASSES.map((c) => "<tr><td>" + esc(c.nom) + "</td><td>" + c.alumnes.length + "</td><td>" + (nc(c) === c.alumnes.length && nc(c) ? "✔ " + nc(c) : '<span class="' + (nc(c) ? "" : "dr-mal") + '">' + nc(c) + " de " + c.alumnes.length + "</span>") + '</td><td class="dr-suau">' + c.codi + '</td><td><button type="button" class="dr-b" data-ed="' + c.codi + '">Edita</button></td></tr>').join("") + "</table></div>" : "<p>Encara no n'hi ha cap.</p>") +
      '<div class="dr-fila"><button type="button" class="dr-b" id="cSinc">🔄 Porta els grups de la Bitàcola</button><span id="cSincAv" class="dr-suau"></span></div>' +
      '<p class="dr-suau">Els grups de la Bitàcola passen sols a classes, amb els correus dels alumnes, cada vegada que obres el mode professor. Cada alumne s\'identifica una sola vegada amb el seu correu: rep un codi de 6 xifres al correu i ja queda identificat en aquell ordinador. Per això cal que cada alumne tingui el correu posat a la classe. Les classes són les mateixes a tots els jocs (i a les Preguntes). El «codi antic» només serveix per a les classes que encara no tenen correus.</p></div><div class="dr-pcarta" id="drEdicio"></div>';
    pintaCfgCorreu();
    $("cSinc").addEventListener("click", async () => {
      $("cSincAv").textContent = "Portant els grups…"; BITACOLA = null;
      const r = await sincronitza(true).catch(() => null);
      if (!r) { $("cSincAv").textContent = "No trobo els grups: obre abans la Bitàcola en aquest navegador."; return; }
      modeProfe("classes");
    });
    document.querySelectorAll("[data-ed]").forEach((b) => b.addEventListener("click", () => editaClasse(CLASSES.find((c) => c.codi === b.dataset.ed))));
    editaClasse(null);
  }
  function editaClasse(c) {
    $("drEdicio").innerHTML = "<h3>" + (c ? "Edita " + esc(c.nom) + " (codi " + c.codi + ")" : "Nova classe") + "</h3>" +
      '<div class="dr-fila"><label class="dr-l">📋 Grup de la Bitàcola <select id="cGrup"><option value="">Carregant…</option></select></label><label class="dr-l" id="cFormatL" hidden>Com surt el nom <select id="cFormat"><option value="curt">Nom i primer cognom</option><option value="complet">Nom complet</option></select></label></div><div id="cTria"></div>' +
      '<label class="dr-l">Nom <input type="text" id="cNom" value="' + esc(c ? c.nom : "") + '" placeholder="4t ESO A"></label><p class="dr-suau">Alumnes: un per línia, amb el nom tal com vols que surti i el seu correu de l\'institut separat amb punt i coma (Anna Puig ; anna.puig@ieslabisbal.cat). Si tries un grup de la Bitàcola a dalt, la llista s\'omple sola, amb els correus, amb els alumnes que hi marquis.</p><textarea id="cAl" rows="10" class="dr-text">' + esc(c ? c.alumnes.map((a) => a + (c.correus && c.correus[a] ? " ; " + c.correus[a] : "")).join("\n") : "") + "</textarea>" +
      '<div class="dr-peu" style="justify-content:flex-start"><button type="button" class="dr-b dr-pri" id="cDesa">Desa</button>' + (c ? '<button type="button" class="dr-b" id="cNoua">Nova classe</button><span style="flex:1"></span><button type="button" class="dr-b" id="cEsb">Esborra la classe</button>' : "") + '<span id="cAvis" class="dr-suau"></span></div>';
    let grup = null;
    // Alumnes afegits a mà que no són al grup de la Bitàcola: es conserven en tornar a omplir la llista
    const extres = () => (c && grup && grup.nom === c.nom) ? c.alumnes.filter((n) => !grup.alumnes.some((a) => n === nomJoc(a, "curt") || n === nomJoc(a, "complet") || n === senseMarques(a))) : [];
    const omple = () => { const fmt = $("cFormat").value; $("cAl").value = [...document.querySelectorAll("#cTria [data-i]")].filter((x) => x.checked).map((x) => { const a = grup.alumnes[Number(x.dataset.i)], co = (grup.correus || {})[a]; return nomJoc(a, fmt) + (co ? " ; " + co : ""); }).concat(extres().map((n) => n + (c.correus && c.correus[n] ? " ; " + c.correus[n] : ""))).join("\n"); };
    const pintaTria = (marcats) => {
      if (!grup) { $("cTria").innerHTML = ""; return; }
      const fmt = $("cFormat").value;
      $("cTria").innerHTML = '<div class="dr-tria-al"><div class="dr-fila"><b>' + esc(grup.nom) + "</b> · " + grup.alumnes.length + ' alumnes <button type="button" class="dr-b" data-tots="1">Tots</button><button type="button" class="dr-b" data-tots="0">Cap</button></div>' +
        '<div class="dr-tria-llista">' + grup.alumnes.map((a, i) => '<label><input type="checkbox" data-i="' + i + '"' + (!marcats || marcats.includes(nomJoc(a, fmt)) ? " checked" : "") + "> " + esc(nomJoc(a, fmt)) + "</label>").join("") + "</div></div>";
      omple();
    };
    $("cTria").addEventListener("change", (e) => { if (e.target.matches("[data-i]")) omple(); });
    $("cTria").addEventListener("click", (e) => { const b = e.target.closest("[data-tots]"); if (!b) return; document.querySelectorAll("#cTria [data-i]").forEach((x) => { x.checked = b.dataset.tots === "1"; }); omple(); });
    $("cFormat").addEventListener("change", () => {
      desaL("pq-cformat", $("cFormat").value);
      const idx = [...document.querySelectorAll("#cTria [data-i]")].filter((x) => x.checked).map((x) => Number(x.dataset.i));
      pintaTria(grup ? idx.map((i) => nomJoc(grup.alumnes[i], $("cFormat").value)) : null);
    });
    $("cGrup").addEventListener("change", () => {
      grup = (BITACOLA || []).find((g) => g.nom === $("cGrup").value) || null;
      if (!grup) { pintaTria(); return; }
      const teComa = grup.alumnes.some((a) => a.includes(","));
      $("cFormatL").hidden = !teComa;
      $("cFormat").value = teComa ? llegeixL("pq-cformat", "curt") : "complet";
      if (!$("cNom").value.trim() || (BITACOLA || []).some((g) => g.nom === $("cNom").value.trim())) $("cNom").value = grup.nom;
      const ja = $("cAl").value.split("\n").map((x) => llegeixLinia(x).nom).filter(Boolean);
      pintaTria(ja.length && grup.alumnes.some((a) => ja.includes(nomJoc(a, $("cFormat").value))) ? ja : null);
    });
    grupsBitacola().then((gs) => {
      if (!$("cGrup")) return;
      if (!gs || !gs.length) { $("cGrup").innerHTML = '<option value="">No hi ha grups (obre abans la Bitàcola en aquest navegador)</option>'; $("cGrup").disabled = true; return; }
      $("cGrup").innerHTML = '<option value="">— Tria un grup —</option>' + gs.map((g) => '<option value="' + esc(g.nom) + '">' + esc(g.nom) + " (" + g.alumnes.length + ")</option>").join("");
      if (c && gs.some((g) => g.nom === c.nom)) { $("cGrup").value = c.nom; $("cGrup").dispatchEvent(new Event("change")); }
    });
    $("cDesa").addEventListener("click", async () => {
      const linies = $("cAl").value.split("\n").map(llegeixLinia).filter((x) => x.nom);
      const cos = { nom: $("cNom").value.trim(), alumnes: linies.map((x) => x.nom), correus: {} };
      linies.forEach((x) => { if (x.correu) cos.correus[x.nom] = x.correu; });
      if (!cos.nom) { $("cAvis").textContent = "Falta el nom."; return; }
      try { await Jocs.api(c ? "/api/classe/" + c.codi : "/api/classe", { profe: true, method: c ? "PUT" : "POST", body: cos }); modeProfe("classes"); }
      catch (e) { $("cAvis").textContent = e.message; }
    });
    if (c) {
      $("cNoua").addEventListener("click", () => editaClasse(null));
      let segur = false;
      $("cEsb").addEventListener("click", async () => {
        if (!segur) { segur = true; $("cEsb").textContent = "Segur? També s'esborraran els seus resultats"; return; }
        try { await Jocs.api("/api/classe/" + c.codi, { profe: true, method: "DELETE" }); modeProfe("classes"); } catch (e) { $("cAvis").textContent = e.message; }
      });
    }
  }

  // --- sala en directe (dins del panell)
  function obreProfe(codi) {
    if (retorna) { retorna(); retorna = null; }
    PR = { codi, est: null };
    panell();
    const pe = $("drPests"); if (pe) pe.hidden = true;
    $("drPCos").innerHTML = '<p class="dr-suau">Connectant…</p>';
    connecta(wsUrl(codi, "profe"), (m) => { if (m.t === "estat") { m.desfas = Date.now() - m.ara; PR.est = m; pintaProfe(); } });
    clearInterval(rellotge); rellotge = setInterval(() => { if (PR && PR.est && PR.est.fase === "joc") pintaRellotge(); }, 1000);
  }
  function pintaRellotge() {
    const m = PR.est, el = $("drRel"); if (!el) return;
    if (m.temps) { const resta = m.inici + m.temps * 1000 - (Date.now() - m.desfas); el.textContent = mmss(resta); el.classList.toggle("poc", resta < 30000); }
    else el.textContent = mmss(Date.now() - m.desfas - m.inici);
  }
  function pintaProfe() {
    const m = PR.est, d = $("drPCos"); if (!d) return;
    const adreca = location.host + location.pathname.replace(/index\.html$/, "");
    let h = '<div class="dr-cap"><div><div class="dr-suau">📡 ' + esc(m.nom) + (m.tema ? " · " + esc(m.tema) : "") + "</div>";
    if (m.fase === "espera") {
      h += '<div class="dr-instr">Entreu a <b>' + esc(adreca) + '</b> i, a baix de tot, a «Uneix-te a una partida en directe», escriviu:</div></div><div class="dr-codigran">' + codiBonic(m.codi) + "</div></div>";
      const cl = m.classificacio || [];
      h += '<div class="dr-xips">' + (cl.length ? cl.map((x) => '<button type="button" class="dr-xip' + (x.on ? "" : " off") + '" data-nom="' + esc(x.nom) + '" title="Treu-lo de la sala">' + esc(x.av ? x.av + " " : "") + esc(x.nom) + "</button>").join("") : '<span class="dr-suau">Encara no ha entrat ningú.</span>') + "</div>";
      h += '<div class="dr-comp"><button type="button" class="dr-b" id="drWa">🟢 Envia per WhatsApp</button><button type="button" class="dr-b" id="drComp">📲 Comparteix</button><button type="button" class="dr-b" id="drCopia">🔗 Copia l\'enllaç</button><span class="dr-suau" id="drCopiat"></span></div>';
      h += '<div class="dr-peu"><span class="dr-suau">' + cl.length + (cl.length === 1 ? " jugador" : " jugadors") + '</span><button type="button" class="dr-b" id="drTancaP">Tanca la sala</button><button type="button" class="dr-b dr-pri dr-gran-b" id="drCom"' + (cl.length ? "" : " disabled") + ">▶ Comença</button></div>";
    } else {
      const cl = m.classificacio || [];
      const fets = cl.filter((x) => x.fet).length;
      h += '<div class="dr-instr">Sala <b>' + codiBonic(m.codi) + "</b> · " + (m.fase === "final" ? "partida acabada" : fets + " de " + cl.length + " han acabat") + "</div></div>" +
        (m.fase === "joc" ? '<div class="dr-codigran" id="drRel"></div>' : '<div class="dr-codigran">🏁</div>') + "</div>";
      if (m.fase === "final" && cl.length) h += '<div class="dr-podi">' + cl.slice(0, 3).map((x, k) => '<div class="dr-p' + k + '"><div>' + ["🥇", "🥈", "🥉"][k] + (x.av ? " " + esc(x.av) : "") + "</div><b>" + esc(x.nom) + "</b><span>" + x.punts + " punts</span></div>").join("") + "</div>";
      h += taula(cl, "", true);
      h += '<div class="dr-peu">' + (m.fase === "final" ? (m.classe ? '<span class="dr-suau">✔ Resultats desats a la classe.</span>' : "") + '<button type="button" class="dr-b dr-pri" id="drTancaP">Tanca</button>' : '<button type="button" class="dr-b" id="drAcaba">⏹ Acaba la partida</button>') + "</div>";
    }
    d.innerHTML = h;
    if (m.fase === "joc") pintaRellotge();
    d.querySelectorAll(".dr-xip").forEach((b) => b.addEventListener("click", () => { if (confirm("Vols treure «" + b.dataset.nom + "» de la sala?")) envia({ t: "expulsa", nom: b.dataset.nom }); }));
    const bc = $("drCom"); if (bc) bc.addEventListener("click", () => envia({ t: "comenca" }));
    const enllac = location.origin + location.pathname.replace(/index\.html$/, "") + "?sala=" + m.codi;
    const text = "Juguem a «" + m.nom + "»! Entra a " + enllac + " (codi " + codiBonic(m.codi) + ")";
    const bw = $("drWa"); if (bw) bw.addEventListener("click", () => window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener"));
    const bs = $("drComp"); if (bs) { if (!navigator.share) bs.remove(); else bs.addEventListener("click", () => navigator.share({ title: m.nom, text: "Juguem a «" + m.nom + "»! Codi " + codiBonic(m.codi), url: enllac }).catch(() => {})); }
    const bk = $("drCopia"); if (bk) bk.addEventListener("click", async () => { try { await navigator.clipboard.writeText(enllac); $("drCopiat").textContent = "✔ Copiat"; } catch (e) { $("drCopiat").textContent = enllac; } });
    const ba = $("drAcaba"); if (ba) ba.addEventListener("click", () => { if (confirm("Vols acabar la partida ara?")) envia({ t: "acaba" }); });
    const bt = $("drTancaP"); if (bt) bt.addEventListener("click", () => { if (m.fase === "espera" && !confirm("Vols tancar la sala?")) return; desconnecta(); clearInterval(rellotge); PR = null; modeProfe(m.fase === "final" && m.classe ? "resultats" : "directe"); });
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
      "header{position:relative}.dr-hprofe{font:inherit;font-size:.85rem;color:#b4462c;background:#fff;border:1px solid #e3e1db;border-radius:999px;padding:2px 10px;cursor:pointer;margin-left:auto;white-space:nowrap}header .tornar~.dr-hprofe{margin-left:6px}@media(max-width:600px){header .dr-hprofe,header .tornar~.dr-hprofe{margin-left:auto}}.dr-hprofe:hover{border-color:#b4462c}" +
      ".dr-opc [data-grup=temps]{display:none}.dr-opc{background:#f6f5f2;border-radius:12px;padding:8px 10px;margin:8px 0}.dr-opc .tria{margin:4px 0}.dr-opc .tria .et{min-width:0}.dr-caixa:has(.dr-opc){max-width:760px}" +
      ".dr-avs{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px;margin:8px 0}.dr-avs button{font-size:1.7rem;line-height:1;padding:8px 0;border-radius:12px;border:2px solid #e3e1db;background:#fff;cursor:pointer}.dr-avs button[aria-pressed=true]{border-color:#b4462c;background:#fbe9e4;transform:scale(1.06)}" +
      ".dr-av{margin-right:6px;font-size:1.2em}.dr-comp{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:4px 0 10px}" +
      ".dr-baix{margin:8px 0 10px}.dr-unir{background:#fff;border:1px solid #e3e1db;border-radius:14px;padding:8px 14px;display:flex;max-width:100%;box-sizing:border-box;gap:10px;flex-wrap:wrap;align-items:center}.dr-unir-f{display:flex;gap:8px;flex-wrap:wrap;align-items:center;flex:1}.dr-unir-f #drAmics{margin-left:20px}@media(max-width:600px){.dr-unir-f #drAmics{margin-left:0}}.dr-unir-f .dr-codi{font:inherit;font-size:1.2rem;letter-spacing:.15em;width:7.5em;padding:4px 10px;border:2px solid #e3e1db;border-radius:10px}.dr-unir-f .dr-b{padding:6px 14px}.dr-barra .dr-b{font-size:.85rem;padding:2px 10px}" +
      ".dr-pcap{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px}.dr-pcap h2{margin:0;font-size:1.35rem}" +
      ".dr-pests{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}.dr-pest{font:inherit;padding:8px 14px;border-radius:999px;border:1px solid #e3e1db;background:#fff;cursor:pointer}.dr-pest[aria-pressed=true]{background:#b4462c;border-color:#b4462c;color:#fff}" +
      ".dr-pcarta{background:#fff;border:1px solid #e3e1db;border-radius:14px;padding:14px 18px;margin-bottom:12px}.dr-pcarta h3{margin:0 0 8px;font-size:1.15rem}.dr-fila{display:flex;gap:10px;flex-wrap:wrap;align-items:center}" +
      ".dr-tcont{overflow-x:auto}.dr-t2{width:100%;border-collapse:collapse;font-size:.95rem}.dr-t2 th{text-align:left;background:#f3f1ec;padding:6px 8px}.dr-t2 td{padding:6px 8px;border-bottom:1px solid #eee;vertical-align:top}.dr-mal{color:#c33;font-weight:700}" +
      ".dr-rcap{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:14px 0 8px}.dr-rcap h3{margin:0}.dr-seg{display:inline-flex;border:1px solid #e3e1db;border-radius:999px;overflow:hidden}.dr-seg button{font:inherit;font-size:.9rem;padding:5px 12px;border:0;background:#fff;cursor:pointer}.dr-seg button[aria-pressed=true]{background:#b4462c;color:#fff}" +
      ".dr-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:6px 0 10px}.dr-kpi{background:#f6f5f2;border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;gap:2px}.dr-kpi span{color:#6b6b66;font-size:.88rem}.dr-kpi b{font-size:1.7rem;line-height:1.1;font-variant-numeric:tabular-nums}.dr-kpi b small{font-size:.95rem;color:#6b6b66;font-weight:400}.dr-kpi>small{color:#6b6b66;font-size:.8rem}.dr-kbar{display:block;height:6px;border-radius:3px;background:#e3e1db;margin-top:6px;overflow:hidden}.dr-kbar i{display:block;height:100%;background:#2f8f5b}" +
      ".dr-gopc{justify-content:space-between}.dr-gopc .dr-l{margin:4px 0}.dr-llegenda{font-size:.85rem;color:#6b6b66;display:flex;align-items:center;gap:4px;flex-wrap:wrap}.dr-llegenda i{display:inline-block;width:10px;height:10px;border-radius:3px;margin:0 2px 0 8px}" +
      ".dr-graf{margin:4px 0 12px}.dr-gfila{display:grid;grid-template-columns:minmax(130px,1.3fr) minmax(70px,.7fr) minmax(150px,2fr) 104px 140px;gap:12px;align-items:center;padding:7px 8px;border-bottom:1px solid #eee}.dr-gcap{background:#f3f1ec;font-weight:700;font-size:.9rem;border-radius:8px 8px 0 0}.dr-gzero .dr-gnom{color:#8a877f}" +
      ".dr-gpart{position:relative;height:20px;display:flex;align-items:center}.dr-gpart i{position:absolute;left:0;top:4px;bottom:4px;background:#efe7e2;border-radius:4px}.dr-gpart em{position:relative;font-style:normal;font-variant-numeric:tabular-nums;padding-left:6px}" +
      ".dr-gmitj{display:flex;align-items:center;gap:8px}.dr-gbar{flex:1;height:14px;background:#f0eee9;border-radius:7px;overflow:hidden}.dr-gbar i{display:block;height:100%;border-radius:7px}.dr-gpct{min-width:3.2em;text-align:right;font-variant-numeric:tabular-nums}.dr-gdata{font-size:.85rem;white-space:nowrap;font-variant-numeric:tabular-nums}.dr-spark{display:block}.dr-gpu{display:none}" +
      ".dr-agraf{background:#fbfaf7;border:1px solid #eeece6;border-radius:12px;padding:8px 10px;margin:4px 0 10px}.dr-bpetit{padding:2px 10px!important;font-size:.85rem!important;margin-left:6px}" +
      ".dr-bllista{margin:4px 0 10px}.dr-bfila{display:grid;grid-template-columns:minmax(160px,1.4fr) minmax(140px,2fr) 120px;gap:12px;align-items:center;padding:8px 4px;border-bottom:1px solid #eeece6}" +
      ".dr-btema{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}.dr-btr2{flex-basis:100%;font-size:.85rem}.dr-xip{font-size:.78rem;padding:1px 8px;border-radius:999px;white-space:nowrap}" +
      ".dr-bev{display:block}.dr-btr{position:relative;display:block;height:12px;background:#f0eee9;border-radius:6px}.dr-bfill{position:absolute;left:0;top:0;bottom:0;border-radius:6px}.dr-bseg{position:absolute;top:3px;height:6px;border-radius:3px}" +
      ".dr-bpt{position:absolute;top:50%;width:12px;height:12px;border-radius:50%;transform:translate(-50%,-50%);border:2px solid #fff;box-shadow:0 0 0 1px #0002}.dr-bnum{text-align:right;white-space:nowrap}" +
      "@media(max-width:760px){.dr-bfila{grid-template-columns:1fr auto}.dr-bev{grid-column:1/-1;grid-row:2}}" +
      ".dr-gclic{cursor:pointer}.dr-gclic:hover{background:#f6f5f2}.dr-gveu{font-size:.8em;opacity:.55}.dr-aresum{background:#f6f5f2;border-radius:12px;padding:10px 14px;line-height:1.45;margin:4px 0 8px}" +
      ".dr-alleg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:.85rem;color:#6b6b66;margin:10px 0 4px}.dr-alst{margin:4px 0 12px}.dr-afila{display:grid;grid-template-columns:28px 1fr auto;gap:10px;align-items:center;padding:7px 4px;border-bottom:1px solid #eeece6}.dr-aest{font-size:1.1rem;text-align:center}.dr-adet{padding-left:18px;font-size:.92rem}.dr-adet li{margin:4px 0}" +
      "@media(max-width:760px){.dr-afila{grid-template-columns:24px 1fr}.dr-afila>span:last-child{grid-column:2}}" +
      "@media(max-width:760px){.dr-kpis{grid-template-columns:1fr 1fr}.dr-gcap{display:none}.dr-gfila{grid-template-columns:1fr auto;gap:4px 10px}.dr-gnom{font-weight:700}.dr-gmitj{grid-column:1/-1}.dr-gevol{grid-column:1}.dr-gdata{text-align:right}.dr-gpart{justify-content:flex-end}.dr-gpart i{display:none}.dr-gpu{display:inline!important}}" +
      ".dr-text{width:100%;font:inherit;padding:8px;border:2px solid #e3e1db;border-radius:10px;box-sizing:border-box}.dr-tria-al{background:#f6f5f2;border-radius:10px;padding:8px 10px;margin:8px 0}.dr-tria-llista{columns:3 180px;font-size:.92rem}.dr-tria-llista label{display:block}" +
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
