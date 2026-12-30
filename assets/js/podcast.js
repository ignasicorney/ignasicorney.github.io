// Reproductor del pòdcast La Torre de Guaita (/latdg/).
// Llegeix /latdg/episodis.json (l'actualitza l'acció podcast-latdg.yml a partir de l'RSS d'Anchor);
// si no hi és, prova de llegir l'RSS directament.
(function () {
  const RSS = "https://anchor.fm/s/115b6ee58/podcast/rss";
  const PER_PAGINA = 20;
  const PER_DEFECTE = 5; // 25.12.2026: sense cerca, d'entrada es veuen els últims cinc episodis; «Mostra'n més» obre els anteriors
  const CLAU = "latdg-podcast";
  const $ = id => document.getElementById(id);
  const audio = $("podAudio"), llista = $("podLlista"), cerca = $("podCerca"), mes = $("podMes");
  if (!audio) return;

  let EP = [], visibles = [], mostrats = PER_DEFECTE, actual = -1, darrerDesat = 0;
  const VEL = [1, 1.25, 1.5, 1.75, 2, 0.75];
  let vel = 0;

  const dataCat = iso => {
    if (!iso) return "";
    const d = new Date(iso);
    const p = new Intl.DateTimeFormat("ca-ES", { timeZone: "Europe/Madrid", day: "2-digit", month: "2-digit", year: "numeric" }).formatToParts(d);
    const v = t => (p.find(x => x.type === t) || {}).value;
    return v("day") + "." + v("month") + "." + v("year");
  };
  // 21.12.2026: hora de publicació de l'RSS (pubDate), en hora d'aquí: «8.53 h»
  const horaCat = iso => {
    if (!iso) return "";
    const p = new Intl.DateTimeFormat("ca-ES", { timeZone: "Europe/Madrid", hour: "numeric", minute: "2-digit", hour12: false }).formatToParts(new Date(iso));
    const v = t => (p.find(x => x.type === t) || {}).value;
    return +v("hour") + "." + v("minute") + " h";
  };
  // La durada, escrita perquè no es confongui amb una hora: «8 min 34 s», «1 h 02 min»
  const duradaCat = t => {
    const p = String(t || "").split(":").map(Number);
    if (!p.length || p.some(isNaN)) return "";
    while (p.length < 3) p.unshift(0);
    const [h, m, s] = p;
    return h ? h + " h " + String(m).padStart(2, "0") + " min" : m + " min " + String(s).padStart(2, "0") + " s";
  };
  // 25.12.2026: el dia de la setmana davant de la data (noms escrits aquí: no tots els mòbils tenen el català instal·lat)
  const SETMANA = { Mon: "Dilluns", Tue: "Dimarts", Wed: "Dimecres", Thu: "Dijous", Fri: "Divendres", Sat: "Dissabte", Sun: "Diumenge" };
  const diaCat = iso => iso ? SETMANA[new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Madrid", weekday: "short" }).format(new Date(iso))] + " " : "";
  const metaCat = e => diaCat(e.d) + dataCat(e.d) + (e.d ? " · " + horaCat(e.d) : "") + (e.dur && duradaCat(e.dur) ? " · " + duradaCat(e.dur) : "");
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const desa = () => { try { localStorage.setItem(CLAU, JSON.stringify({ a: EP[actual] && EP[actual].a, t: Math.floor(audio.currentTime || 0), v: vel })); } catch (e) {} };
  const llegeix = () => { try { return JSON.parse(localStorage.getItem(CLAU)) || {}; } catch (e) { return {}; } };

  // 21.12.2026: la cerca mira el text del guió definitiu de cada dia (latdg/guions.json, per data),
  // tret del disc dur (o la transcripció validada de l'àudio si aquell dia no n'hi havia). Es carrega només quan es cerca.
  let GUI = null, carregantGui = false;
  function carregaSin() {
    if (GUI || carregantGui) return;
    carregantGui = true;
    fetch("/latdg/guions.json?h=" + Math.floor(Date.now() / 120000)).then(r => r.ok ? r.json() : {}).catch(() => ({}))
      .then(g => { GUI = g || {}; if (cerca.value.trim()) pinta(); });
  }
  // Cerca sense accents ni majúscules («geriatric» troba «geriàtric»); treure els accents no canvia la llargada
  const sense = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const fragment = (t, q) => {
    t = t.normalize("NFC");
    const i = sense(t).indexOf(q);
    if (i < 0) return "";
    const a = Math.max(0, i - 60), b = Math.min(t.length, i + q.length + 80);
    return (a ? "…" : "") + esc(t.slice(a, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length, b)) + (b < t.length ? "…" : "");
  };

  async function carrega() {
    try {
      const r = await fetch("/latdg/episodis.json?h=" + Math.floor(Date.now() / 120000));
      if (!r.ok) throw 0;
      const j = await r.json();
      return j.episodis || [];
    } catch (e) {
      const r = await fetch(RSS + "?nc=" + Date.now(), { cache: "no-store" });
      const x = new DOMParser().parseFromString(await r.text(), "text/xml");
      const IT = "http://www.itunes.com/dtds/podcast-1.0.dtd";
      return [...x.querySelectorAll("item")].map(it => {
        const enc = it.querySelector("enclosure");
        const tx = s => (it.getElementsByTagName(s)[0] || {}).textContent || "";
        const div = document.createElement("div"); div.innerHTML = tx("description");
        let dur = (it.getElementsByTagNameNS(IT, "duration")[0] || {}).textContent || "";
        dur = dur.replace(/^00:/, "").replace(/^0(\d:)/, "$1");
        return { t: tx("title").trim(), d: new Date(tx("pubDate")).toISOString(), a: enc && enc.getAttribute("url"), dur, desc: div.textContent.trim().slice(0, 400) };
      }).filter(e => e.a).sort((a, b) => b.d.localeCompare(a.d));
    }
  }

  function pinta() {
    const q = sense(cerca.value.trim());
    if (q) carregaSin();
    const sinDe = e => (GUI && e.d && GUI[e.d.slice(0, 10)]) || "";
    visibles = EP.map((e, i) => i).filter(i => !q || sense(EP[i].t + " " + dataCat(EP[i].d) + " " + EP[i].desc + " " + sinDe(EP[i])).includes(q));
    const tros = visibles.slice(0, mostrats);
    llista.innerHTML = tros.length ? tros.map(i => {
      const e = EP[i];
      return '<li data-i="' + i + '"' + (i === actual ? ' aria-current="true"' : "") + '><button type="button" class="pod-ep">' +
        '<span class="ico" aria-hidden="true">' + (i === actual && !audio.paused ? "❚❚" : "▶") + "</span>" +
        '<span class="tx"><span class="t">' + esc(e.t) + '</span><span class="m">' + esc(metaCat(e)) + "</span>" +
        (q && fragment(sinDe(e), q) ? '<span class="ds">' + fragment(sinDe(e), q) + "</span>" : e.desc ? '<span class="ds">' + esc(e.desc) + "</span>" : "") + "</span></button></li>";
    }).join("") : '<li class="pod-buit">' + "Cap episodi no coincideix amb la cerca." + "</li>";
    mes.hidden = visibles.length <= mostrats;
    mes.textContent = "Mostra'n més (" + (visibles.length - mostrats) + ")";
  }

  function capcal() {
    const e = EP[actual];
    $("podAra").textContent = (audio.paused ? "Episodi seleccionat" : "Ara sona") + (actual === 0 ? " · el més recent" : "");
    $("podTitol").textContent = e.t;
    $("podData").innerHTML = esc(metaCat(e)) +
      (e.link ? ' · <a href="' + esc(e.link) + '" target="_blank" rel="noopener">Sinopsi a L\'aguait</a>' : "") +
      ' · <a href="' + esc(e.a) + '" target="_blank" rel="noopener" download>Descarrega l\'MP3</a>';
    $("podNou").disabled = actual <= 0;
    $("podVell").disabled = actual >= EP.length - 1;
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: e.t, artist: "La Torre de Guaita", album: dataCat(e.d), artwork: [{ src: $("podImg").src, sizes: "512x512" }] });
    }
  }

  function tria(i, sona, temps) {
    if (i < 0 || i >= EP.length) return;
    if (i === actual) { if (sona) audio.paused ? audio.play() : audio.pause(); return; }
    actual = i;
    audio.src = EP[i].a;
    audio.playbackRate = VEL[vel];
    if (temps) audio.addEventListener("loadedmetadata", () => { audio.currentTime = temps; }, { once: true });
    if (temps && !sona) audio.preload = "metadata";
    capcal(); pinta(); desa();
    if (temps) ona.carrega();
    if (sona) audio.play().catch(() => {});
  }

  // 30.12.2026: el so en moviment, com a la sala de control de La TdG (punts o ona; es canvia tocant-lo i es recorda).
  // Anchor no deixa llegir el so des de la pàgina: l'ona de cada episodi la calcula abans l'acció ones-podcast.yml
  // (latdg/ones/<nom de l'mp3>.bin; 20 mostres per segon) i aquí només se segueix el temps de l'àudio. El so no es toca.
  // Si un episodi acabat de publicar encara no la té, el moviment és orientatiu (i ho diu en passar-hi per sobre).
  const ona = (function () {
    const cv = $("podOna"), bt = $("podSo"), x = cv.getContext("2d");
    const VERMELL = "#ef5a64", CLAR = "#f2f2f0", APAGAT = "#33332f", FPS = 20, MIDA = 9, BANDES = 16;
    let mode = "punts", dades = null, url = "", provat = 0, nivells = [], ultim = 0, viu = 0, marxa = false;
    try { if (localStorage.getItem(CLAU + "-ona") === "ona") mode = "ona"; } catch (e) {}
    const titol = () => { bt.title = (dades || audio.paused ? "" : "Moviment orientatiu: l'ona d'aquest episodi encara s'està preparant. ") + "Toca-ho per canviar entre punts i ona"; };
    const volum = m => {
      if (m < 0) return 0;
      if (dades) return m * MIDA < dades.length ? dades[m * MIDA] / 255 : 0;
      const t = m * 50; return .3 + .22 * Math.sin(t / 210) * Math.sin(t / 330) + .12 * Math.sin(t / 90);
    };
    const banda = (m, b) => {
      const v = dades[m * MIDA + 1 + (b >> 1)]; return v === undefined ? 0 : (b & 1 ? v & 15 : v >> 4) / 15;
    };
    const nivell = (t, p) => { // p: 0 (greus) - 1 (aguts)
      if (!dades) return Math.max(0, .42 + .3 * Math.sin(t / .31 + p * 30) * Math.sin(t / .47 + p * 12) - p * .3);
      const m = Math.floor(t * FPS), b = p * (BANDES - 1), b0 = Math.floor(b), b1 = Math.min(BANDES - 1, b0 + 1);
      return banda(m, b0) * (1 - b + b0) + banda(m, b1) * (b - b0);
    };
    function dibuixa(ara) {
      marxa = false;
      if (!audio.paused) viu = ara + 900; // en posar pausa, els punts s'apaguen a poc a poc
      if (ara < viu && !document.hidden) { marxa = true; requestAnimationFrame(dibuixa); }
      if (marxa && ara - ultim < 30) return;
      const dt = Math.min(100, ara - ultim); ultim = ara;
      const W = cv.clientWidth, H = cv.clientHeight, r = Math.min(2, window.devicePixelRatio || 1);
      if (!W) return;
      if (cv.width !== Math.round(W * r) || cv.height !== Math.round(H * r)) { cv.width = Math.round(W * r); cv.height = Math.round(H * r); }
      x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, W, H);
      const t = audio.currentTime || 0;
      if (mode === "punts") {
        const d = 10, n = Math.floor((H - 12) / d), files = n % 2 ? n : n - 1, mig = (files - 1) / 2, meitat = Math.floor((W / 2 - 8) / d);
        for (let i = 0; i <= meitat; i++) {
          const v = nivells[i] = Math.max(audio.paused ? 0 : nivell(t, i / meitat), (nivells[i] || 0) - dt / 500), alt = Math.round(v * mig);
          for (const s of i ? [-1, 1] : [1]) for (let f = 0; f < files; f++) {
            const ences = v > .02 && Math.abs(f - mig) <= alt;
            x.fillStyle = ences ? (i ? CLAR : VERMELL) : APAGAT;
            x.beginPath(); x.arc(W / 2 + s * i * d, H / 2 + (f - mig) * d, ences ? 3.2 : 1.4, 0, 7); x.fill();
          }
        }
      } else {
        const d = 5, cap = W - 14, m = Math.floor(t * FPS), frac = t * FPS - m;
        x.fillStyle = APAGAT; x.fillRect(0, H / 2 - .5, W, 1);
        for (let k = 1; k * d < W && m - k >= 0; k++) {
          const px = cap + 1 - (k + frac) * d, h = Math.max(2, volum(m - k) * (H - 20));
          x.globalAlpha = Math.min(1, .35 + .65 * Math.max(0, px / cap)); x.fillStyle = CLAR; x.fillRect(px, (H - h) / 2, 2.5, h);
        }
        x.globalAlpha = 1; x.fillStyle = VERMELL; x.fillRect(cap, 8, 2, H - 16);
      }
    }
    const engega = () => { if (!marxa) { marxa = true; requestAnimationFrame(dibuixa); } };
    function carregaOna() {
      const e = EP[actual]; if (!e) return;
      if (e.a !== url) { url = e.a; dades = null; provat = 0; nivells = []; }
      if (dades || Date.now() - provat < 120000) return;
      provat = Date.now();
      const u = url, nom = decodeURIComponent(u).split("?")[0].split("/").pop().replace(/\.[^.]*$/, "");
      fetch("/latdg/ones/" + encodeURIComponent(nom) + ".bin").then(r => r.ok ? r.arrayBuffer() : null).catch(() => null)
        .then(b => { if (b && b.byteLength > MIDA * FPS && u === url) dades = new Uint8Array(b); titol(); engega(); });
    }
    bt.addEventListener("click", () => {
      mode = mode === "punts" ? "ona" : "punts"; nivells = [];
      try { localStorage.setItem(CLAU + "-ona", mode); } catch (e) {}
      engega();
    });
    audio.addEventListener("play", () => { carregaOna(); titol(); engega(); });
    ["playing", "pause", "seeked", "emptied", "loadedmetadata"].forEach(n => audio.addEventListener(n, engega));
    document.addEventListener("visibilitychange", engega);
    window.addEventListener("resize", engega);
    engega();
    return { carrega: carregaOna };
  })();

  llista.addEventListener("click", ev => {
    const li = ev.target.closest("li[data-i]");
    if (li) tria(+li.dataset.i, true);
  });
  cerca.addEventListener("input", () => { mostrats = cerca.value.trim() ? PER_PAGINA : PER_DEFECTE; pinta(); });
  mes.addEventListener("click", () => { mostrats += PER_PAGINA; pinta(); });
  $("podNou").addEventListener("click", () => tria(actual - 1, !audio.paused));
  $("podVell").addEventListener("click", () => tria(actual + 1, !audio.paused));
  $("podVel").addEventListener("click", () => {
    vel = (vel + 1) % VEL.length;
    audio.playbackRate = VEL[vel];
    $("podVel").textContent = String(VEL[vel]).replace(".", ",") + "×";
    desa();
  });
  ["play", "pause"].forEach(t => audio.addEventListener(t, () => { if (actual >= 0) { capcal(); pinta(); desa(); } }));
  audio.addEventListener("timeupdate", () => { if (Date.now() - darrerDesat > 5000) { darrerDesat = Date.now(); desa(); } });
  audio.addEventListener("ended", () => { if (actual < EP.length - 1) tria(actual + 1, true); });
  if ("mediaSession" in navigator) {
    navigator.mediaSession.setActionHandler("previoustrack", () => tria(actual - 1, true));
    navigator.mediaSession.setActionHandler("nexttrack", () => tria(actual + 1, true));
  }

  // Les descripcions d'Anchor són un avís fix amb l'enllaç a la sinopsi de L'aguait: se'n treu l'enllaç i no es mostra l'avís
  const prepara = e => {
    const m = (e.desc || "").match(/https?:\/\/[^\s<>"]+/);
    e.link = m ? m[0].replace(/[.,;)]+$/, "") : "";
    const sl = e.link.match(/laguait\.cat\/podcast\/([^/?#]+)/);
    e.slug = sl ? sl[1] : (e.d ? "la-tdg-" + e.d.slice(8, 10) + "-" + e.d.slice(5, 7) + "-" + e.d.slice(0, 4) : "");
    // Els primers episodis (T1 E001-E009) duien la sinopsi sencera a Anchor: es tracten com la resta (sense text i amb l'enllaç)
    if (!e.link && e.slug && /^Resum de l.episodi/i.test(e.desc || "")) { e.link = "https://laguait.cat/podcast/" + e.slug + "/"; e.desc = ""; }
    if (/^Aquest espai es troba limitat/i.test(e.desc || "")) e.desc = "";
    return e;
  };

  carrega().then(ep => {
    EP = ep.map(prepara);
    if (!EP.length) throw 0;
    const g = llegeix();
    if (g.v) { vel = g.v % VEL.length; $("podVel").textContent = String(VEL[vel]).replace(".", ",") + "×"; }
    const i = g.a ? EP.findIndex(e => e.a === g.a) : -1;
    if (i >= 0) tria(i, false, g.t || 0); else tria(0, false);
  }).catch(() => {
    $("podAra").textContent = "No s'han pogut carregar els episodis.";
    llista.innerHTML = '<li class="pod-buit">Torna-ho a provar d\'aquí a una estona, o escolta\'l a <a href="https://laguait.cat/series/latdg/">L\'aguait</a>.</li>';
  });
})();
