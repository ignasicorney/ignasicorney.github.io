// =============================================================================
// Motor d'escacs: regles completes (enroc, captura al pas, promoció, escac i mat,
// ofegat, 50 jugades, triple repetició, material insuficient) i un rival d'ordinador
// (cerca alfa-beta amb taules de posició). Sense dependències.
// Caselles 0..63: a8 = 0, h8 = 7, a1 = 56, h1 = 63. Peces: "PNBRQK" blanques, "pnbrqk" negres.
// =============================================================================
(function (arrel) {
  "use strict";
  const FILES = "abcdefgh";
  const nomCas = (i) => FILES[i & 7] + (8 - (i >> 3));
  const casDe = (s) => FILES.indexOf(s[0]) + (8 - Number(s[1])) * 8;
  const blanca = (p) => p && p === p.toUpperCase();
  const colorDe = (p) => (p ? (blanca(p) ? "w" : "b") : null);
  const DIRS = { n: [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
  DIRS.q = DIRS.b.concat(DIRS.r); DIRS.k = DIRS.q;
  const INICI = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

  function Partida(fen) {
    this.carrega(fen || INICI);
  }
  Partida.prototype.carrega = function (fen) {
    const [pos, torn, enr, pas, mig, num] = fen.split(/\s+/);
    this.t = Array(64).fill(null);
    let i = 0;
    for (const c of pos) {
      if (c === "/") continue;
      if (/\d/.test(c)) i += Number(c); else this.t[i++] = c;
    }
    this.torn = torn || "w";
    this.enroc = enr && enr !== "-" ? enr : "";
    this.pas = pas && pas !== "-" ? casDe(pas) : -1;
    this.mig = Number(mig) || 0;
    this.num = Number(num) || 1;
    this.hist = [];
    this.posicions = [this.clauPos()];
  };
  Partida.prototype.fen = function () {
    let s = "";
    for (let r = 0; r < 8; r++) {
      let buit = 0;
      for (let c = 0; c < 8; c++) {
        const p = this.t[r * 8 + c];
        if (!p) buit++; else { if (buit) s += buit; buit = 0; s += p; }
      }
      if (buit) s += buit;
      if (r < 7) s += "/";
    }
    return s + " " + this.torn + " " + (this.enroc || "-") + " " + (this.pas >= 0 ? nomCas(this.pas) : "-") + " " + this.mig + " " + this.num;
  };
  Partida.prototype.clauPos = function () { return this.fen().split(" ").slice(0, 4).join(" "); };

  // ¿La casella i està atacada pel color c?
  Partida.prototype.atacada = function (i, c) {
    const t = this.t, f = i & 7, r = i >> 3;
    const meu = (p, tipus) => p && colorDe(p) === c && p.toLowerCase() === tipus;
    // peons
    const dr = c === "w" ? 1 : -1; // un peó blanc que ataca i és a la fila de sota (r+1)
    for (const df of [-1, 1]) { const ff = f + df, rr = r + dr; if (ff >= 0 && ff < 8 && rr >= 0 && rr < 8 && meu(t[rr * 8 + ff], "p")) return true; }
    for (const [df, drr] of DIRS.n) { const ff = f + df, rr = r + drr; if (ff >= 0 && ff < 8 && rr >= 0 && rr < 8 && meu(t[rr * 8 + ff], "n")) return true; }
    for (const [df, drr] of DIRS.k) { const ff = f + df, rr = r + drr; if (ff >= 0 && ff < 8 && rr >= 0 && rr < 8 && meu(t[rr * 8 + ff], "k")) return true; }
    for (const [df, drr] of DIRS.q) {
      const diag = df && drr;
      let ff = f + df, rr = r + drr;
      while (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) {
        const p = t[rr * 8 + ff];
        if (p) { if (colorDe(p) === c) { const k = p.toLowerCase(); if (k === "q" || (diag ? k === "b" : k === "r")) return true; } break; }
        ff += df; rr += drr;
      }
    }
    return false;
  };
  Partida.prototype.rei = function (c) { const k = c === "w" ? "K" : "k"; return this.t.indexOf(k); };
  Partida.prototype.escac = function (c) { c = c || this.torn; const k = this.rei(c); return k >= 0 && this.atacada(k, c === "w" ? "b" : "w"); };

  // Jugades pseudolegals: { de, a, p (peça), x (capturada), pr (promoció), en (enroc: "K"/"Q"), ep (al pas) }
  Partida.prototype.pseudo = function () {
    const t = this.t, c = this.torn, v = [];
    const afegeix = (de, a, extra) => {
      const p = t[de], m = Object.assign({ de, a, p, x: t[a] }, extra || {});
      if (p.toLowerCase() === "p" && (a >> 3 === 0 || a >> 3 === 7)) { for (const pr of "qrbn") v.push(Object.assign({}, m, { pr: c === "w" ? pr.toUpperCase() : pr })); }
      else v.push(m);
    };
    for (let i = 0; i < 64; i++) {
      const p = t[i];
      if (!p || colorDe(p) !== c) continue;
      const k = p.toLowerCase(), f = i & 7, r = i >> 3;
      if (k === "p") {
        const d = c === "w" ? -1 : 1, ini = c === "w" ? 6 : 1, u = i + 8 * d;
        if (u >= 0 && u < 64 && !t[u]) { afegeix(i, u); if (r === ini && !t[u + 8 * d]) afegeix(i, u + 8 * d, { doble: true }); }
        for (const df of [-1, 1]) {
          const ff = f + df, rr = r + d; if (ff < 0 || ff > 7 || rr < 0 || rr > 7) continue;
          const a = rr * 8 + ff;
          if (t[a] && colorDe(t[a]) !== c) afegeix(i, a);
          else if (a === this.pas) v.push({ de: i, a, p, x: c === "w" ? "p" : "P", ep: true });
        }
      } else {
        const llisca = k === "b" || k === "r" || k === "q";
        for (const [df, drr] of DIRS[k]) {
          let ff = f + df, rr = r + drr;
          while (ff >= 0 && ff < 8 && rr >= 0 && rr < 8) {
            const a = rr * 8 + ff;
            if (t[a]) { if (colorDe(t[a]) !== c) afegeix(i, a); break; }
            afegeix(i, a);
            if (!llisca) break;
            ff += df; rr += drr;
          }
        }
        if (k === "k") {
          const contra = c === "w" ? "b" : "w", fila = c === "w" ? 56 : 0;
          if (i === fila + 4 && !this.atacada(i, contra)) {
            const dret = c === "w" ? "K" : "k", llarg = c === "w" ? "Q" : "q";
            if (this.enroc.includes(dret) && !t[fila + 5] && !t[fila + 6] && t[fila + 7] === (c === "w" ? "R" : "r") && !this.atacada(fila + 5, contra) && !this.atacada(fila + 6, contra)) v.push({ de: i, a: fila + 6, p, x: null, en: "K" });
            if (this.enroc.includes(llarg) && !t[fila + 3] && !t[fila + 2] && !t[fila + 1] && t[fila] === (c === "w" ? "R" : "r") && !this.atacada(fila + 3, contra) && !this.atacada(fila + 2, contra)) v.push({ de: i, a: fila + 2, p, x: null, en: "Q" });
          }
        }
      }
    }
    return v;
  };
  Partida.prototype.fes = function (m) {
    const t = this.t, c = this.torn;
    const desfer = { m, enroc: this.enroc, pas: this.pas, mig: this.mig, num: this.num, cap: t[m.a] };
    t[m.a] = m.pr || m.p; t[m.de] = null;
    if (m.ep) { const capt = m.a + (c === "w" ? 8 : -8); desfer.epCas = capt; t[capt] = null; }
    if (m.en) { const fila = c === "w" ? 56 : 0; if (m.en === "K") { t[fila + 5] = t[fila + 7]; t[fila + 7] = null; } else { t[fila + 3] = t[fila]; t[fila] = null; } }
    // drets d'enroc
    const treu = (s) => { this.enroc = this.enroc.replace(s, ""); };
    if (m.p === "K") { treu("K"); treu("Q"); } if (m.p === "k") { treu("k"); treu("q"); }
    if (m.de === 63 || m.a === 63) treu("K"); if (m.de === 56 || m.a === 56) treu("Q");
    if (m.de === 7 || m.a === 7) treu("k"); if (m.de === 0 || m.a === 0) treu("q");
    this.pas = m.doble ? (m.de + m.a) / 2 : -1;
    this.mig = m.p.toLowerCase() === "p" || m.x ? 0 : this.mig + 1;
    if (c === "b") this.num++;
    this.torn = c === "w" ? "b" : "w";
    this.hist.push(desfer);
  };
  Partida.prototype.desfes = function () {
    const d = this.hist.pop(); if (!d) return;
    const m = d.m, t = this.t;
    this.torn = this.torn === "w" ? "b" : "w";
    const c = this.torn;
    t[m.de] = m.p; t[m.a] = d.cap;
    if (m.ep) t[d.epCas] = c === "w" ? "p" : "P";
    if (m.en) { const fila = c === "w" ? 56 : 0; if (m.en === "K") { t[fila + 7] = t[fila + 5]; t[fila + 5] = null; } else { t[fila] = t[fila + 3]; t[fila + 3] = null; } }
    this.enroc = d.enroc; this.pas = d.pas; this.mig = d.mig; this.num = d.num;
  };
  Partida.prototype.jugades = function () {
    const c = this.torn, v = [];
    for (const m of this.pseudo()) { this.fes(m); if (!this.escac(c)) v.push(m); this.desfes(); }
    return v;
  };
  // Juga una jugada en format «e2e4» o «e7e8q» si és legal. Retorna la jugada (amb notació) o null.
  Partida.prototype.juga = function (uci) {
    const de = casDe(uci.slice(0, 2)), a = casDe(uci.slice(2, 4)), pr = uci[4];
    const legals = this.jugades();
    const m = legals.find((x) => x.de === de && x.a === a && (!x.pr || x.pr.toLowerCase() === (pr || "q")));
    if (!m) return null;
    const san = this.notacio(m, legals);
    this.fes(m);
    const fi = this.estat();
    const s = san + (fi.mat ? "#" : this.escac() ? "+" : "");
    this.posicions.push(this.clauPos());
    m.san = s; m.uci = uci.slice(0, 4) + (m.pr ? m.pr.toLowerCase() : "");
    return m;
  };
  // Notació algebraica catalana: R rei, D dama, T torre, A alfil, C cavall.
  const LLETRA = { k: "R", q: "D", r: "T", b: "A", n: "C" };
  Partida.prototype.notacio = function (m, legals) {
    if (m.en) return m.en === "K" ? "O-O" : "O-O-O";
    const k = m.p.toLowerCase();
    let s = "";
    if (k === "p") { if (m.x) s = FILES[m.de & 7] + "x"; s += nomCas(m.a); if (m.pr) s += "=" + LLETRA[m.pr.toLowerCase()]; return s; }
    s = LLETRA[k];
    const altres = legals.filter((x) => x.p === m.p && x.a === m.a && x.de !== m.de);
    if (altres.length) {
      const mateixaCol = altres.some((x) => (x.de & 7) === (m.de & 7)), mateixaFila = altres.some((x) => x.de >> 3 === m.de >> 3);
      if (!mateixaCol) s += FILES[m.de & 7]; else if (!mateixaFila) s += 8 - (m.de >> 3); else s += nomCas(m.de);
    }
    return s + (m.x ? "x" : "") + nomCas(m.a);
  };
  Partida.prototype.materialInsuficient = function () {
    const p = this.t.filter((x) => x && x.toLowerCase() !== "k");
    if (!p.length) return true;
    if (p.length === 1 && "nNbB".includes(p[0])) return true;
    if (p.every((x) => x.toLowerCase() === "b")) {
      const colors = new Set(); this.t.forEach((x, i) => { if (x && x.toLowerCase() === "b") colors.add(((i >> 3) + (i & 7)) % 2); });
      return colors.size === 1;
    }
    return false;
  };
  // { fi, mat, ofegat, guanya: "w"/"b"/null, motiu }
  Partida.prototype.estat = function () {
    const legals = this.jugades();
    if (!legals.length) {
      if (this.escac()) return { fi: true, mat: true, guanya: this.torn === "w" ? "b" : "w", motiu: "Escac i mat" };
      return { fi: true, ofegat: true, guanya: null, motiu: "Rei ofegat: taules" };
    }
    if (this.mig >= 100) return { fi: true, guanya: null, motiu: "Taules per la regla de les 50 jugades" };
    if (this.materialInsuficient()) return { fi: true, guanya: null, motiu: "Taules per material insuficient" };
    const ara = this.clauPos();
    if (this.posicions.filter((x) => x === ara).length >= 3) return { fi: true, guanya: null, motiu: "Taules per triple repetició" };
    return { fi: false };
  };

  // ------------------------------------------------------------------ rival
  const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  // Taules de posició (per a les blanques, a8 = 0)
  const PST = {
    p: [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
    n: [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
    b: [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
    r: [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
    q: [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
    k: [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
    kf: [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50]
  };
  Partida.prototype.avalua = function () {
    let s = 0, dames = 0, menors = 0;
    for (const p of this.t) if (p) { const k = p.toLowerCase(); if (k === "q") dames++; else if (k !== "p" && k !== "k") menors++; }
    const finals = dames === 0 || (dames <= 2 && menors <= 2);
    for (let i = 0; i < 64; i++) {
      const p = this.t[i]; if (!p) continue;
      const k = p.toLowerCase(), w = blanca(p), idx = w ? i : (7 - (i >> 3)) * 8 + (i & 7);
      const v = VAL[k] + (k === "k" && finals ? PST.kf : PST[k])[idx];
      s += w ? v : -v;
    }
    return this.torn === "w" ? s : -s;
  };
  function ordena(v) { return v.sort((a, b) => (b.x ? 10 * VAL[b.x.toLowerCase()] - VAL[b.p.toLowerCase()] : 0) + (b.pr ? 800 : 0) - ((a.x ? 10 * VAL[a.x.toLowerCase()] - VAL[a.p.toLowerCase()] : 0) + (a.pr ? 800 : 0))); }
  Partida.prototype.quiesc = function (alfa, beta, prof) {
    const est = this.avalua();
    if (est >= beta) return beta;
    if (est > alfa) alfa = est;
    if (prof <= 0) return alfa;
    const c = this.torn;
    for (const m of ordena(this.pseudo().filter((x) => x.x || x.pr))) {
      this.fes(m);
      if (!this.escac(c)) { const v = -this.quiesc(-beta, -alfa, prof - 1); this.desfes(); if (v >= beta) return beta; if (v > alfa) alfa = v; } else this.desfes();
    }
    return alfa;
  };
  Partida.prototype.cerca = function (prof, alfa, beta, ply, limit) {
    if (limit.nodes++ > limit.max) limit.tall = true;
    if (prof <= 0) return this.quiesc(alfa, beta, 4);
    const c = this.torn;
    let alguna = false;
    for (const m of ordena(this.pseudo())) {
      this.fes(m);
      if (this.escac(c)) { this.desfes(); continue; }
      alguna = true;
      const v = -this.cerca(prof - 1, -beta, -alfa, ply + 1, limit);
      this.desfes();
      if (v >= beta) return beta;
      if (v > alfa) alfa = v;
      if (limit.tall) break;
    }
    if (!alguna) return this.escac(c) ? -100000 + ply : 0;
    return alfa;
  };
  // nivell 1 (principiant) … 4 (difícil). Retorna la jugada en format «e2e4».
  Partida.prototype.rival = function (nivell) {
    const legals = this.jugades(); if (!legals.length) return null;
    const prof = [1, 1, 2, 3, 4][nivell] || 2;
    const soroll = [0, 160, 40, 10, 0][nivell] || 0;
    const limit = { nodes: 0, max: nivell >= 4 ? 220000 : 90000, tall: false };
    let millor = null, mv = -Infinity;
    for (const m of ordena(legals.slice())) {
      this.fes(m);
      // les repeticions i les taules: les evita si va guanyant
      let v = -this.cerca(prof - 1, -Infinity, Infinity, 1, limit);
      this.desfes();
      v += soroll ? Math.random() * soroll : 0;
      if (nivell === 1 && Math.random() < 0.25) v = Math.random() * 400 - 200;
      if (v > mv) { mv = v; millor = m; }
    }
    return nomCas(millor.de) + nomCas(millor.a) + (millor.pr ? millor.pr.toLowerCase() : "");
  };

  Partida.prototype.perft = function (d) {
    if (!d) return 1;
    let n = 0;
    for (const m of this.jugades()) { this.fes(m); n += this.perft(d - 1); this.desfes(); }
    return n;
  };

  const Escacs = { Partida, nomCas, casDe, colorDe, INICI };
  if (typeof module !== "undefined" && module.exports) module.exports = Escacs; else arrel.Escacs = Escacs;
})(typeof window !== "undefined" ? window : globalThis);
