// =============================================================================
// Música de fons dels jocs. Cada joc té el seu tema propi (tempo, tonalitat,
// instruments, ritme i melodia), generat al navegador amb Web Audio: no cal
// cap fitxer. Comença amb el primer clic o tecla (els navegadors no deixen
// sonar res abans) i es pot apagar amb el botó 🔊 de la capçalera; la
// tria queda desada. Es para sola quan la pestanya no és visible.
// API: Musica.engega(), Musica.atura(), Musica.commuta(), Musica.accelera(f)
// =============================================================================
(function () {
  "use strict";
  const CLAU = "jocs-musica";
  const ESCALES = {
    major: [0, 2, 4, 5, 7, 9, 11], menor: [0, 2, 3, 5, 7, 8, 10], doria: [0, 2, 3, 5, 7, 9, 10],
    mixolidia: [0, 2, 4, 5, 7, 9, 10], lidia: [0, 2, 4, 6, 7, 9, 11], harmonica: [0, 2, 3, 5, 7, 8, 11],
    frigia: [0, 1, 3, 5, 7, 8, 10]
  };
  // pas: passos per compàs (16 = 4/4 en setzenes, 12 = 6/8)
  // acords: graus de l'escala (0 = I) per compàs · ritme: on sona la melodia (x = nota, - = allarga)
  // baix: 0 = fonamental, 4 = quinta, 7 = octava, . = silenci · k/s/h: bombo, caixa, charles
  const TEMES = {
    rosco:      { bpm: 150, arrel: 57, escala: "menor", pas: 16, acords: [0, 5, 3, 4, 0, 5, 6, 4], ona: "square", baixOna: "sawtooth", coixi: 0,
                  ritme: "x.xx.x.xx.x.x-x.", baix: "0.00.00.0.00.07.", k: "x...x...x...x...", s: "....x.......x..x", h: "xxxxxxxxxxxxxxxx", volum: 1 },
    preguntes:  { bpm: 128, arrel: 60, escala: "major", pas: 16, acords: [0, 4, 5, 3], ona: "square", baixOna: "triangle", coixi: 0.5,
                  ritme: "x-.x.x.-x.x.x---", baix: "0...0.4.0...0.4.", k: "x.....x.x.......", s: "....x.......x...", h: "..x...x...x...x.", volum: 1 },
    connexions: { bpm: 108, arrel: 62, escala: "doria", pas: 16, acords: [0, 3, 0, 4], ona: "triangle", baixOna: "sine", coixi: 1,
                  ritme: "x--.x.x-..x-x...", baix: "0..0..0.0..4..7.", k: "x.......x.x.....", s: "....x.......x...", h: "x.x.x.x.x.x.x.xx", volum: 0.9 },
    literatura: { bpm: 92, arrel: 60, escala: "major", pas: 16, acords: [0, 5, 3, 4], ona: "triangle", baixOna: "triangle", coixi: 1,
                  ritme: "x-x-x---x-x-x---", baix: "0.......4.......", k: "", s: "", h: "....x.......x...", volum: 0.8 },
    paraula:    { bpm: 100, arrel: 65, escala: "lidia", pas: 16, acords: [0, 1, 0, 4], ona: "sine", baixOna: "sine", coixi: 0.6, pluck: true,
                  ritme: "x.x.xx..x.x.xx..", baix: "0...0...4...0...", k: "x.......x.......", s: "", h: "..x...x...x...x.", volum: 1 },
    lletres:    { bpm: 96, arrel: 67, escala: "major", pas: 16, penta: true, acords: [0, 3, 4, 0], ona: "triangle", baixOna: "sine", coixi: 0.4, pluck: true,
                  ritme: "x..x..x.x..x..x.", baix: "0..0..0.4..4..4.", k: "x..x..x.........", s: "", h: "x.x.x.x.x.x.x.x.", volum: 1 },
    sudoku:     { bpm: 70, arrel: 57, escala: "menor", pas: 16, penta: true, acords: [0, 5, 2, 6], ona: "sine", baixOna: "sine", coixi: 1.2, pluck: true,
                  ritme: "x-----x-x-------", baix: "0...............", k: "", s: "", h: "", volum: 0.9 },
    municipis:  { bpm: 140, arrel: 62, escala: "mixolidia", pas: 16, acords: [0, 6, 3, 0], ona: "sawtooth", baixOna: "triangle", coixi: 0, filtre: 1800,
                  ritme: "xxx.xxx.x.x.xxx.", baix: "0.4.0.4.0.4.7.4.", k: "x...x...x...x...", s: "..x...x...x...x.", h: "x.x.x.x.x.x.x.x.", volum: 1 },
    mapa:       { bpm: 84, arrel: 55, escala: "major", pas: 16, acords: [0, 4, 5, 3], ona: "triangle", baixOna: "sine", coixi: 1, arpegi: true,
                  ritme: "x-x-x-x-x-x-x-x-", baix: "0.......0...4...", k: "x.........x.....", s: "", h: "", volum: 0.9 },
    endevina:   { bpm: 104, arrel: 57, escala: "harmonica", pas: 16, acords: [0, 3, 4, 0], ona: "triangle", baixOna: "triangle", coixi: 0.3, pluck: true,
                  ritme: "x.x...x.x.x...x-", baix: "0.0.4.4.0.0.4.7.", k: "x.......x.......", s: "", h: "x...x...x...x...", volum: 1 },
    poema:      { bpm: 64, arrel: 60, escala: "major", pas: 16, acords: [0, 5, 3, 4], ona: "sine", baixOna: "sine", coixi: 1.4, setena: true,
                  ritme: "x-----x---x-----", baix: "0...............", k: "", s: "", h: "", volum: 0.8 },
    sillabes:   { bpm: 116, arrel: 64, escala: "major", pas: 16, acords: [0, 3, 4, 3], ona: "square", baixOna: "sine", coixi: 0, pluck: true, filtre: 2200,
                  ritme: "x.x.x.x.xx.xx...", baix: "0...4...0...4...", k: "x...x...x...x...", s: "....x.......x...", h: "", palmes: "....x..x....x...", volum: 1 },
    errors:     { bpm: 118, arrel: 52, escala: "frigia", pas: 16, acords: [0, 1, 0, 6], ona: "triangle", baixOna: "sawtooth", coixi: 0, filtre: 1200,
                  ritme: "x..x....x.x.....", baix: "0.00.0.00.00.0.7", k: "x.......x.......", s: "....x.......x...", h: "x.xxx.xxx.xxx.xx", volum: 1 },
    refranys:   { bpm: 112, arrel: 62, escala: "mixolidia", pas: 12, acords: [0, 0, 6, 4], ona: "triangle", baixOna: "triangle", coixi: 0.3,
                  ritme: "x.xx.xx.xx.x", baix: "0..4..0..4..", k: "x.....x.....", s: "", h: "..x..x..x..x", volum: 1 },
    penjat:     { bpm: 88, arrel: 52, escala: "doria", pas: 16, acords: [0, 0, 6, 4], ona: "sawtooth", baixOna: "triangle", coixi: 0.4, filtre: 900, pluck: true,
                  ritme: "x..x..x.x-----..", baix: "0..0..0.4..4..4.", k: "x.....x.........", s: "", h: "....x.......x...", volum: 1 },
    sopa:       { bpm: 100, arrel: 64, escala: "major", pas: 16, penta: true, acords: [0, 5, 3, 4], ona: "sine", baixOna: "triangle", coixi: 0.4, pluck: true,
                  ritme: "xx.xx.x.xx.xx.x.", baix: "0.....0.4.....4.", k: "x.....x...x.....", s: "....x.......x...", h: "", volum: 1 },
    temps:      { bpm: 90, arrel: 62, escala: "major", pas: 16, acords: [0, 4, 5, 2, 3, 0, 3, 4], ona: "sawtooth", baixOna: "sawtooth", coixi: 0, filtre: 2600, pluck: true, arpegi: true,
                  ritme: "xxxxxxxxxxxxxxxx", baix: "0...0...0...0...", k: "", s: "", h: "", volum: 0.7 },
    scrabble:   { bpm: 116, arrel: 53, escala: "doria", pas: 16, acords: [1, 4, 0, 0], ona: "triangle", baixOna: "sine", coixi: 0.8, setena: true, swing: 0.18, caminant: true,
                  ritme: "x..x.x....x..x..", baix: "0...2...4...5...", k: "", s: "", h: "x...x.x.x...x.x.", volum: 0.9 },
    trivial:    { bpm: 122, arrel: 58, escala: "major", pas: 16, acords: [0, 3, 4, 4, 0, 5, 3, 4], ona: "square", baixOna: "triangle", coixi: 0.3, filtre: 2400,
                  ritme: "x.x.x-x.x.x.x---", baix: "0...0.4.0...4.7.", k: "x.......x.x.....", s: "....x.......x...", h: "x.x.x.x.x.x.x.x.", volum: 0.9 },
    a1:         { bpm: 96, arrel: 60, escala: "major", pas: 16, penta: true, acords: [0, 4, 5, 3], ona: "triangle", baixOna: "sine", coixi: 0.6, pluck: true,
                  ritme: "x.x.x...x.x.x...", baix: "0.......4.......", k: "x.......x.......", s: "", h: "..x...x...x...x.", volum: 0.8 },
    verbs:      { bpm: 104, arrel: 62, escala: "mixolidia", pas: 16, acords: [0, 3, 4, 0], ona: "triangle", baixOna: "sine", coixi: 0.7, pluck: true,
                  ritme: "x.x.x-..x.xx.-..", baix: "0...0.4.0...4...", k: "x.......x.......", s: "....x.......x...", h: "..x...x...x...x.", volum: 0.8 },
    pinball:    { bpm: 136, arrel: 55, escala: "mixolidia", pas: 16, acords: [0, 0, 6, 3], ona: "sawtooth", baixOna: "square", coixi: 0, filtre: 1600,
                  ritme: "x.xx.x.xx.x.xx.x", baix: "0.0.7.0.0.0.7.4.", k: "x...x...x...x...", s: "....x.......x...", h: "xxxxxxxxxxxxxxxx", volum: 0.6 },
    memory:     { bpm: 92, arrel: 62, escala: "major", pas: 12, penta: true, acords: [0, 3, 4, 0], ona: "sine", baixOna: "triangle", coixi: 0.8, pluck: true,
                  ritme: "x.xx.xx.x.x.", baix: "0.....4.....", k: "x.....x.....", s: "", h: "..x..x..x..x", volum: 0.9 },
    ortografia: { bpm: 98, arrel: 62, escala: "doria", pas: 16, acords: [0, 3, 5, 4], ona: "triangle", baixOna: "sine", coixi: 0.7, pluck: true,
                  ritme: "x.x.x..xx.x.x...", baix: "0...0.4.0...4...", k: "x.......x.......", s: "....x.......x...", h: "..x...x...x...x.", volum: 0.8 },
    escacs:     { bpm: 66, arrel: 57, escala: "menor", pas: 16, acords: [0, 5, 3, 4], ona: "sine", baixOna: "sine", coixi: 1.3, setena: true,
                  ritme: "x-----x---x-----", baix: "0.......4.......", k: "", s: "", h: "", volum: 0.75 },
    tres:       { bpm: 120, arrel: 64, escala: "major", pas: 16, penta: true, acords: [0, 3, 4, 0], ona: "triangle", baixOna: "sine", coixi: 0.2, pluck: true,
                  ritme: "x.x.x...x.x.x...", baix: "0...4...0...4...", k: "x.......x.......", s: "....x.......x...", h: "", volum: 0.9 },
    parxis:     { bpm: 128, arrel: 60, escala: "mixolidia", pas: 16, acords: [0, 3, 6, 4], ona: "square", baixOna: "triangle", coixi: 0, filtre: 2000, pluck: true,
                  ritme: "x.xx.x.xx.x.x.x.", baix: "0.0.4.4.0.0.4.7.", k: "x...x...x...x...", s: "....x.......x...", h: "x.x.x.x.x.x.x.x.", palmes: "....x.......x...", volum: 0.9 },
    oca:        { bpm: 112, arrel: 62, escala: "major", pas: 16, penta: true, acords: [0, 4, 3, 4], ona: "triangle", baixOna: "sine", coixi: 0.3, pluck: true,
                  ritme: "x.x.xx.-x.x.x---", baix: "0...4...0...4...", k: "x.......x.......", s: "....x.......x...", h: "..x...x...x...x.", volum: 0.9 },
    domino:     { bpm: 92, arrel: 57, escala: "doria", pas: 16, acords: [0, 3, 4, 0], ona: "triangle", baixOna: "sine", coixi: 0.8, pluck: true,
                  ritme: "x..x..x.x..x....", baix: "0..0..4.0..0..7.", k: "x.....x.........", s: "....x.......x...", h: "x.x.x.x.x.x.x.x.", volum: 0.85 },
    dames:      { bpm: 72, arrel: 60, escala: "major", pas: 16, acords: [0, 5, 3, 4], ona: "sine", baixOna: "sine", coixi: 1.2, setena: true,
                  ritme: "x---x---x-x-x---", baix: "0.......4.......", k: "", s: "", h: "", volum: 0.75 },
    colors:     { bpm: 132, arrel: 64, escala: "major", pas: 16, acords: [0, 4, 5, 3], ona: "square", baixOna: "triangle", coixi: 0.3, filtre: 2400, pluck: true,
                  ritme: "x.xx.x.xx.x.xx..", baix: "0.0.4.4.0.0.5.4.", k: "x...x...x...x...", s: "....x.......x...", h: "xxxxxxxxxxxxxxxx", volum: 0.9 },
    misteri:    { bpm: 84, arrel: 57, escala: "menor", pas: 16, acords: [0, 5, 3, 4], ona: "triangle", baixOna: "sine", coixi: 1, setena: true,
                  ritme: "x..x..x---x.x...", baix: "0..0..0.4..4..4.", k: "x.......x.......", s: "", h: "..x...x...x...x.", volum: 0.8 },
    equips:     { bpm: 128, arrel: 62, escala: "major", pas: 16, acords: [0, 4, 5, 3], ona: "square", baixOna: "triangle", coixi: 0.5,
                  ritme: "x-.x.x.-x.x.x---", baix: "0...0.4.0...0.4.", k: "x.....x.x.......", s: "....x.......x...", h: "..x...x...x...x.", volum: 1 },
    solitari:   { bpm: 76, arrel: 60, escala: "major", pas: 12, acords: [0, 5, 3, 4], ona: "sine", baixOna: "sine", coixi: 1.1, pluck: true,
                  ritme: "x..x..x.x...", baix: "0.....4.....", k: "", s: "", h: "", volum: 0.75 },
    pescamines: { bpm: 112, arrel: 57, escala: "doria", pas: 16, acords: [0, 3, 0, 4], ona: "triangle", baixOna: "sine", coixi: 0.4, pluck: true,
                  ritme: "x.x..x.xx.x..x..", baix: "0.0.0.0.0.0.4.4.", k: "x.......x.......", s: "....x.......x...", h: "..x...x...x...x.", volum: 0.8 },
    microbis:   { bpm: 124, arrel: 62, escala: "mixolidia", pas: 16, acords: [0, 6, 3, 4], ona: "square", baixOna: "triangle", coixi: 0.2, filtre: 2200, pluck: true,
                  ritme: "x.xx..x.x.xx..x.", baix: "0.0.4...0.0.6...", k: "x...x...x...x...", s: "....x.......x...", h: "x.x.x.x.x.x.x.x.", volum: 0.85 },
    general:    { bpm: 100, arrel: 60, escala: "major", pas: 16, acords: [0, 4, 5, 3], ona: "triangle", baixOna: "sine", coixi: 0.8,
                  ritme: "x.x.x-..x.x.x-..", baix: "0...0...4...0...", k: "x.......x.......", s: "....x.......x...", h: "..x...x...x...x.", volum: 0.9 }
  };

  const nomJoc = (function () {
    const m = location.pathname.match(/\/jocs\/([^\/]+)\//);
    return m && TEMES[m[1]] ? m[1] : "general";
  })();
  const T = TEMES[nomJoc];

  // Melodia pròpia del joc: generada sempre igual a partir del nom (llavor), en
  // frases A A' B A'' de dos compassos perquè es reconegui i no canse.
  function aleatori(llavor) {
    let h = 2166136261;
    for (const c of llavor) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => { h += 0x6d2b79f5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const graus = T.penta ? [0, 1, 2, 4, 5] : [0, 1, 2, 3, 4, 5, 6];
  function fesFrase(rnd, acord0, inici) {
    const notes = [];
    let g = inici;
    for (let c = 0; c < 2; c++) {
      for (let p = 0; p < T.pas; p++) {
        const r = T.ritme[p];
        if (r === "x") {
          const fort = p % (T.pas / 4) === 0;
          if (T.arpegi) { g = acord0[(p / 1) % 3] + (Math.floor(p / 3) % 2 ? 7 : 0); }
          else if (fort) { const cands = acord0.map((x) => x + 7 * Math.round((g - x) / 7)); g = cands.reduce((a, b) => Math.abs(b - g) < Math.abs(a - g) ? b : a); }
          else { const mov = [-2, -1, -1, 1, 1, 2, 0, 3, -3][Math.floor(rnd() * 9)]; g += mov; }
          if (g > 10) g -= 3; if (g < -2) g += 3;
          notes.push({ g, pas: c * T.pas + p, dur: 1 });
        } else if (r === "-" && notes.length) notes[notes.length - 1].dur++;
      }
    }
    return notes;
  }
  function melodia() {
    const rnd = aleatori("melodia-" + nomJoc);
    const A = fesFrase(rnd, [0, 2, 4], 4);
    const variant = (fr, d) => fr.map((n, i) => (i === fr.length - 1 || i === fr.length - 2) ? Object.assign({}, n, { g: n.g + d }) : n);
    const B = fesFrase(rnd, [3, 5, 7], 5);
    return [A, variant(A, -1), B, variant(A, -2)]; // 8 compassos
  }
  const FRASES = melodia();

  let ctx = null, mestre = null, soroll = null, rellotge = null;
  let sonant = false, pasActual = 0, properTemps = 0, factor = 1;
  // En una partida en directe la música només sona a l'equip de qui l'ha creada (el
  // professor amb el «Mode professor», que és el que es projecta, o qui crea una
  // partida amb amics). Als equips dels alumnes que s'hi connecten, silenci.
  function esAlumneEnDirecte() {
    if (new URLSearchParams(location.search).has("sala")) return true; // entra per l'enllaç de la partida
    if (!document.body || !document.body.classList.contains("dr-alumne")) return false;
    try {
      const sala = JSON.parse(sessionStorage.getItem("dr-sala") || "null");
      const amf = JSON.parse(sessionStorage.getItem("dr-amf") || "null");
      if (sala && amf && amf.codi === sala.codi && amf.amf) return false; // n'és l'amfitrió
    } catch (e) {}
    return true;
  }
  const activa = () => { if (esAlumneEnDirecte()) return false; try { return localStorage.getItem(CLAU) !== "0"; } catch (e) { return true; } };

  function prepara() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    mestre = ctx.createGain();
    mestre.gain.value = 0.11 * (T.volum || 1);
    const comp = ctx.createDynamicsCompressor();
    mestre.connect(comp); comp.connect(ctx.destination);
    soroll = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = soroll.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const freq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);
  function midiDe(grau, octava) {
    const esc = ESCALES[T.escala];
    const o = Math.floor(grau / 7), i = ((grau % 7) + 7) % 7;
    return T.arrel + 12 * (o + (octava || 0)) + esc[i];
  }
  function nota(midi, t, dur, ona, vol, opc) {
    opc = opc || {};
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = ona; o.frequency.value = freq(midi);
    let sortida = g;
    if (opc.filtre) { const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = opc.filtre; g.connect(f); sortida = f; }
    o.connect(g); sortida.connect(mestre);
    const a = opc.atac || 0.008;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + a);
    if (opc.pluck) g.gain.exponentialRampToValueAtTime(0.0008, t + Math.max(dur, 0.25));
    else { g.gain.setValueAtTime(vol, t + Math.max(a, dur - 0.04)); g.gain.linearRampToValueAtTime(0, t + dur + (opc.cua || 0.05)); }
    o.start(t); o.stop(t + Math.max(dur, 0.25) + (opc.cua || 0.05) + 0.05);
  }
  function cop(t, tipus) {
    if (tipus === "k") {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
      g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      o.connect(g); g.connect(mestre); o.start(t); o.stop(t + 0.2);
      return;
    }
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = soroll;
    const dur = tipus === "h" ? 0.04 : tipus === "p" ? 0.09 : 0.13;
    f.type = tipus === "h" ? "highpass" : "bandpass";
    f.frequency.value = tipus === "h" ? 7000 : tipus === "p" ? 1500 : 1900;
    g.gain.setValueAtTime(tipus === "h" ? 0.18 : 0.45, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(mestre); s.start(t); s.stop(t + dur + 0.02);
  }

  function programaPas(pas, t) {
    const setze = 60 / (T.bpm * factor) / (T.pas === 12 ? 3 : 4);
    const compasTotal = Math.floor(pas / T.pas), p = pas % T.pas;
    const nAcords = T.acords.length;
    const acord = T.acords[compasTotal % nAcords];
    const tt = t + (T.swing && p % 2 ? T.swing * setze : 0);
    // Coixí d'acords
    if (T.coixi && p === 0) {
      const tri = [0, 2, 4].concat(T.setena ? [6] : []);
      tri.forEach((x) => nota(midiDe(acord + x, 0), t, setze * T.pas * 0.98, "triangle", 0.09 * T.coixi, { atac: 0.15, cua: 0.3 }));
    }
    // Baix
    const b = T.baix[p];
    if (b && b !== ".") {
      let g = acord;
      if (T.caminant) g = acord + [0, 2, 4, 5][Math.floor(p / 4)];
      else if (b === "4") g = acord + 4; else if (b === "7") g = acord + 7; else if (b === "2") g = acord + 2; else if (b === "5") g = acord + 5;
      nota(midiDe(g, -2), tt, setze * (T.caminant ? 3.6 : 1.7), T.baixOna, 0.5, { filtre: 900, pluck: T.baixOna === "sine" ? false : true });
    }
    // Melodia
    const frase = FRASES[Math.floor(compasTotal / 2) % FRASES.length];
    const dins = (compasTotal % 2) * T.pas + p;
    for (const n of frase) if (n.pas === dins) {
      nota(midiDe(n.g + (T.arpegi ? acord : 0), 0) + (T.arrel < 56 ? 12 : 0), tt, setze * n.dur * 0.92, T.ona, T.ona === "sine" || T.ona === "triangle" ? 0.32 : 0.16, { pluck: T.pluck, filtre: T.filtre });
    }
    // Percussió
    if (T.k[p] === "x") cop(t, "k");
    if (T.s[p] === "x") cop(t, "s");
    if (T.h[p] === "x") cop(tt, "h");
    if (T.palmes && T.palmes[p] === "x") cop(t, "p");
    return setze;
  }
  function bucle() {
    while (properTemps < ctx.currentTime + 0.12) {
      properTemps += programaPas(pasActual, properTemps);
      pasActual++;
    }
  }

  const Musica = {
    tema: nomJoc,
    sona() { return sonant; },
    engega() {
      if (!activa()) return;
      prepara();
      if (!ctx || sonant) return;
      if (ctx.state === "suspended") ctx.resume();
      sonant = true;
      mestre.gain.cancelScheduledValues(ctx.currentTime);
      mestre.gain.setValueAtTime(0, ctx.currentTime);
      mestre.gain.linearRampToValueAtTime(0.11 * (T.volum || 1), ctx.currentTime + 0.8);
      properTemps = ctx.currentTime + 0.05;
      rellotge = setInterval(bucle, 25);
      pinta();
    },
    atura() {
      if (!sonant) return;
      sonant = false;
      clearInterval(rellotge);
      if (ctx) { mestre.gain.cancelScheduledValues(ctx.currentTime); mestre.gain.setValueAtTime(mestre.gain.value, ctx.currentTime); mestre.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3); }
      pinta();
    },
    commuta() {
      if (esAlumneEnDirecte()) return;
      const ara = !activa();
      try { localStorage.setItem(CLAU, ara ? "1" : "0"); } catch (e) {}
      ara ? Musica.engega() : Musica.atura();
      pinta();
    },
    // Per fer pujar la tensió (p. ex. quan queda poc temps): 1 = normal
    accelera(f) { factor = Math.max(0.5, Math.min(2, f || 1)); }
  };

  let boto = null;
  function pinta() {
    if (!boto) return;
    boto.hidden = esAlumneEnDirecte();
    const on = activa();
    boto.textContent = on ? "🔊" : "🔇";
    boto.title = on ? "Apaga la música" : "Engega la música";
    boto.setAttribute("aria-pressed", on ? "true" : "false");
  }
  function posaBoto() {
    boto = document.createElement("button");
    boto.type = "button";
    boto.id = "jocs-musica";
    boto.setAttribute("aria-label", "Música");
    boto.setAttribute("data-no-directe", "");
    boto.addEventListener("click", (e) => { e.stopPropagation(); Musica.commuta(); });
    // A la capçalera, al costat de «Mode professor» (o de «← Jocs»), per no tapar res del joc.
    const cap = document.querySelector("header");
    const despres = document.getElementById("drProfe") || (cap && cap.querySelector(".tornar"));
    if (despres) despres.insertAdjacentElement("afterend", boto);
    else if (cap) cap.appendChild(boto);
    else { boto.classList.add("jm-flota"); document.body.appendChild(boto); }
    const est = document.createElement("style");
    est.textContent = "#jocs-musica{font:inherit;font-size:.95rem;line-height:1;background:#fff;border:1px solid #e3e1db;border-radius:999px;padding:3px 9px;cursor:pointer;margin-left:6px;white-space:nowrap}#jocs-musica:hover{border-color:#b4462c}#jocs-musica[hidden]{display:none}#jocs-musica.jm-flota{position:fixed;right:12px;top:12px;z-index:40}@media print{#jocs-musica{display:none}}";
    document.head.appendChild(est);
    pinta();
    new MutationObserver(() => { if (esAlumneEnDirecte()) Musica.atura(); pinta(); }).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }
  // Els navegadors només deixen sonar àudio després d'un gest de l'usuari.
  const primerGest = () => { if (activa()) Musica.engega(); };
  ["pointerdown", "keydown", "touchstart"].forEach((ev) => document.addEventListener(ev, primerGest, { once: true, passive: true }));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (sonant) { Musica.atura(); Musica._pausa = true; } }
    else if (Musica._pausa && activa()) { Musica._pausa = false; Musica.engega(); }
  });
  window.Musica = Musica;
  // Després que directe.js hagi posat el botó del mode professor.
  const posa = () => setTimeout(posaBoto, 0);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", posa); else posa();
})();
