// Reproductor del pòdcast La Torre de Guaita (/latdg/).
// Llegeix /latdg/episodis.json (l'actualitza l'acció podcast-latdg.yml a partir de l'RSS d'Anchor);
// si no hi és, prova de llegir l'RSS directament.
(function () {
  const RSS = "https://anchor.fm/s/115b6ee58/podcast/rss";
  const PER_PAGINA = 20;
  const DIES = 7; // 23.12.2026: sense cerca, la llista només mostra els últims set dies (avui inclòs); la cerca els mira tots
  const CLAU = "latdg-podcast";
  const $ = id => document.getElementById(id);
  const audio = $("podAudio"), llista = $("podLlista"), cerca = $("podCerca"), mes = $("podMes");
  if (!audio) return;

  let EP = [], visibles = [], mostrats = PER_PAGINA, actual = -1, darrerDesat = 0;
  const VEL = [1, 1.25, 1.5, 1.75, 2, 0.75];
  let vel = 0;

  const dataCat = iso => {
    if (!iso) return "";
    const d = new Date(iso);
    const p = new Intl.DateTimeFormat("ca-ES", { timeZone: "Europe/Madrid", day: "2-digit", month: "2-digit", year: "numeric" }).formatToParts(d);
    const v = t => (p.find(x => x.type === t) || {}).value;
    return v("day") + "." + v("month") + "." + v("year");
  };
  const diaISO = d => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  const primerDia = () => {
    const d = new Date(diaISO(new Date()) + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() - (DIES - 1));
    return d.toISOString().slice(0, 10);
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
  const metaCat = e => dataCat(e.d) + (e.d ? " · " + horaCat(e.d) : "") + (e.dur && duradaCat(e.dur) ? " · " + duradaCat(e.dur) : "");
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
    const des = primerDia();
    visibles = EP.map((e, i) => i).filter(i => !q ? EP[i].d && diaISO(new Date(EP[i].d)) >= des : sense(EP[i].t + " " + dataCat(EP[i].d) + " " + EP[i].desc + " " + sinDe(EP[i])).includes(q));
    const tros = visibles.slice(0, mostrats);
    llista.innerHTML = tros.length ? tros.map(i => {
      const e = EP[i];
      return '<li data-i="' + i + '"' + (i === actual ? ' aria-current="true"' : "") + '><button type="button" class="pod-ep">' +
        '<span class="ico" aria-hidden="true">' + (i === actual && !audio.paused ? "❚❚" : "▶") + "</span>" +
        '<span class="tx"><span class="t">' + esc(e.t) + '</span><span class="m">' + esc(metaCat(e)) + "</span>" +
        (q && fragment(sinDe(e), q) ? '<span class="ds">' + fragment(sinDe(e), q) + "</span>" : e.desc ? '<span class="ds">' + esc(e.desc) + "</span>" : "") + "</span></button></li>";
    }).join("") : '<li class="pod-buit">' + (q ? "Cap episodi no coincideix amb la cerca." : "No hi ha cap episodi dels últims set dies. Fes servir la cerca per trobar els anteriors.") + "</li>";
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
    if (sona) audio.play().catch(() => {});
  }

  llista.addEventListener("click", ev => {
    const li = ev.target.closest("li[data-i]");
    if (li) tria(+li.dataset.i, true);
  });
  cerca.addEventListener("input", () => { mostrats = PER_PAGINA; pinta(); });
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
