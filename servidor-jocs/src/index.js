// =============================================================================
// SERVIDOR DELS JOCS — ignasicorney.github.io/jocs
//
// Worker de Cloudflare amb dos Durable Objects:
//   · Registre: classes (amb la llista d'alumnes), tasques i resultats.
//   · Sala: una partida en directe (estil Kahoot!) per codi, amb WebSockets.
// El professorat s'identifica amb la clau PROFE_CLAU (secret del Worker).
// =============================================================================

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Profe",
  "Access-Control-Max-Age": "86400"
};
const json = (dades, estat = 200) => new Response(JSON.stringify(dades), { status: estat, headers: { "Content-Type": "application/json; charset=utf-8", ...CORS } });
const error = (missatge, estat = 400) => json({ error: missatge }, estat);
const textNet = (s, max = 80) => String(s == null ? "" : s).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
const codiNou = (n) => { let s = ""; const v = crypto.getRandomValues(new Uint8Array(n)); for (const x of v) s += String(x % 10); return s; };

function esProfe(req, env) {
  const clau = req.headers.get("X-Profe") || new URL(req.url).searchParams.get("clau") || "";
  return !!env.PROFE_CLAU && clau.length > 0 && clau === env.PROFE_CLAU;
}

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    const url = new URL(req.url);
    const p = url.pathname.replace(/\/+$/, "");
    try {
      if (p === "" || p === "/") return json({ ok: true, servei: "jocs" });
      if (p === "/api/profe") return esProfe(req, env) ? json({ ok: true }) : error("Clau incorrecta", 401);

      // --- sales en directe
      if (p === "/api/sala" && req.method === "POST") {
        if (!esProfe(req, env)) return error("Clau incorrecta", 401);
        const cos = await req.json();
        for (let intent = 0; intent < 8; intent++) {
          const codi = codiNou(6);
          const sala = env.SALA.get(env.SALA.idFromName(codi));
          const r = await sala.fetch("https://sala/crea", { method: "POST", body: JSON.stringify({ ...cos, codi }) });
          if (r.status === 200) return json({ codi });
        }
        return error("No s'ha pogut crear la sala", 500);
      }
      const mSala = p.match(/^\/ws\/sala\/(\d{6})$/);
      if (mSala) {
        if (req.headers.get("Upgrade") !== "websocket") return error("Cal WebSocket", 426);
        const rol = url.searchParams.get("rol") === "profe" ? "profe" : "alumne";
        if (rol === "profe" && !esProfe(req, env)) return error("Clau incorrecta", 401);
        const sala = env.SALA.get(env.SALA.idFromName(mSala[1]));
        return sala.fetch(req);
      }

      // --- registre (classes, tasques, resultats)
      if (p.startsWith("/api/")) {
        const reg = env.REGISTRE.get(env.REGISTRE.idFromName("registre"));
        const r = await reg.fetch(new Request("https://registre" + p + url.search, {
          method: req.method,
          headers: { "Content-Type": "application/json", "X-Es-Profe": esProfe(req, env) ? "1" : "0" },
          body: req.method === "GET" || req.method === "HEAD" ? undefined : await req.text()
        }));
        return new Response(r.body, { status: r.status, headers: { "Content-Type": "application/json; charset=utf-8", ...CORS } });
      }
      return error("No trobat", 404);
    } catch (e) {
      return error("Error del servidor: " + (e && e.message ? e.message : e), 500);
    }
  }
};

