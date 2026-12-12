// Veu dels exercicis de verbs: llegeix les oracions en veu alta.
//  · Català: 1) AINA (Matxa, Projecte Aina, la mateixa de l'estudi d'àudio de La TdG redacció),
//    amb memòria per no tornar a generar el mateix àudio; 2) una veu catalana de l'aparell;
//    3) una veu catalana en línia de reserva.
//  · Castellà: 1) una veu castellana de l'aparell (millor d'Espanya); 2) una veu en línia de reserva.
// API: Veu.parla(text, llengua, boto) → promesa que acaba quan s'acaba de sentir
//      Veu.prepara(text, llengua) → genera l'àudio per endavant (només AINA)
//      Veu.atura(), Veu.parlant()
(function () {
  const ESPAI_AINA = "projecte-aina/matxa-alvocat-tts-ca", VEU_AINA = ["central", "elia"];
  let AINA = null, AINA_API = null, ainaFalla = false, audio = null, parlant = false, torn = 0;
  const VEUS = { ca: null, es: null };
  function triaVeus() {
    if (!("speechSynthesis" in window)) return;
    const vs = speechSynthesis.getVoices();
    VEUS.ca = vs.find((v) => /^ca(-|_|$)/i.test(v.lang)) || null;
    VEUS.es = vs.find((v) => /^es(-|_)ES$/i.test(v.lang)) || vs.find((v) => /^es(-|_|$)/i.test(v.lang)) || null;
  }
  if ("speechSynthesis" in window) { triaVeus(); speechSynthesis.addEventListener("voiceschanged", triaVeus); }

  async function connectaAina() {
    if (AINA_API || ainaFalla) return AINA_API;
    try {
      const { Client } = await import("https://cdn.jsdelivr.net/npm/@gradio/client@2.7.1/+esm");
      AINA = await Client.connect(ESPAI_AINA);
      const info = await AINA.view_api();
      const noms = Object.keys(info.named_endpoints || {});
      const ep = noms.find((n) => /tts|synth|predict|generat|infer/i.test(n)) || noms[0];
      const tots = [...Object.entries(info.named_endpoints || {}), ...Object.entries(info.unnamed_endpoints || {}).map(([k, v]) => [Number(k), v])];
      const canvi = tots.find(([n, d]) => n !== ep && (d.parameters || []).length === 1 && /accent|dialect|varietat|variant/i.test(JSON.stringify(d.parameters[0])));
      AINA_API = { nom: ep, canviAccent: canvi ? canvi[0] : null, accent: null };
    } catch (e) { console.warn("AINA no respon", e); ainaFalla = true; }
    return AINA_API;
  }
  const CAU = new Map();   // text → promesa amb l'URL de l'àudio d'AINA
  let cua = Promise.resolve();
  function generaAina(text) {
    if (CAU.has(text)) return CAU.get(text);
    const p = cua.then(async () => {   // una petició darrere l'altra
      if (!(await connectaAina())) throw new Error("AINA no respon");
      if (AINA_API.canviAccent !== null && AINA_API.accent !== VEU_AINA[0]) { await AINA.predict(AINA_API.canviAccent, [VEU_AINA[0]]); AINA_API.accent = VEU_AINA[0]; }
      const r = await AINA.predict(AINA_API.nom, [text, VEU_AINA[0], VEU_AINA[1], 0.2, 0.89]);
      const sortida = (r.data || []).find((x) => x && (x.url || x.path)) || (r.data || [])[0];
      const url = sortida && (sortida.url || sortida);
      if (!url || typeof url !== "string") throw new Error("AINA no ha tornat cap àudio");
      const blob = await (await fetch(url)).blob();
      return URL.createObjectURL(blob);
    });
    cua = p.catch(() => {});
    p.catch(() => CAU.delete(text));
    CAU.set(text, p);
    return p;
  }

  function atura() {
    torn++; parlant = false;
    try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {}
    if (audio) { try { audio.pause(); } catch (e) {} audio = null; }
  }
  // Fa sonar un fitxer d'àudio i acaba quan s'acaba (false si falla)
  function sona(src, t) {
    return new Promise((ok) => {
      if (t !== torn) return ok(true);
      audio = new Audio(src);
      audio.addEventListener("ended", () => ok(true));
      audio.addEventListener("error", () => ok(false));
      audio.play().catch((e) => ok(e && e.name === "NotAllowedError"));
    });
  }
  function sintesi(text, v, t) {
    return new Promise((ok) => {
      if (t !== torn) return ok(true);
      try {
        const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 0.9;
        u.onend = () => ok(true); u.onerror = () => ok(false);
        speechSynthesis.speak(u);
      } catch (e) { ok(false); }
    });
  }
  async function parla(text, ll, boto) {
    atura();
    const t = torn; parlant = true;
    const abans = boto ? boto.innerHTML : "";
    const marca = (s) => { if (boto && t === torn) boto.innerHTML = s; };
    let fet = false;
    try {
      if (ll === "ca" && !ainaFalla) {
        if (!CAU.has(text)) marca("⏳");
        try { const url = await generaAina(text); marca("🔊"); fet = await sona(url, t); } catch (e) {}
      }
      if (!fet && t === torn && VEUS[ll]) { marca("🔊"); fet = await sintesi(text, VEUS[ll], t); }
      if (!fet && t === torn) { marca("🔊"); fet = await sona("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=" + ll + "&q=" + encodeURIComponent(text), t); }
    } finally {
      if (boto) boto.innerHTML = abans;
      if (t === torn) parlant = false;
    }
    return fet;
  }
  function prepara(text, ll) { if (ll === "ca" && !ainaFalla) generaAina(text).catch(() => {}); }
  window.Veu = { parla, prepara, atura, parlant: () => parlant };
})();
