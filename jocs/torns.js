// =============================================================================
// Mode «per torns» comú per als jocs de preguntes que fan servir directe.js.
// Tothom veu la mateixa pregunta; respon només a qui li toca i els altres miren.
// Després de cada resposta es veu la solució uns segons i passa al següent.
//
// Cada joc hi posa:
//   const modalitat = Torns.fila();            // afegeix «🔄 Per torns / 🏁 Tots alhora» a les opcions
//   prepara: … if (modalitat() === "torns") return Torns.dades(items, segons);
//   juga: (d) => { if (d.tornsQuiz) return Torns.inicia(d, contenidor); … }
//   torns: Torns.torns
// items: [{ text, ops: [4 textos], bona: índex, et: "etiqueta (html opcional)", expl: "explicació (opcional)", gran: "emoji o text gros (opcional)" }]
//   o, per escriure la resposta: { escriu: true, text, acc: [respostes bones], sol: "la que es mostra", exacte: true si compten els accents }
//   amb veu: { …, veu: "text que es diu" } i la pàgina posa Torns.parla = (text) => …
// Jugades: «r0»…«r3» (l'opció triada), «ok»/«ko» (resposta escrita, la comprova qui respon) o «rt» (s'ha acabat el temps).
// =============================================================================
(function () {
  "use strict";
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let S = null, modalitat = "torns";
  const TXT = {
    ca: { preg: "Pregunta", de: "de", espera: "Esperant que comenci…", acabada: "🏁 Partida acabada", be: " l'ha encertada! ✔", temps: ": s'ha acabat el temps ⏰", mal: " ha fallat ✘", era: " Era: ", toca: "🎯 Et toca a tu! Tria la resposta.", tocaE: "🎯 Et toca a tu! Escriu la resposta.", respon: "👀 Respon ", pensa: ". Pensa què hi diries tu!", passa: "⏭ Passa-li el torn", escriuQui: "✍️ Escriu la resposta qui li toca", ph: "Escriu la resposta…", bt: "Respon" },
    es: { preg: "Pregunta", de: "de", espera: "Esperando a que empiece…", acabada: "🏁 Partida terminada", be: " ¡ha acertado! ✔", temps: ": se ha acabado el tiempo ⏰", mal: " ha fallado ✘", era: " Era: ", toca: "🎯 ¡Te toca! Elige la respuesta.", tocaE: "🎯 ¡Te toca! Escribe la respuesta.", respon: "👀 Responde ", pensa: ". ¡Piensa qué dirías tú!", passa: "⏭ Pásale el turno", escriuQui: "✍️ Escribe la respuesta a quien le toca", ph: "Escribe la respuesta…", bt: "Responder" }
  };
  const T = () => TXT[(S && S.ll) || "ca"] || TXT.ca;
  const net = (x, exacte) => {
    let t = String(x || "").toLowerCase().replace(/l·l/g, "ll").replace(/l\.l/g, "ll").replace(/[’']/g, "'").trim();
    if (!exacte) t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return t.replace(/[.,;:!?¿¡«»"()]/g, " ").replace(/\s+/g, " ").trim();
  };

  function estil() {
    if (document.getElementById("tornsEstil")) return;
    const s = document.createElement("style"); s.id = "tornsEstil";
    s.textContent = ".tq-tria{margin:0!important}.tria .fila.nomesDir,.tria .nomesDir{display:none!important}.dr-opc .tria .fila.nomesDir,.dr-opc .nomesDir{display:flex!important}" +
      ".tq-marc{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 12px}.tq-marc span{padding:4px 12px;border-radius:999px;background:#f1efea;font-size:.92rem}.tq-marc span.toca{background:var(--accent,#b4462c);color:#fff;font-weight:700}.tq-marc span.off{opacity:.5}" +
      ".tq-temps{height:8px;background:#eee;border-radius:4px;overflow:hidden;margin:6px 0 10px}.tq-temps i{display:block;height:100%;background:var(--accent,#b4462c);transition:width .25s linear}" +
      ".tq-et{font-size:.8rem;color:var(--suau,#6b6b66);text-transform:uppercase;letter-spacing:.03em}.tq-toca{font-weight:700;color:var(--ok,#2f8f5b)}.tq-expl{margin-top:10px;padding:10px 12px;border-radius:10px;background:#f3f1ec;font-size:.95rem}";
    document.head.appendChild(s);
  }

  const Torns = {
    // Afegeix la tria de modalitat (només surt a la finestra de la partida en directe) i en retorna el valor.
    fila(dins, etiqueta, ll) {
      estil();
      let cont = dins || document.querySelector(".tria");
      // si el joc no té opcions (.tria), se'n crea una de buida perquè la finestra de la partida en directe hi trobi la modalitat
      if (!cont) { cont = document.createElement("div"); cont.className = "tria tq-tria"; const h = document.getElementById("jocs-jo") || document.querySelector("header"); if (h) h.after(cont); else document.body.prepend(cont); }
      if (cont && !document.querySelector('[data-grup="tq-mdir"]')) {
        const f = document.createElement("div");
        f.className = "fila nomesDir"; f.setAttribute("data-grup", "tq-mdir");
        f.innerHTML = ll === "es" ? '<span class="et">Modalidad</span><button type="button" class="pastilla" data-v="torns">🔄 Por turnos: ' + esc(etiqueta || "una pregunta cada uno") + '</button><button type="button" class="pastilla" data-v="cursa">🏁 Todos a la vez: cada uno las suyas</button>' : '<span class="et">Modalitat</span><button type="button" class="pastilla" data-v="torns">🔄 Per torns: ' + esc(etiqueta || "una pregunta cadascú") + '</button><button type="button" class="pastilla" data-v="cursa">🏁 Tots alhora: cadascú les seves</button>';
        cont.prepend(f);
        const bs = f.querySelectorAll(".pastilla");
        const marca = () => bs.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === modalitat)));
        bs.forEach((b) => b.addEventListener("click", () => { modalitat = b.dataset.v; marca(); }));
        marca();
      }
      return () => modalitat;
    },
    dades(items, segons, ll) {
      return { ll: ll || "ca", tornsQuiz: true, torns: true, jugadaLliure: true, saltaMs: Math.max(20000, ((segons || 30) + 15) * 1000), segons: segons || 30, items };
    },
    inicia(d, cont) {
      estil();
      // les opcions i els botons del joc sobren (i podrien començar una partida local a sobre)
      document.querySelectorAll(".tria, .marc").forEach((e) => { if (!e.closest(".dr-opc, .dr-panell")) e.style.display = "none"; });
      S = { ll: d.ll || "ca", items: d.items || [], segons: d.segons || 30, cont, t: null, jo: "", vistes: 0, mostraFins: 0, darrer: "", enviat: -1, rell: null, pend: null };
      cont.innerHTML = '<p class="tq-et">' + T().espera + "</p>";
      setInterval(() => { if (S && S.t) pinta(true); }, 1000);
      if (S.pend) { const p = S.pend; S.pend = null; Torns.torns(p.t, p.jo); }
    },
    torns(t, jo) {
      if (!S) return;
      S.t = t; S.jo = jo;
      pinta(false);
    },
    actiu: () => !!S
  };

  function refa(t) {
    const st = {}; t.ordre.forEach((o) => { st[o.nom] = { punts: 0, encerts: 0, total: 0 }; });
    const res = [];
    t.jugades.forEach((j) => {
      if (res.length >= S.items.length) return;
      const it = S.items[res.length], o = j.l === "rt" || j.l === "ko" ? -1 : j.l === "ok" ? -2 : Number(String(j.l).slice(1));
      const s = st[j.n] || (st[j.n] = { punts: 0, encerts: 0, total: 0 });
      s.total++;
      const be = it.escriu ? j.l === "ok" : o === it.bona;
      if (be) { s.punts += 100; s.encerts++; }
      res.push({ n: j.n, o, be });
    });
    return { st, res };
  }
  function nomDe(o) { return o ? (o.av ? o.av + " " : "") + o.nom : "…"; }
  function pinta(nomesRellotge) {
    const t = S.t, R = refa(t), ara = Date.now();
    if (t.jugades.length > S.vistes) { if (S.vistes || t.jugades.length) S.mostraFins = ara + 2800; S.vistes = t.jugades.length; nomesRellotge = false; }
    const acabat = R.res.length >= S.items.length;
    const mostra = R.res.length > 0 && (ara < S.mostraFins || acabat);
    if (nomesRellotge && !mostra && S.ultimaVista === "mostra") nomesRellotge = false;
    const i = mostra ? R.res.length - 1 : R.res.length, it = S.items[i], qui = t.ordre[t.torn] || {};
    const meu = !mostra && !acabat && qui.nom === S.jo && S.enviat !== R.res.length;
    const transcorregut = (window.Directe ? Directe.ara() : ara) - t.tornInici;
    const resta = Math.max(0, S.segons * 1000 - transcorregut);
    // la resposta automàtica quan s'acaba el temps
    if (meu && resta <= 0) { S.enviat = R.res.length; Directe.jugada("rt"); }
    if (nomesRellotge) {
      const b = S.cont.querySelector(".tq-temps i"); if (b) b.style.width = (100 * resta / (S.segons * 1000)) + "%";
      const salta = !meu && !mostra && !acabat && (!qui.on || transcorregut > (S.segons + 15) * 1000);
      if (salta !== !!S.saltaVist) pinta(false);
      return;
    }
    S.ultimaVista = mostra ? "mostra" : "preg";
    if (S.escritI !== i) { S.escrit = ""; S.escritI = i; }
    let h = '<div class="tq-marc">' + t.ordre.map((o, k) => '<span class="' + (k === t.torn && !mostra && !acabat ? "toca" : "") + (o.on ? "" : " off") + '">' + esc(nomDe(o)) + " · " + ((R.st[o.nom] || {}).punts || 0) + "</span>").join("") + "</div>";
    if (!it) { S.cont.innerHTML = h + '<p class="avis">' + T().acabada + "</p>"; return final(R, acabat); }
    const r = mostra ? R.res[i] : null;
    h += '<p class="tq-et">' + T().preg + " " + (i + 1) + " " + T().de + " " + S.items.length + (it.et ? " · " + it.et : "") + "</p>";
    if (!mostra && !acabat) h += '<div class="tq-temps"><i style="width:' + (100 * resta / (S.segons * 1000)) + '%"></i></div>';
    if (it.veu) h += '<p style="margin:6px 0"><button type="button" class="boto clar" id="tqVeu">🔊 ' + (S.ll === "es" ? "Escuchar" : "Escolta") + "</button></p>";
    if (it.gran) h += '<div style="font-size:4rem;text-align:center;line-height:1.2">' + esc(it.gran) + "</div>";
    if (it.img) h += '<img class="preg-img" src="' + esc(it.img) + '" alt="" style="display:block;width:100%;max-width:560px;height:auto;margin:0 auto 10px;border-radius:12px">';
    if (it.img) h += '<img src="' + esc(it.img) + '" alt="" style="display:block;width:100%;max-width:560px;height:auto;margin:0 auto 10px;border-radius:12px">';
    h += '<p class="preg">' + esc(it.text) + "</p>";
    if (it.escriu) h += r ? "" : meu ? '<form class="tq-escriu" style="display:flex;gap:8px;flex-wrap:wrap" autocomplete="off"><input class="camp" id="tqResp" style="flex:1;min-width:12em" autocapitalize="off" spellcheck="false" placeholder="' + T().ph + '"><button class="boto" type="submit">' + T().bt + "</button></form>" : '<p class="tq-et">' + T().escriuQui + "</p>";
    else h += '<div class="opcions">' + it.ops.map((o, k) => '<button type="button" class="opcio' + (r ? (k === it.bona ? " ok" : k === r.o ? " mal" : "") : "") + '" data-k="' + k + '"' + (meu ? "" : " disabled") + "><b>" + (k + 1) + ".</b> " + esc(o) + "</button>").join("") + "</div>";
    const quiR = r ? t.ordre.find((o) => o.nom === r.n) || { nom: r.n } : null;
    let msg;
    const solucio = it.escriu ? (it.sol || it.acc[0]) : it.ops[it.bona];
    if (r) msg = '<span class="avis ' + (r.be ? "ok" : "mal") + '">' + esc(nomDe(quiR)) + (r.be ? T().be : r.o === -1 && t.jugades[i] && t.jugades[i].l === "rt" ? T().temps : T().mal) + "</span>" + (r.be && !it.escriu ? "" : (r.be ? " " : T().era) + "<b>" + esc(solucio) + "</b>") + (acabat ? " · " + T().acabada : "");
    else if (meu) msg = '<span class="tq-toca">' + (it.escriu ? T().tocaE : T().toca) + "</span>";
    else {
      const salta = !qui.on || transcorregut > (S.segons + 15) * 1000;
      msg = T().respon + esc(nomDe(qui)) + T().pensa + (salta ? ' <button type="button" class="boto clar" id="tqSalta">' + T().passa + "</button>" : "");
      S.saltaVist = salta;
    }
    h += '<p style="margin:12px 0 0">' + msg + "</p>" + (r && it.expl ? '<div class="tq-expl">' + esc(it.expl) + "</div>" : "");
    S.cont.innerHTML = h;
    S.cont.querySelectorAll(".opcio:not([disabled])").forEach((b) => b.addEventListener("click", () => {
      if (S.enviat === R.res.length) return;
      S.enviat = R.res.length; Directe.jugada("r" + b.dataset.k);
      S.cont.querySelectorAll(".opcio").forEach((x) => { x.disabled = true; });
    }));
    const bv = document.getElementById("tqVeu"); if (bv) bv.addEventListener("click", () => { if (Torns.parla) Torns.parla(it.veu); });
    // la frase nova es diu sola una vegada (a tothom)
    if (it.veu && !r && S.dita !== i && Torns.parla) { S.dita = i; setTimeout(() => Torns.parla(it.veu), 400); }
    const fe = S.cont.querySelector(".tq-escriu");
    if (fe) {
      const inp = fe.querySelector("input"); if (S.escrit) inp.value = S.escrit; inp.addEventListener("input", () => { S.escrit = inp.value; }); setTimeout(() => inp.focus(), 20);
      fe.addEventListener("submit", (e) => {
        e.preventDefault();
        if (S.enviat === R.res.length || !net(inp.value)) return;
        const ok = it.acc.some((a) => net(a, it.exacte) === net(inp.value, it.exacte));
        S.enviat = R.res.length; S.escrit = ""; Directe.jugada(ok ? "ok" : "ko");
        inp.disabled = true;
      });
    }
    const bs = document.getElementById("tqSalta"); if (bs) bs.addEventListener("click", () => { bs.disabled = true; Directe.salta(); });
    if (mostra && !acabat) setTimeout(() => pinta(false), Math.max(60, S.mostraFins - ara + 60));
    final(R, acabat);
  }
  function final(R, acabat) {
    const m = R.st[S.jo]; if (!m) return;
    const clau = m.punts + "/" + m.total + "/" + acabat;
    if (clau === S.darrer) return;
    S.darrer = clau;
    Directe.progres({ punts: m.punts, encerts: m.encerts, total: m.total, fet: acabat, detall: m.encerts + " encerts de " + m.total + " preguntes" });
  }
  // tecles 1-4 també per torns
  document.addEventListener("keydown", (e) => {
    if (!S || e.target.closest("input,textarea,select")) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 4) { const b = S.cont.querySelector('.opcio[data-k="' + (n - 1) + '"]:not([disabled])'); if (b) { e.preventDefault(); b.click(); } }
  });
  window.Torns = Torns;
})();