// =============================================================================
// REGISTRE
// =============================================================================
export class Registre {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS classes (codi TEXT PRIMARY KEY, nom TEXT NOT NULL, alumnes TEXT NOT NULL, creat INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS tasques (codi TEXT PRIMARY KEY, classe TEXT NOT NULL, titol TEXT, joc TEXT, tema TEXT NOT NULL, nivell INTEGER NOT NULL, n INTEGER NOT NULL, fins TEXT, creat INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS resultats (id INTEGER PRIMARY KEY AUTOINCREMENT, classe TEXT NOT NULL, alumne TEXT NOT NULL, joc TEXT NOT NULL, tema TEXT, nivell INTEGER, encerts INTEGER, total INTEGER, punts INTEGER, tasca TEXT, detall TEXT, quan INTEGER NOT NULL)`);
    this.sql.exec(`CREATE INDEX IF NOT EXISTS r_classe ON resultats (classe, quan)`);
  }
  files(cursor) { return [...cursor]; }
  classe(codi) { const r = this.files(this.sql.exec("SELECT * FROM classes WHERE codi = ?", codi)); return r[0] ? { ...r[0], alumnes: JSON.parse(r[0].alumnes) } : null; }

  async fetch(req) {
    const url = new URL(req.url);
    const p = url.pathname;
    const profe = req.headers.get("X-Es-Profe") === "1";
    const cos = req.method === "GET" ? {} : await req.json().catch(() => ({}));
    const nomesProfe = () => error("Clau incorrecta", 401);

    // Classes
    if (p === "/api/classes" && req.method === "GET") {
      if (!profe) return nomesProfe();
      return json(this.files(this.sql.exec("SELECT * FROM classes ORDER BY nom")).map((c) => ({ ...c, alumnes: JSON.parse(c.alumnes) })));
    }
    if (p === "/api/classe" && req.method === "POST") {
      if (!profe) return nomesProfe();
      const nom = textNet(cos.nom, 60);
      const alumnes = [...new Set((cos.alumnes || []).map((a) => textNet(a, 80)).filter(Boolean))];
      if (!nom) return error("Falta el nom de la classe");
      let codi;
      do { codi = codiNou(4); } while (this.classe(codi));
      this.sql.exec("INSERT INTO classes (codi, nom, alumnes, creat) VALUES (?, ?, ?, ?)", codi, nom, JSON.stringify(alumnes), Date.now());
      return json({ codi, nom, alumnes });
    }
    let m = p.match(/^\/api\/classe\/(\d{4})$/);
    if (m) {
      const c = this.classe(m[1]);
      if (!c) return error("No hi ha cap classe amb aquest codi", 404);
      if (req.method === "GET") return json({ codi: c.codi, nom: c.nom, alumnes: c.alumnes });
      if (!profe) return nomesProfe();
      if (req.method === "PUT") {
        const nom = textNet(cos.nom || c.nom, 60);
        const alumnes = [...new Set((cos.alumnes || c.alumnes).map((a) => textNet(a, 80)).filter(Boolean))];
        this.sql.exec("UPDATE classes SET nom = ?, alumnes = ? WHERE codi = ?", nom, JSON.stringify(alumnes), c.codi);
        return json({ codi: c.codi, nom, alumnes });
      }
      if (req.method === "DELETE") {
        this.sql.exec("DELETE FROM classes WHERE codi = ?", c.codi);
        this.sql.exec("DELETE FROM tasques WHERE classe = ?", c.codi);
        this.sql.exec("DELETE FROM resultats WHERE classe = ?", c.codi);
        return json({ ok: true });
      }
    }

    // Tasques
    if (p === "/api/tasca" && req.method === "POST") {
      if (!profe) return nomesProfe();
      if (!this.classe(String(cos.classe))) return error("Classe desconeguda");
      let codi;
      do { codi = codiNou(5); } while (this.files(this.sql.exec("SELECT codi FROM tasques WHERE codi = ?", codi)).length);
      const t = { codi, classe: String(cos.classe), titol: textNet(cos.titol, 120), joc: textNet(cos.joc || "preguntes", 30), tema: textNet(cos.tema, 60), nivell: Math.max(0, Math.min(9, Number(cos.nivell) || 0)), n: Math.max(3, Math.min(40, Number(cos.n) || 10)), fins: textNet(cos.fins, 10) };
      if (!t.tema) return error("Falta el tema");
      this.sql.exec("INSERT INTO tasques (codi, classe, titol, joc, tema, nivell, n, fins, creat) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", t.codi, t.classe, t.titol, t.joc, t.tema, t.nivell, t.n, t.fins, Date.now());
      return json(t);
    }
    m = p.match(/^\/api\/tasca\/(\d{5})$/);
    if (m) {
      const t = this.files(this.sql.exec("SELECT * FROM tasques WHERE codi = ?", m[1]))[0];
      if (!t) return error("No hi ha cap tasca amb aquest codi", 404);
      if (req.method === "GET") { const c = this.classe(t.classe); return json({ ...t, classeNom: c ? c.nom : "", alumnes: c ? c.alumnes : [] }); }
      if (req.method === "DELETE") { if (!profe) return nomesProfe(); this.sql.exec("DELETE FROM tasques WHERE codi = ?", t.codi); return json({ ok: true }); }
    }
    if (p === "/api/tasques" && req.method === "GET") {
      if (!profe) return nomesProfe();
      const classe = url.searchParams.get("classe");
      return json(classe ? this.files(this.sql.exec("SELECT * FROM tasques WHERE classe = ? ORDER BY creat DESC", classe)) : this.files(this.sql.exec("SELECT * FROM tasques ORDER BY creat DESC")));
    }

    // Resultats
    if (p === "/api/resultat" && req.method === "POST") {
      const c = this.classe(String(cos.classe));
      if (!c) return error("Classe desconeguda", 404);
      const alumne = textNet(cos.alumne, 80);
      if (!c.alumnes.includes(alumne)) return error("Aquest nom no és a la llista de la classe", 404);
      const n = (x, max) => Math.max(0, Math.min(max, Math.round(Number(x) || 0)));
      this.sql.exec("INSERT INTO resultats (classe, alumne, joc, tema, nivell, encerts, total, punts, tasca, detall, quan) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        c.codi, alumne, textNet(cos.joc, 30) || "joc", textNet(cos.tema, 80), n(cos.nivell, 9), n(cos.encerts, 1000), n(cos.total, 1000), n(cos.punts, 1000000), textNet(cos.tasca, 5) || null, textNet(cos.detall, 2000) || null, Date.now());
      return json({ ok: true });
    }
    if (p === "/api/resultats" && req.method === "GET") {
      if (!profe) return nomesProfe();
      const classe = url.searchParams.get("classe") || "";
      const des = Number(url.searchParams.get("des")) || 0;
      return json(this.files(this.sql.exec("SELECT * FROM resultats WHERE classe = ? AND quan >= ? ORDER BY quan DESC LIMIT 5000", classe, des)));
    }
    if (p === "/api/resultats-sala" && req.method === "POST") {
      // Resultats d'una partida en directe (els envia la Sala, ja validats).
      if (!profe) return nomesProfe();
      const c = this.classe(String(cos.classe));
      if (!c) return json({ ok: false });
      for (const r of cos.resultats || []) {
        if (!c.alumnes.includes(r.alumne)) continue;
        this.sql.exec("INSERT INTO resultats (classe, alumne, joc, tema, nivell, encerts, total, punts, tasca, detall, quan) VALUES (?, ?, 'directe', ?, ?, ?, ?, ?, NULL, ?, ?)",
          c.codi, r.alumne, textNet(cos.tema, 80), Number(cos.nivell) || 0, r.encerts | 0, r.total | 0, r.punts | 0, "Posició " + r.posicio + " de " + cos.resultats.length, Date.now());
      }
      return json({ ok: true });
    }
    return error("No trobat", 404);
  }
}

// =============================================================================
// SALA EN DIRECTE
// =============================================================================
// Estat: { codi, preguntes:[{p,o[],c}], temps, tema, nivell, classe, fase, i, inici, jugadors:{nom:{punts,encerts,ratxa}}, respostes:{nom:{o,ms,punts}} }
// fase: "espera" → "pregunta" → "solucio" → … → "final"
export class Sala {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.est = null;
  }
  async carrega() { if (!this.est) this.est = (await this.ctx.storage.get("est")) || null; return this.est; }
  async desa() { await this.ctx.storage.put("est", this.est); }

  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/crea") {
      if (await this.carrega()) return new Response("ocupada", { status: 409 });
      const cos = await req.json();
      const preguntes = (cos.preguntes || []).slice(0, 60).map((q) => ({ p: textNet(q.p, 400), o: (q.o || []).slice(0, 4).map((x) => textNet(x, 200)), c: Number(q.c) | 0, e: textNet(q.e, 400) }));
      if (!preguntes.length) return new Response("sense preguntes", { status: 400 });
      this.est = { codi: cos.codi, preguntes, temps: Math.max(5, Math.min(120, Number(cos.temps) || 20)), tema: textNet(cos.tema, 80), nivell: Number(cos.nivell) || 0, classe: textNet(cos.classe, 4), alies: cos.alies !== false, fase: "espera", i: -1, inici: 0, jugadors: {}, respostes: {}, creat: Date.now() };
      await this.desa();
      await this.ctx.storage.setAlarm(Date.now() + 6 * 3600 * 1000);   // la sala s'esborra al cap de 6 hores
      return new Response("ok");
    }
    const est = await this.carrega();
    if (!est) return new Response("No hi ha cap partida amb aquest codi", { status: 404 });
    const rol = url.searchParams.get("rol") === "profe" ? "profe" : "alumne";
    const nom = textNet(url.searchParams.get("nom"), 40);
    if (rol === "alumne" && !nom) return new Response("Falta el nom", { status: 400 });
    const av = textNet(url.searchParams.get("av"), 16);
    const al = est.alies ? textNet(url.searchParams.get("al"), 20) : "";
    const parell = new WebSocketPair();
    this.ctx.acceptWebSocket(parell[1], [rol, rol === "alumne" ? "a:" + nom : "profe"]);
    if (rol === "alumne" && !est.jugadors[nom]) {
      if (est.fase === "final") { /* ja s'ha acabat: només mira */ }
      else { est.jugadors[nom] = { punts: 0, encerts: 0, ratxa: 0, av, al }; await this.desa(); }
    } else if (rol === "alumne" && est.jugadors[nom] && (av || al)) {
      if (av) est.jugadors[nom].av = av;
      if (al) est.jugadors[nom].al = al;
      await this.desa();
    }
    queueMicrotask(() => { this.enviaEstat(parell[1], rol, nom); this.avisaProfe(); });
    return new Response(null, { status: 101, webSocket: parell[0] });
  }

  async alarm() { await this.ctx.storage.deleteAll(); this.est = null; for (const ws of this.ctx.getWebSockets()) { try { ws.close(1000, "Sala tancada"); } catch (e) {} } }

  rolDe(ws) { const t = this.ctx.getTags(ws); return { rol: t.includes("profe") ? "profe" : "alumne", nom: (t.find((x) => x.startsWith("a:")) || "a:").slice(2) }; }
  envia(ws, msg) { try { ws.send(JSON.stringify(msg)); } catch (e) {} }

  classificacio() {
    return Object.entries(this.est.jugadors).map(([nom, j]) => ({ nom, av: j.av || "", al: j.al || "", punts: j.punts, encerts: j.encerts, ultim: j.ultim || 0 })).sort((a, b) => b.punts - a.punts || a.nom.localeCompare(b.nom));
  }
  vistaPregunta(perProfe) {
    const q = this.est.preguntes[this.est.i];
    if (!q) return null;
    const v = { n: this.est.i + 1, total: this.est.preguntes.length, p: q.p, o: q.o, temps: this.est.temps, resta: Math.max(0, this.est.temps * 1000 - (Date.now() - this.est.inici)) };
    if (perProfe || this.est.fase !== "pregunta") { v.c = q.c; v.e = q.e; }
    return v;
  }
  enviaEstat(ws, rol, nom) {
    const est = this.est;
    const base = { t: "estat", fase: est.fase, codi: est.codi, tema: est.tema, n: est.preguntes.length, alies: !!est.alies, jugadors: Object.entries(est.jugadors).map(([nom, j]) => ({ nom, av: j.av || "", al: j.al || "" })).sort((a, b) => a.nom.localeCompare(b.nom)) };
    if (rol === "profe") {
      base.pregunta = this.vistaPregunta(true);
      base.respostes = Object.keys(est.respostes).length;
      if (est.fase !== "pregunta") { base.classificacio = this.classificacio(); base.distribucio = this.distribucio(); }
    } else {
      const j = est.jugadors[nom];
      base.jo = j ? { nom, av: j.av || "", al: j.al || "", punts: j.punts, encerts: j.encerts, ratxa: j.ratxa || 0, posicio: this.classificacio().findIndex((x) => x.nom === nom) + 1 } : null;
      if (est.fase === "pregunta" || est.fase === "solucio") {
        base.pregunta = this.vistaPregunta(false);
        const r = est.respostes[nom];
        base.resposta = r ? { o: r.o, punts: est.fase === "solucio" ? r.punts : undefined } : null;
      }
      if (est.fase === "final" || est.fase === "solucio") base.classificacio = this.classificacio().slice(0, est.fase === "final" ? 10 : 3);
    }
    this.envia(ws, base);
  }
  distribucio() { const d = [0, 0, 0, 0]; for (const r of Object.values(this.est.respostes)) if (r.o >= 0 && r.o < 4) d[r.o]++; return d; }
  difon() { for (const ws of this.ctx.getWebSockets()) { const { rol, nom } = this.rolDe(ws); this.enviaEstat(ws, rol, nom); } }
  avisaProfe() { for (const ws of this.ctx.getWebSockets("profe")) this.enviaEstat(ws, "profe", ""); }

  async webSocketMessage(ws, data) {
    const est = await this.carrega();
    if (!est) return;
    let msg; try { msg = JSON.parse(data); } catch (e) { return; }
    const { rol, nom } = this.rolDe(ws);
    if (rol === "alumne") {
      if (msg.t === "resposta" && est.fase === "pregunta" && est.jugadors[nom] && !est.respostes[nom]) {
        const ms = Date.now() - est.inici;
        const limit = est.temps * 1000;
        const o = Number(msg.o);
        const q = est.preguntes[est.i];
        const be = o === q.c && ms <= limit + 1500;
        const punts = be ? Math.round(1000 * (1 - Math.min(ms, limit) / limit / 2)) : 0;
        est.respostes[nom] = { o, ms, punts };
        await this.desa();
        this.envia(ws, { t: "rebuda" });
        this.avisaProfe();
      }
      return;
    }
    // professorat
    if (msg.t === "seguent") {
      if (est.fase === "final") return;
      if (est.i + 1 >= est.preguntes.length) return this.acaba();
      est.i++; est.fase = "pregunta"; est.inici = Date.now(); est.respostes = {};
      await this.desa(); this.difon();
    } else if (msg.t === "revela" && est.fase === "pregunta") {
      const q = est.preguntes[est.i];
      for (const [n, j] of Object.entries(est.jugadors)) {
        const r = est.respostes[n];
        if (r && r.o === q.c) { j.encerts++; j.ratxa++; j.punts += r.punts; j.ultim = r.punts; } else { j.ratxa = 0; j.ultim = 0; }
      }
      est.fase = "solucio";
      await this.desa(); this.difon();
    } else if (msg.t === "acaba") {
      await this.acaba();
    } else if (msg.t === "expulsa" && est.fase === "espera") {
      delete est.jugadors[textNet(msg.nom, 40)];
      await this.desa(); this.difon();
    }
  }
  async acaba() {
    const est = this.est;
    if (est.fase === "final") return;
    est.fase = "final";
    await this.desa();
    this.difon();
    if (est.classe) {
      const cl = this.classificacio();
      const resultats = cl.map((x, k) => ({ alumne: x.nom, punts: x.punts, encerts: x.encerts, total: est.preguntes.length, posicio: k + 1 }));
      const reg = this.env.REGISTRE.get(this.env.REGISTRE.idFromName("registre"));
      await reg.fetch(new Request("https://registre/api/resultats-sala", { method: "POST", headers: { "X-Es-Profe": "1" }, body: JSON.stringify({ classe: est.classe, tema: est.tema, nivell: est.nivell, resultats }) }));
    }
  }
  async webSocketClose(ws) { try { ws.close(); } catch (e) {} const est = await this.carrega(); if (est) this.avisaProfe(); }
  async webSocketError() {}
}
