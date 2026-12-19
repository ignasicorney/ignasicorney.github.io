// =============================================================================
// SERVIDOR DELS JOCS — ignasicorney.github.io/jocs
//
// Worker de Cloudflare amb tres Durable Objects:
//   · Registre: classes (amb la llista d'alumnes), tasques i resultats.
//   · Sala: una partida en directe (estil Kahoot!) per codi, amb WebSockets.
//   · Partida: una partida de Paraules encreuades de 2 a 4 jugadors, cadascú
//     al seu dispositiu, per codi, amb WebSockets.
//   · Cursa: qualsevol dels altres jocs en directe (Rosco, Connexions, Mapa…):
//     tots els alumnes juguen la mateixa partida alhora i es veu la classificació.
// El professorat s'identifica amb la clau PROFE_CLAU (secret del Worker).
// =============================================================================

import { definicio } from "./definicions.js";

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
  async fetch(req, env, ctx) {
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

      // --- curses en directe (Rosco, Connexions, Mapa… cadascú al seu portàtil)
      if (p === "/api/cursa" && req.method === "POST") {
        let cos = await req.text();
        if (cos.length > 400000) return error("La partida és massa gran");
        // 06.12.2026: sense classe, qualsevol pot crear-ne una per jugar amb qui vulgui (a casa, amb amics);
        // qui la crea també hi juga i rep una clau d'amfitrió per començar-la i acabar-la.
        let amf = "";
        if (!esProfe(req, env)) {
          let o; try { o = JSON.parse(cos); } catch (e) { return error("Dades incorrectes"); }
          if (!o || o.classe) return error("Clau incorrecta", 401);
          amf = [...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, "0")).join("");
          o.amf = amf; cos = JSON.stringify(o);
        }
        for (let intent = 0; intent < 8; intent++) {
          const codi = codiNou(6);
          const cursa = env.CURSA.get(env.CURSA.idFromName(codi));
          const r = await cursa.fetch("https://cursa/crea?codi=" + codi, { method: "POST", body: cos });
          if (r.status === 200) return json(amf ? { codi, amf } : { codi });
          if (r.status === 400) return error(await r.text());
        }
        return error("No s'ha pogut crear la sala", 500);
      }
      const mInfo = p.match(/^\/api\/cursa\/(\d{6})$/);
      if (mInfo) return env.CURSA.get(env.CURSA.idFromName(mInfo[1])).fetch("https://cursa/info");
      const mCursa = p.match(/^\/ws\/cursa\/(\d{6})$/);
      if (mCursa) {
        if (req.headers.get("Upgrade") !== "websocket") return error("Cal WebSocket", 426);
        if (url.searchParams.get("rol") === "profe" && !esProfe(req, env)) return error("Clau incorrecta", 401);
        return env.CURSA.get(env.CURSA.idFromName(mCursa[1])).fetch(req);
      }

      // --- clau pública per als avisos al mòbil
      if (p === "/api/vapid") { const v = await clausVapid(env); return json({ pub: v.pub }); }

      // --- paraules encreuades en línia (no cal clau: les crea qualsevol jugador)
      if (p === "/api/scrabble" && req.method === "POST") {
        const cos = await req.json().catch(() => ({}));
        for (let intent = 0; intent < 8; intent++) {
          const codi = codiNou(6);
          const partida = env.PARTIDA.get(env.PARTIDA.idFromName("scr:" + codi));
          const r = await partida.fetch("https://partida/crea", { method: "POST", body: JSON.stringify({ ...cos, codi }) });
          if (r.status === 200) {
            // 19.12.2026: índex de partides perquè el professor les pugui seguir
            try { await env.PARTIDA.get(env.PARTIDA.idFromName("scr-index")).fetch("https://partida/idx-afegeix", { method: "POST", body: JSON.stringify({ codi }) }); } catch (e) {}
            return json({ codi });
          }
          if (r.status === 400) return error(await r.text());
        }
        return error("No s'ha pogut crear la partida", 500);
      }
      // 19.12.2026: el professor segueix les partides de Paraules encreuades dels darrers dos dies
      if (p === "/api/scrabble/actives") {
        if (!esProfe(req, env)) return error("Clau incorrecta", 401);
        const codis = await (await env.PARTIDA.get(env.PARTIDA.idFromName("scr-index")).fetch("https://partida/idx-llista")).json();
        const llista = await Promise.all(codis.map(async (c) => { try { const r = await env.PARTIDA.get(env.PARTIDA.idFromName("scr:" + c)).fetch("https://partida/resum"); return r.ok ? await r.json() : null; } catch (e) { return null; } }));
        return json({ partides: llista.filter(Boolean).sort((a, b) => (b.mogut || 0) - (a.mogut || 0)) });
      }
      const mScr = p.match(/^\/ws\/scrabble\/(\d{6})$/);
      if (mScr) {
        if (req.headers.get("Upgrade") !== "websocket") return error("Cal WebSocket", 426);
        const partida = env.PARTIDA.get(env.PARTIDA.idFromName("scr:" + mScr[1]));
        return partida.fetch(req);
      }

      // --- definicions de les paraules (Paraules encreuades)
      if (p === "/api/definicio" && req.method === "GET") return definicio(url, ctx);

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
    // 06.12.2026: identificació amb el correu de l'institut (codi de 6 xifres que arriba al correu)
    try { this.sql.exec(`ALTER TABLE classes ADD COLUMN correus TEXT`); } catch (e) {}
    this.sql.exec(`CREATE TABLE IF NOT EXISTS codis (correu TEXT PRIMARY KEY, codi TEXT NOT NULL, caduca INTEGER NOT NULL, intents INTEGER NOT NULL, enviats TEXT NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS tokens (token TEXT PRIMARY KEY, correu TEXT NOT NULL, creat INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS config (clau TEXT PRIMARY KEY, valor TEXT NOT NULL)`);
    // 13.12.2026: preguntes ja vistes per cada alumne (correu) i joc, compartides entre dispositius
    this.sql.exec(`CREATE TABLE IF NOT EXISTS vistes (correu TEXT NOT NULL, joc TEXT NOT NULL, claus TEXT NOT NULL, quan INTEGER NOT NULL, PRIMARY KEY (correu, joc))`);
  }
  files(cursor) { return [...cursor]; }
  classe(codi) { const r = this.files(this.sql.exec("SELECT * FROM classes WHERE codi = ?", codi)); return r[0] ? { ...r[0], alumnes: JSON.parse(r[0].alumnes), correus: JSON.parse(r[0].correus || "{}") } : null; }
  // Les classes on surt aquest correu: [{ codi, nom, alumne }]
  classesDe(correu) {
    const c = String(correu || "").trim().toLowerCase(), out = [];
    if (!c) return out;
    for (const r of this.files(this.sql.exec("SELECT codi, nom, alumnes, correus FROM classes ORDER BY creat DESC"))) {
      const m = JSON.parse(r.correus || "{}"), al = JSON.parse(r.alumnes);
      for (const [nom, co] of Object.entries(m)) if (String(co).toLowerCase() === c && al.includes(nom)) out.push({ codi: r.codi, nom: r.nom, alumne: nom });
    }
    return out;
  }
  qui(token) {
    const t = this.files(this.sql.exec("SELECT correu FROM tokens WHERE token = ?", String(token || "")))[0];
    return t ? { correu: t.correu, classes: this.classesDe(t.correu) } : null;
  }
  config(clau) { const r = this.files(this.sql.exec("SELECT valor FROM config WHERE clau = ?", clau))[0]; return r ? JSON.parse(r.valor) : null; }
  netCorreus(cos, alumnes) {
    const m = {};
    for (const [nom, co] of Object.entries(cos || {})) { const c = String(co || "").trim().toLowerCase(); if (alumnes.includes(nom) && /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(c)) m[nom] = c; }
    return m;
  }

  async fetch(req) {
    const url = new URL(req.url);
    const p = url.pathname;
    const profe = req.headers.get("X-Es-Profe") === "1";
    const cos = req.method === "GET" ? {} : await req.json().catch(() => ({}));
    const nomesProfe = () => error("Clau incorrecta", 401);

    // Classes
    if (p === "/api/classes" && req.method === "GET") {
      if (!profe) return nomesProfe();
      return json(this.files(this.sql.exec("SELECT * FROM classes ORDER BY nom")).map((c) => ({ ...c, alumnes: JSON.parse(c.alumnes), correus: JSON.parse(c.correus || "{}") })));
    }
    if (p === "/api/classe" && req.method === "POST") {
      if (!profe) return nomesProfe();
      const nom = textNet(cos.nom, 60);
      const alumnes = [...new Set((cos.alumnes || []).map((a) => textNet(a, 80)).filter(Boolean))];
      if (!nom) return error("Falta el nom de la classe");
      let codi;
      do { codi = codiNou(4); } while (this.classe(codi));
      const correus = this.netCorreus(cos.correus, alumnes);
      this.sql.exec("INSERT INTO classes (codi, nom, alumnes, creat, correus) VALUES (?, ?, ?, ?, ?)", codi, nom, JSON.stringify(alumnes), Date.now(), JSON.stringify(correus));
      return json({ codi, nom, alumnes, correus });
    }
    let m = p.match(/^\/api\/classe\/(\d{4})$/);
    if (m) {
      const c = this.classe(m[1]);
      if (!c) return error("No hi ha cap classe amb aquest codi", 404);
      if (req.method === "GET") return json({ codi: c.codi, nom: c.nom, alumnes: c.alumnes, ambCorreu: Object.keys(c.correus).length > 0 });
      if (!profe) return nomesProfe();
      if (req.method === "PUT") {
        const nom = textNet(cos.nom || c.nom, 60);
        const alumnes = [...new Set((cos.alumnes || c.alumnes).map((a) => textNet(a, 80)).filter(Boolean))];
        const correus = this.netCorreus(cos.correus !== undefined ? cos.correus : c.correus, alumnes);
        this.sql.exec("UPDATE classes SET nom = ?, alumnes = ?, correus = ? WHERE codi = ?", nom, JSON.stringify(alumnes), JSON.stringify(correus), c.codi);
        return json({ codi: c.codi, nom, alumnes, correus });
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
      if (req.method === "GET") { const c = this.classe(t.classe); return json({ ...t, classeNom: c ? c.nom : "", alumnes: c ? c.alumnes : [], ambCorreu: !!(c && Object.keys(c.correus).length) }); }
      if (req.method === "DELETE") { if (!profe) return nomesProfe(); this.sql.exec("DELETE FROM tasques WHERE codi = ?", t.codi); return json({ ok: true }); }
    }
    if (p === "/api/tasques" && req.method === "GET") {
      if (!profe) return nomesProfe();
      const classe = url.searchParams.get("classe");
      return json(classe ? this.files(this.sql.exec("SELECT * FROM tasques WHERE classe = ? ORDER BY creat DESC", classe)) : this.files(this.sql.exec("SELECT * FROM tasques ORDER BY creat DESC")));
    }

    // Identificació amb el correu
    if (p === "/api/config-correu") {
      if (!profe) return nomesProfe();
      if (req.method === "POST") {
        const url = String(cos.url || "").trim(), pin = String(cos.pin || "");
        if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(url) || !pin) return error("Falten l'adreça de l'Apps Script o la clau");
        this.sql.exec("INSERT OR REPLACE INTO config (clau, valor) VALUES ('correu', ?)", JSON.stringify({ url, pin, nom: textNet(cos.nom, 80) }));
        return json({ ok: true });
      }
      const cf = this.config("correu");
      return json({ connectat: !!cf, nom: cf ? cf.nom : "" });
    }
    if (p === "/api/identifica" && req.method === "POST") {
      const correu = String(cos.correu || "").trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(correu)) return error("Escriu bé el teu correu.");
      const cls = this.classesDe(correu);
      if (!cls.length) return error("Aquest correu no és a cap classe. Demana al professor que te l'hi afegeixi.", 404);
      const cf = this.config("correu");
      if (!cf) return error("El professor encara no ha activat l'enviament dels codis.", 503);
      const ara = Date.now();
      const ant = this.files(this.sql.exec("SELECT * FROM codis WHERE correu = ?", correu))[0];
      const enviats = (ant ? JSON.parse(ant.enviats) : []).filter((t) => ara - t < 3600000);
      if (enviats.length && ara - enviats[enviats.length - 1] < 45000) return error("Ja t'hem enviat un codi fa un moment: mira el correu (també el correu brossa).", 429);
      if (enviats.length >= 5) return error("Ja s'han enviat massa codis aquesta hora. Torna-ho a provar més tard.", 429);
      const codi = codiNou(6);
      const r = await fetch(cf.url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, redirect: "follow",
        body: JSON.stringify({ pin: cf.pin, accio: "envia", a: correu, assumpte: "Codi per als jocs: " + codi,
          cos: "Hola, " + cls[0].alumne + ":\n\nEl teu codi per identificar-te als jocs de llengua i literatura és:\n\n    " + codi + "\n\nEscriu-lo al joc. Caduca d'aquí a 15 minuts.\n\nSi no l'has demanat tu, no cal que facis res.\n\nIgnasi Corney Oller · INS la Bisbal" }) }).catch(() => null);
      let ok = false; try { const d = r ? await r.json() : null; ok = !!(d && d.ok); } catch (e) {}
      if (!ok) return error("Ara no s'ha pogut enviar el correu. Torna-ho a provar d'aquí a una estona.", 502);
      enviats.push(ara);
      this.sql.exec("INSERT OR REPLACE INTO codis (correu, codi, caduca, intents, enviats) VALUES (?, ?, ?, 0, ?)", correu, codi, ara + 15 * 60000, JSON.stringify(enviats));
      return json({ ok: true });
    }
    if (p === "/api/verifica" && req.method === "POST") {
      const correu = String(cos.correu || "").trim().toLowerCase(), codi = String(cos.codi || "").replace(/\D/g, "");
      const c = this.files(this.sql.exec("SELECT * FROM codis WHERE correu = ?", correu))[0];
      if (!c || c.caduca < Date.now()) return error("El codi ha caducat. Demana'n un altre.", 410);
      if (c.intents >= 5) return error("Massa intents. Demana un codi nou.", 429);
      if (c.codi !== codi) { this.sql.exec("UPDATE codis SET intents = intents + 1 WHERE correu = ?", correu); return error("El codi no és correcte.", 401); }
      this.sql.exec("UPDATE codis SET caduca = 0 WHERE correu = ?", correu);
      const token = [...crypto.getRandomValues(new Uint8Array(24))].map((x) => x.toString(16).padStart(2, "0")).join("");
      this.sql.exec("INSERT INTO tokens (token, correu, creat) VALUES (?, ?, ?)", token, correu, Date.now());
      return json({ token, correu, classes: this.classesDe(correu) });
    }
    if (p === "/api/qui" && req.method === "POST") {
      const q = this.qui(cos.token);
      return q ? json(q) : error("Cal tornar-te a identificar amb el correu.", 401);
    }

    // Preguntes ja vistes (amb claus: les desa; sense: les retorna)
    if (p === "/api/vistes" && req.method === "POST") {
      const q = this.qui(cos.token);
      if (!q) return error("Cal tornar-te a identificar amb el correu.", 401);
      const joc = textNet(cos.joc, 30);
      if (!joc) return error("Falta el joc");
      if (Array.isArray(cos.claus)) {
        const claus = cos.claus.filter((x) => typeof x === "string" && /^[0-9a-z]{1,16}$/.test(x)).slice(-8000);
        this.sql.exec("INSERT OR REPLACE INTO vistes (correu, joc, claus, quan) VALUES (?, ?, ?, ?)", q.correu, joc, JSON.stringify(claus), Date.now());
        return json({ ok: true, n: claus.length });
      }
      const r = this.files(this.sql.exec("SELECT claus FROM vistes WHERE correu = ? AND joc = ?", q.correu, joc))[0];
      return json({ claus: r ? JSON.parse(r.claus) : [] });
    }

    // Resultats
    if (p === "/api/resultat" && req.method === "POST") {
      let c = null, alumne = "";
      if (cos.token) {
        const q = this.qui(cos.token);
        if (!q || !q.classes.length) return error("Cal tornar-te a identificar amb el correu.", 401);
        const k = q.classes.find((x) => x.codi === String(cos.classe)) || q.classes[0];
        c = this.classe(k.codi); alumne = k.alumne;
      } else {
        c = this.classe(String(cos.classe));
        if (!c) return error("Classe desconeguda", 404);
        if (Object.keys(c.correus).length) return error("Cal tornar-te a identificar amb el correu.", 401);
        alumne = textNet(cos.alumne, 80);
        if (!c.alumnes.includes(alumne)) return error("Aquest nom no és a la llista de la classe", 404);
      }
      const n = (x, max) => Math.max(0, Math.min(max, Math.round(Number(x) || 0)));
      this.sql.exec("INSERT INTO resultats (classe, alumne, joc, tema, nivell, encerts, total, punts, tasca, detall, quan) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        c.codi, alumne, textNet(cos.joc, 30) || "joc", textNet(cos.tema, 80), n(cos.nivell, 9), n(cos.encerts, 1000), n(cos.total, 1000), n(cos.punts, 1000000), textNet(cos.tasca, 5) || null, textNet(cos.detall, 2000) || null, Date.now());
      return json({ ok: true });
    }
    // 15.12.2026: l'alumne (identificat amb el correu) veu els seus propis resultats per seguir la seva progressió
    if (p === "/api/meus-resultats" && req.method === "POST") {
      const q = this.qui(cos.token);
      if (!q) return error("Cal tornar-te a identificar amb el correu.", 401);
      let tot = [];
      for (const k of q.classes) tot = tot.concat(this.files(this.sql.exec("SELECT joc, tema, encerts, total, quan FROM resultats WHERE classe = ? AND alumne = ? ORDER BY quan DESC LIMIT 3000", k.codi, k.alumne)));
      return json(tot.sort((a, b) => b.quan - a.quan).slice(0, 3000));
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
        this.sql.exec("INSERT INTO resultats (classe, alumne, joc, tema, nivell, encerts, total, punts, tasca, detall, quan) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?)",
          c.codi, r.alumne, textNet(cos.joc, 30) || "directe", textNet(cos.tema, 80), Number(cos.nivell) || 0, r.encerts | 0, r.total | 0, r.punts | 0, (cos.joc ? "En directe · " : "") + "Posició " + r.posicio + " de " + cos.resultats.length + (r.detall ? " · " + textNet(r.detall, 200) : ""), Date.now());
      }
      return json({ ok: true });
    }
    return error("No trobat", 404);
  }
}


// Si la classe va amb correu, l'alumne entra amb el seu token i el nom surt de la llista (no el pot triar).
async function classeAmbCorreu(env, codi) {
  if (!codi) return false;
  const r = await env.REGISTRE.get(env.REGISTRE.idFromName("registre")).fetch(new Request("https://registre/api/classe/" + codi));
  if (!r.ok) return false;
  const d = await r.json(); return !!d.ambCorreu;
}
async function nomDelToken(env, token, classe) {
  if (!token) return null;
  const r = await env.REGISTRE.get(env.REGISTRE.idFromName("registre")).fetch(new Request("https://registre/api/qui", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) }));
  if (!r.ok) return null;
  const d = await r.json(); const k = (d.classes || []).find((x) => x.codi === classe);
  return k ? k.alumne : null;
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
      this.est = { codi: cos.codi, preguntes, temps: Math.max(5, Math.min(120, Number(cos.temps) || 20)), tema: textNet(cos.tema, 80), nivell: Number(cos.nivell) || 0, classe: textNet(cos.classe, 4), alies: cos.alies !== false, fase: "espera", i: -1, inici: 0, jugadors: {}, respostes: {}, creat: Date.now(),
        // 14.12.2026: per torns, cada pregunta la respon un sol alumne (per ordre); els altres la veuen
        torns: !!cos.torns, ordre: [], qui: "", ptr: 0 };
      this.est.ambCorreu = await classeAmbCorreu(this.env, this.est.classe);
      await this.desa();
      await this.ctx.storage.setAlarm(Date.now() + 6 * 3600 * 1000);   // la sala s'esborra al cap de 6 hores
      return new Response("ok");
    }
    const est = await this.carrega();
    if (!est) return new Response("No hi ha cap partida amb aquest codi", { status: 404 });
    const rol = url.searchParams.get("rol") === "profe" ? "profe" : "alumne";
    let nom = textNet(url.searchParams.get("nom"), 40);
    if (rol === "alumne" && est.ambCorreu) {
      nom = await nomDelToken(this.env, url.searchParams.get("tok"), est.classe);
      if (!nom) return new Response("Identifica't amb el teu correu de l'institut per jugar aquesta partida.", { status: 403 });
    }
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
    return Object.entries(this.est.jugadors).map(([nom, j]) => ({ nom, av: j.av || "", al: j.al || "", punts: j.punts, encerts: j.encerts, ultim: j.ultim || 0, fetes: j.fetes || 0 })).sort((a, b) => b.punts - a.punts || a.nom.localeCompare(b.nom));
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
    const base = { t: "estat", fase: est.fase, codi: est.codi, tema: est.tema, n: est.preguntes.length, alies: !!est.alies, torns: !!est.torns, qui: est.qui || "", jugadors: Object.entries(est.jugadors).map(([nom, j]) => ({ nom, av: j.av || "", al: j.al || "" })).sort((a, b) => a.nom.localeCompare(b.nom)) };
    if (rol === "profe") {
      base.pregunta = this.vistaPregunta(true);
      base.respostes = Object.keys(est.respostes).length;
      if (est.fase !== "pregunta") { base.classificacio = this.classificacio(); base.distribucio = this.distribucio(); }
    } else {
      const j = est.jugadors[nom];
      base.jo = j ? { nom, av: j.av || "", al: j.al || "", punts: j.punts, encerts: j.encerts, ratxa: j.ratxa || 0, fetes: j.fetes || 0, posicio: this.classificacio().findIndex((x) => x.nom === nom) + 1 } : null;
      if (est.fase === "pregunta" || est.fase === "solucio") {
        base.pregunta = this.vistaPregunta(false);
        const r = est.respostes[nom];
        base.resposta = r ? { o: r.o, punts: est.fase === "solucio" ? r.punts : undefined } : null;
      }
      if (est.fase === "final" || est.fase === "solucio") base.classificacio = this.classificacio().slice(0, est.fase === "final" ? 10 : 3);
    }
    this.envia(ws, base);
  }
  // Per torns: el següent alumne connectat de la llista (la llista es fa en començar i s'hi afegeix qui entra després)
  triaQui() {
    const est = this.est, con = new Set();
    for (const w of this.ctx.getWebSockets("alumne")) con.add(this.rolDe(w).nom);
    const nous = Object.keys(est.jugadors).filter((n) => !est.ordre.includes(n));
    for (let i = nous.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [nous[i], nous[j]] = [nous[j], nous[i]]; }
    est.ordre.push(...nous);
    if (!est.ordre.length) { est.qui = ""; return; }
    for (let k = 0; k < est.ordre.length; k++) {
      const n = est.ordre[(est.ptr + k) % est.ordre.length];
      if (con.has(n) || k === est.ordre.length - 1) { est.qui = n; est.ptr = (est.ptr + k + 1) % est.ordre.length; return; }
    }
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
      if (msg.t === "resposta") {
        let motiu = "";
        if (est.fase !== "pregunta") motiu = "Aquesta pregunta ja s'ha tancat.";
        else if (est.torns && est.qui !== nom) motiu = "Ara no et toca respondre a tu.";
        else if (!est.jugadors[nom]) est.jugadors[nom] = { punts: 0, encerts: 0, ratxa: 0, av: "", al: "" };   // s'havia perdut: el tornem a afegir
        else if (est.respostes[nom]) { this.envia(ws, { t: "rebuda" }); return; }
        if (motiu) { this.envia(ws, { t: "rebutjada", motiu }); return; }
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
      if (est.torns) this.triaQui();
      await this.desa(); this.difon();
    } else if (msg.t === "revela" && est.fase === "pregunta") {
      const q = est.preguntes[est.i];
      if (est.torns && est.qui && est.jugadors[est.qui]) est.jugadors[est.qui].fetes = (est.jugadors[est.qui].fetes || 0) + 1;
      for (const [n, j] of Object.entries(est.jugadors)) {
        if (est.torns && n !== est.qui) continue;   // per torns, la ratxa dels altres no es perd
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
      const resultats = cl.map((x, k) => ({ alumne: x.nom, punts: x.punts, encerts: x.encerts, total: est.torns ? x.fetes : est.preguntes.length, posicio: k + 1 }));
      const reg = this.env.REGISTRE.get(this.env.REGISTRE.idFromName("registre"));
      await reg.fetch(new Request("https://registre/api/resultats-sala", { method: "POST", headers: { "X-Es-Profe": "1" }, body: JSON.stringify({ classe: est.classe, tema: est.tema, nivell: est.nivell, resultats }) }));
    }
  }
  async webSocketClose(ws) { try { ws.close(); } catch (e) {} const est = await this.carrega(); if (est) this.avisaProfe(); }
  async webSocketError() {}
}

// =============================================================================
// AVISOS AL MÒBIL (Web Push): VAPID + xifratge aes128gcm (RFC 8291 i 8292)
// =============================================================================
// Les claus VAPID es creen la primera vegada i es guarden a l'objecte «vapid» (una Partida especial).
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const deB64u = (s) => { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), (c) => c.charCodeAt(0)); };
const uneix = (...parts) => { const n = parts.reduce((s, p) => s + p.length, 0); const o = new Uint8Array(n); let k = 0; for (const p of parts) { o.set(p, k); k += p.length; } return o; };
const txtB = (s) => new TextEncoder().encode(s);
async function hmac(clau, dades) {
  const k = await crypto.subtle.importKey("raw", clau, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", k, dades));
}
async function clausVapid(env) {
  const r = await env.PARTIDA.get(env.PARTIDA.idFromName("vapid")).fetch("https://partida/vapid");
  return r.json();   // { pub: base64url (65 bytes), jwk }
}
async function creaClausVapid() {
  const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const pub = new Uint8Array(await crypto.subtle.exportKey("raw", kp.publicKey));
  return { pub: b64u(pub), jwk: await crypto.subtle.exportKey("jwk", kp.privateKey) };
}
async function enviaPush(vapid, sub, dades) {
  // xifratge del missatge per al navegador que s'ha subscrit
  const uaPub = deB64u(sub.keys.p256dh), auth = deB64u(sub.keys.auth);
  const ef = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", ef.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", uaPub, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const secret = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, ef.privateKey, 256));
  const prkKey = await hmac(auth, secret);
  const ikm = await hmac(prkKey, uneix(txtB("WebPush: info\0"), uaPub, asPub, new Uint8Array([1])));
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, uneix(txtB("Content-Encoding: aes128gcm\0"), new Uint8Array([1])))).slice(0, 16);
  const nonce = (await hmac(prk, uneix(txtB("Content-Encoding: nonce\0"), new Uint8Array([1])))).slice(0, 12);
  const k = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const xifrat = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, k, uneix(txtB(JSON.stringify(dades)), new Uint8Array([2]))));
  const cos = uneix(salt, new Uint8Array([0, 0, 16, 0]), new Uint8Array([65]), asPub, xifrat);
  // signatura VAPID
  const aud = new URL(sub.endpoint).origin;
  const cap = b64u(txtB(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const carrega = b64u(txtB(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "https://ignasicorney.github.io/jocs/" })));
  const priv = await crypto.subtle.importKey("jwk", vapid.jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, priv, txtB(cap + "." + carrega));
  const jwt = cap + "." + carrega + "." + b64u(sig);
  return fetch(sub.endpoint, {
    method: "POST",
    headers: { "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "86400", Urgency: "high", Authorization: "vapid t=" + jwt + ", k=" + vapid.pub },
    body: cos
  });
}

// =============================================================================
// PARAULES ENCREUADES EN LÍNIA
// =============================================================================
// Estat: { codi, ll, n, comprova, fase:"espera"|"joc"|"final", jugadors:[{nom,tok,punts,far:[fitxa]}],
//          taulell:[225 × null|{l,v,as?}], bossa:[fitxa], torn, sensePunts, hist:[{qui,txt,p}], darrera:[i] }
// Una fitxa és { id, l, v }; «?» és la fitxa en blanc (as = lletra triada). ŀ = L·L.
const SCR_FITXES = {
  ca: [["a",12,1],["e",13,1],["i",8,1],["o",5,1],["u",4,1],["r",8,1],["s",8,1],["t",5,1],["n",6,1],["l",4,1],["c",3,2],["d",3,2],["m",3,2],["b",2,3],["g",2,3],["p",2,3],["f",1,4],["v",1,4],["h",1,8],["j",1,8],["q",1,8],["z",1,8],["ç",1,10],["ŀ",1,10],["ny",1,10],["x",1,10],["?",2,0]],
  es: [["a",12,1],["e",12,1],["o",9,1],["i",6,1],["s",6,1],["n",5,1],["l",4,1],["r",5,1],["u",5,1],["t",4,1],["d",5,2],["g",2,2],["c",4,3],["b",2,3],["m",2,3],["p",2,3],["h",2,4],["f",1,4],["v",1,4],["y",1,4],["ch",1,5],["q",1,5],["j",1,8],["ll",1,8],["ñ",1,8],["rr",1,8],["x",1,8],["z",1,10],["?",2,0]],
  en: [["a",9,1],["b",2,3],["c",2,3],["d",4,2],["e",12,1],["f",2,4],["g",3,2],["h",2,4],["i",9,1],["j",1,8],["k",1,5],["l",4,1],["m",2,3],["n",6,1],["o",8,1],["p",2,3],["q",1,10],["r",6,1],["s",4,1],["t",6,1],["u",4,1],["v",2,4],["w",2,4],["x",1,8],["y",2,4],["z",1,10],["?",2,0]]
};
const SCR_PREMIS = (() => {
  const m = Array(225).fill("");
  const posa = (t, ll) => ll.forEach(([f, c]) => { m[f * 15 + c] = t; });
  posa("tw", [[0,0],[0,7],[0,14],[7,0],[7,14],[14,0],[14,7],[14,14]]);
  posa("dw", [[1,1],[2,2],[3,3],[4,4],[10,10],[11,11],[12,12],[13,13],[1,13],[2,12],[3,11],[4,10],[10,4],[11,3],[12,2],[13,1],[7,7]]);
  posa("tl", [[1,5],[1,9],[5,1],[5,5],[5,9],[5,13],[9,1],[9,5],[9,9],[9,13],[13,5],[13,9]]);
  posa("dl", [[0,3],[0,11],[2,6],[2,8],[3,0],[3,7],[3,14],[6,2],[6,6],[6,8],[6,12],[7,3],[7,11],[8,2],[8,6],[8,8],[8,12],[11,0],[11,7],[11,14],[12,6],[12,8],[14,3],[14,11]]);
  return m;
})();
const SET_DIES = 7 * 24 * 3600 * 1000;
const aleatori = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const mostraParaula = (t) => t.replace(/ŀ/g, "l·l").toUpperCase();

// Comprova una jugada sobre el taulell T (les fitxes noves porten nova:true). Retorna { error } o { punts, textos, bingo }.
function avaluaJugada(T, p) {
  const fila = (k) => Math.floor(k / 15);
  const paraulaDes = (i, pas) => {
    let ini = i;
    while (true) { const a = ini - pas; if (a < 0 || (pas === 1 && fila(a) !== fila(ini)) || !T[a]) break; ini = a; }
    const out = []; let k = ini;
    while (k < 225 && T[k] && (pas !== 1 || fila(k) === fila(ini))) { out.push(k); k += pas; }
    return out;
  };
  const files = new Set(p.map(fila)), cols = new Set(p.map((i) => i % 15));
  if (files.size > 1 && cols.size > 1) return { error: "Les fitxes han d'anar en una sola fila o columna." };
  const primera = T.every((t) => !t || t.nova);
  let pas = files.size === 1 ? 1 : 15;
  if (p.length === 1) { const h = paraulaDes(p[0], 1), v = paraulaDes(p[0], 15); pas = h.length >= v.length ? 1 : 15; }
  const principal = paraulaDes(p[0], pas);
  if (!p.every((i) => principal.includes(i))) return { error: "Hi ha un forat entre les fitxes." };
  if (primera) {
    if (!p.includes(112)) return { error: "La primera paraula ha de passar per l'estrella del centre." };
    if (p.length < 2) return { error: "La primera paraula ha de tenir dues lletres o més." };
  } else {
    const toca = principal.some((i) => !T[i].nova) || p.some((i) => [i - 15, i + 15, i % 15 ? i - 1 : -1, i % 15 !== 14 ? i + 1 : -1].some((n) => n >= 0 && n < 225 && T[n] && !T[n].nova));
    if (!toca) return { error: "La paraula ha de tocar alguna fitxa del taulell." };
  }
  const paraules = [];
  if (principal.length >= 2) paraules.push(principal);
  const altra = pas === 1 ? 15 : 1;
  for (const i of p) { const w = paraulaDes(i, altra); if (w.length >= 2) paraules.push(w); }
  if (!paraules.length) return { error: "Cal formar una paraula de dues lletres o més." };
  const puntua = (cas) => {
    let suma = 0, mult = 1;
    for (const k of cas) {
      const t = T[k]; let v = t.v;
      if (t.nova) { const pr = SCR_PREMIS[k]; if (pr === "dl") v *= 2; else if (pr === "tl") v *= 3; else if (pr === "dw") mult *= 2; else if (pr === "tw") mult *= 3; }
      suma += v;
    }
    return suma * mult;
  };
  const bingo = p.length === 7;
  const punts = paraules.reduce((s, w) => s + puntua(w), 0) + (bingo ? 50 : 0);
  const textos = paraules.map((w) => w.map((k) => (T[k].l === "?" ? T[k].as : T[k].l)).join(""));
  return { punts, textos, bingo };
}

export class Partida {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.est = null;
  }
  async carrega() { if (!this.est) this.est = (await this.ctx.storage.get("est")) || null; return this.est; }
  async desa() {
    const est = this.est;
    est.mogut = Date.now();
    await this.ctx.storage.put("est", est);
    // s'esborra després de 7 dies sense moviment; si hi ha temps per jugada, l'alarma salta abans, quan s'acaba el torn
    let quan = est.mogut + SET_DIES;
    if (est.fase === "joc" && est.temps && est.limit) quan = Math.min(quan, !est.avisPoc && est.temps >= 60 && est.jugadors[est.torn] && (est.jugadors[est.torn].subs || []).length ? est.limit - 30000 : est.limit);
    await this.ctx.storage.setAlarm(quan);
  }
  async alarm() {
    if (await this.ctx.storage.get("vapid")) return;
    const est = await this.carrega();
    if (est && est.fase === "joc" && est.temps && est.limit && !est.avisPoc && est.temps >= 60 && Date.now() >= est.limit - 31000 && Date.now() < est.limit - 1000) {
      est.avisPoc = true;
      await this.desa();
      return this.avisa([est.torn], "Et queden 30 segons", "Afanya't: si no jugues, perdràs el torn.");
    }
    if (est && est.fase === "joc" && est.temps && est.limit && Date.now() >= est.limit - 1000) {
      const j = est.jugadors[est.torn];
      const k0 = est.torn;
      est.hist.push({ qui: j ? j.nom : "?", txt: "s'ha acabat el temps", p: 0 });
      this.senseJugada();
      await this.desa(); this.difon();
      return this.avisaDespres(k0);
    }
    if (est && est.mogut && Date.now() - est.mogut < SET_DIES - 60000) { await this.ctx.storage.setAlarm(est.mogut + SET_DIES); return; }
    await this.ctx.storage.deleteAll(); this.est = null; for (const ws of this.ctx.getWebSockets()) { try { ws.close(1000, "Partida tancada"); } catch (e) {} }
  }

  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/vapid") {
      let v = await this.ctx.storage.get("vapid");
      if (!v) { v = await creaClausVapid(); await this.ctx.storage.put("vapid", v); }
      return new Response(JSON.stringify(v));
    }
    // 19.12.2026: índex de partides (objecte «scr-index») i resum d'una partida per al professor
    if (url.pathname === "/idx-afegeix") {
      const { codi } = await req.json();
      const idx = (await this.ctx.storage.get("idx")) || {}, ara = Date.now();
      for (const c of Object.keys(idx)) if (ara - idx[c] > SET_DIES) delete idx[c];
      idx[codi] = ara;
      await this.ctx.storage.put("idx", idx);
      return new Response("ok");
    }
    if (url.pathname === "/idx-llista") {
      const idx = (await this.ctx.storage.get("idx")) || {}, ara = Date.now();
      return new Response(JSON.stringify(Object.keys(idx).filter((c) => ara - idx[c] < 2 * 86400000)));
    }
    if (url.pathname === "/resum") {
      const est = await this.carrega();
      if (!est) return new Response("no", { status: 404 });
      const h = est.hist[est.hist.length - 1] || null;
      return new Response(JSON.stringify({ codi: est.codi, ll: est.ll, fase: est.fase, n: est.n, torn: est.torn, mogut: est.mogut || est.creat || 0, bossa: est.bossa.length,
        jugadors: est.jugadors.map((x, i) => ({ nom: x.nom, av: x.av || "", punts: x.punts, fitxes: x.far.length, con: this.connectat(i) })),
        darrera: h ? { qui: h.qui, txt: h.txt, p: h.p || 0 } : null, jugades: est.hist.length, taulell: est.taulell.map((c) => c ? (c.as || c.l) : "") }));
    }
    if (url.pathname === "/crea") {
      if (await this.carrega()) return new Response("ocupada", { status: 409 });
      const cos = await req.json();
      const ll = SCR_FITXES[cos.ll] ? cos.ll : null;
      if (!ll) return new Response("Llengua desconeguda", { status: 400 });
      const bossa = [];
      let num = 0;
      for (const [l, q, v] of SCR_FITXES[ll]) for (let i = 0; i < q; i++) bossa.push({ id: "f" + (num++), l, v });
      for (let i = bossa.length - 1; i > 0; i--) { const j = aleatori(i + 1); [bossa[i], bossa[j]] = [bossa[j], bossa[i]]; }
      this.est = { codi: cos.codi, ll, n: Math.max(2, Math.min(4, Number(cos.n) || 2)), comprova: cos.comprova !== false, temps: [60, 120, 180, 300].includes(Number(cos.temps)) ? Number(cos.temps) : 0, limit: 0, maxPistes: [0, 1, 3, 5].includes(Number(cos.pistes)) ? Number(cos.pistes) : -1, fase: "espera", jugadors: [], taulell: Array(225).fill(null), bossa, torn: 0, sensePunts: 0, hist: [], darrera: [], creat: Date.now() };
      await this.desa();
      return new Response("ok");
    }
    const parell = new WebSocketPair();
    const tanca = (txt) => {
      // Cal acceptar el socket per poder explicar al jugador per què no pot entrar.
      parell[1].accept();
      parell[1].send(JSON.stringify({ t: "error", txt, fatal: true }));
      parell[1].close(1000, "fora");
      return new Response(null, { status: 101, webSocket: parell[0] });
    };
    const est = await this.carrega();
    if (!est) return tanca("No hi ha cap partida amb aquest codi (o ja fa dies que no s'hi juga).");
    const nom = textNet(url.searchParams.get("nom"), 30);
    const tok = textNet(url.searchParams.get("tok"), 40);
    const av = textNet(url.searchParams.get("av"), 16);   // 19.12.2026: avatar del jugador
    if (!nom || tok.length < 8) return tanca("Falta el nom.");
    let k = est.jugadors.findIndex((x) => x.nom.toLowerCase() === nom.toLowerCase());
    if (k >= 0 && est.jugadors[k].tok === tok && av && est.jugadors[k].av !== av) { est.jugadors[k].av = av; await this.desa(); }
    if (k >= 0 && est.jugadors[k].tok !== tok) return tanca("Ja hi ha un jugador que es diu «" + est.jugadors[k].nom + "» en aquesta partida. Tria un altre nom.");
    if (k < 0) {
      if (est.fase !== "espera") return tanca("Aquesta partida ja ha començat i no s'hi pot entrar.");
      if (est.jugadors.length >= est.n) return tanca("Aquesta partida ja és plena.");
      est.jugadors.push({ nom, tok, av, punts: 0, far: [] });
      k = est.jugadors.length - 1;
      const ara = est.jugadors.length === est.n;
      if (ara) this.comença();
      await this.desa();
      if (ara) this.ctx.waitUntil(this.avisa(est.jugadors.map((_, i) => i).filter((i) => i !== k), "Comença la partida!", "Ja hi sou tots. " + (est.torn === 0 ? "Comença " + est.jugadors[0].nom + "." : "")));
    }
    this.ctx.acceptWebSocket(parell[1], ["j" + k]);
    queueMicrotask(() => this.difon());
    return new Response(null, { status: 101, webSocket: parell[0] });
  }

  comença() {
    const est = this.est;
    for (const j of est.jugadors) while (j.far.length < 7 && est.bossa.length) j.far.push(est.bossa.pop());
    est.n = est.jugadors.length;
    est.fase = "joc";
    est.torn = 0;
    this.engegaRellotge();
  }
  engegaRellotge() { const est = this.est; est.limit = est.temps ? Date.now() + est.temps * 1000 : 0; est.avisPoc = false; }
  // avisos al mòbil dels jugadors que no tenen la partida a la vista
  async avisa(qui, titol, text) {
    const est = this.est;
    const envia = [];
    for (const k of qui) {
      const j = est.jugadors[k];
      if (!j || !(j.subs || []).length) continue;
      const mira = this.ctx.getWebSockets("j" + k).some((ws) => { try { return ws.readyState === 1 && (ws.deserializeAttachment() || {}).vis; } catch (e) { return false; } });
      if (mira) continue;
      for (const sub of j.subs) envia.push({ j, sub });
    }
    if (!envia.length) return;
    let vapid; try { vapid = await clausVapid(this.env); } catch (e) { return; }
    const dades = { title: titol, body: text, url: est.url || "https://ignasicorney.github.io/jocs/scrabble/?codi=" + est.codi, tag: "scr-" + est.codi };
    let canvi = false;
    await Promise.all(envia.map(async ({ j, sub }) => {
      try { const r = await enviaPush(vapid, sub, dades); if (r.status === 404 || r.status === 410) { j.subs = j.subs.filter((x) => x.endpoint !== sub.endpoint); canvi = true; } } catch (e) {}
    }));
    if (canvi) await this.ctx.storage.put("est", est);
  }
  // després d'una jugada: avisa qui li toca, o tothom si s'ha acabat
  async avisaDespres(k) {
    const est = this.est;
    const h = est.hist[est.hist.length - 1] || {};
    if (est.fase === "final") {
      const res = est.jugadors.map((x) => x.nom + " " + x.punts).join(" · ");
      return this.avisa(est.jugadors.map((_, i) => i).filter((i) => i !== k), "Partida acabada", res);
    }
    if (est.fase !== "joc") return;
    const qui = est.jugadors[k] ? est.jugadors[k].nom : "";
    const que = h.txt === "passa" ? qui + " ha passat." : /^canvia/.test(h.txt || "") ? qui + " ha canviat fitxes." : h.txt === "s'ha acabat el temps" ? qui + " s'ha quedat sense temps." : qui + " ha jugat " + h.txt + " (+" + h.p + ").";
    return this.avisa([est.torn], "Et toca a tu!", que + (est.temps ? " Tens " + est.temps / 60 + " min." : ""));
  }
  connectat(k) { return this.ctx.getWebSockets("j" + k).some((ws) => ws.readyState === 1); }
  envia(ws, msg) { try { ws.send(JSON.stringify(msg)); } catch (e) {} }
  enviaEstat(ws, k) {
    const est = this.est;
    const j = est.jugadors[k];
    if (!j) return;
    this.envia(ws, {
      t: "estat", codi: est.codi, ll: est.ll, n: est.n, comprova: est.comprova, fase: est.fase, jo: k, torn: est.torn,
      jugadors: est.jugadors.map((x, i) => ({ nom: x.nom, av: x.av || "", punts: x.punts, fitxes: x.far.length, con: this.connectat(i), pistes: x.pistes || 0 })), maxPistes: est.maxPistes == null ? -1 : est.maxPistes,
      taulell: est.taulell, bossa: est.bossa.length, hist: est.hist, darrera: est.darrera, far: j.far, sensePunts: est.sensePunts,
      temps: est.temps || 0, limit: est.limit || 0, ara: Date.now()
    });
  }
  difon() { for (const ws of this.ctx.getWebSockets()) { const tag = this.ctx.getTags(ws).find((t) => /^j\d$/.test(t)); if (tag) this.enviaEstat(ws, Number(tag.slice(1))); } }

  async webSocketMessage(ws, data) {
    const est = await this.carrega();
    if (!est) return;
    let msg; try { msg = JSON.parse(data); } catch (e) { return; }
    const tag = this.ctx.getTags(ws).find((t) => /^j\d$/.test(t));
    if (!tag) return;
    const k = Number(tag.slice(1));
    const j = est.jugadors[k];
    if (!j) return;
    const err = (txt) => this.envia(ws, { t: "error", txt });

    if (msg.t === "comença") {
      if (k !== 0 || est.fase !== "espera") return;
      if (est.jugadors.length < 2) return err("Cal que hi hagi almenys dos jugadors.");
      this.comença();
      await this.desa(); this.difon();
      return this.avisa(est.jugadors.map((_, i) => i).filter((i) => i !== k), "Comença la partida!", "Comença " + est.jugadors[0].nom + ".");
    }
    if (msg.t === "acaba") {
      if (k !== 0 || est.fase !== "joc") return;
      est.hist.push({ qui: j.nom, txt: "acaba la partida", p: 0 });
      est.fase = "final";
      await this.desa(); this.difon();
      return this.avisaDespres(k);
    }
    if (msg.t === "vis") { try { ws.serializeAttachment({ vis: !!msg.v }); } catch (e) {} return; }
    if (msg.t === "subscriu") {
      const sub = msg.sub || {};
      if (typeof sub.endpoint !== "string" || !/^https:\/\//.test(sub.endpoint) || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) return;
      j.subs = (j.subs || []).filter((x) => x.endpoint !== sub.endpoint).concat([{ endpoint: sub.endpoint, keys: { p256dh: String(sub.keys.p256dh), auth: String(sub.keys.auth) } }]).slice(-3);
      if (typeof msg.url === "string" && msg.url.startsWith("https://")) est.url = msg.url.slice(0, 200);
      await this.ctx.storage.put("est", est);
      return;
    }
    if (est.fase !== "joc") return err("La partida no està en joc.");
    if (est.torn !== k) return err("No és el teu torn.");

    if (msg.t === "pista") {   // compta les pistes de cada jugador (la jugada la busca el navegador)
      const mx = est.maxPistes == null ? -1 : est.maxPistes;
      if (mx >= 0 && (j.pistes || 0) >= mx) return err(mx === 0 ? "En aquesta partida no hi ha pistes." : "Ja has gastat totes les pistes d'aquesta partida.");
      j.pistes = (j.pistes || 0) + 1;
      await this.desa(); return this.difon();
    }
    if (msg.t === "juga") {
      const posa = Array.isArray(msg.posa) ? msg.posa : [];
      if (!posa.length || posa.length > 7) return err("No has posat cap fitxa.");
      const lletres = SCR_FITXES[est.ll].map((x) => x[0]).filter((x) => x !== "?");
      const T = est.taulell.slice();
      const p = [], ids = new Set();
      for (const x of posa) {
        const i = Number(x.i);
        if (!Number.isInteger(i) || i < 0 || i > 224 || T[i]) return err("Hi ha una casella que no és lliure. Torna-ho a provar.");
        const f = j.far.find((t) => t.id === x.id);
        if (!f || ids.has(f.id)) return err("Aquesta fitxa no és al teu faristol.");
        ids.add(f.id);
        const t = { l: f.l, v: f.v, nova: true };
        if (f.l === "?") { if (!lletres.includes(x.as)) return err("Tria la lletra de la fitxa en blanc."); t.as = x.as; }
        T[i] = t; p.push(i);
      }
      const r = avaluaJugada(T, p);
      if (r.error) return err(r.error);
      for (const i of p) delete T[i].nova;
      est.taulell = T;
      j.far = j.far.filter((t) => !ids.has(t.id));
      j.punts += r.punts;
      est.hist.push({ qui: j.nom, txt: r.textos.map(mostraParaula).join(", ") + (r.bingo ? " (+50)" : ""), p: r.punts });
      est.darrera = p;
      while (j.far.length < 7 && est.bossa.length) j.far.push(est.bossa.pop());
      est.sensePunts = 0;
      if (!j.far.length && !est.bossa.length) this.acaba(k);
      else this.passaTorn();
    } else if (msg.t === "canvia") {
      const ids = new Set((Array.isArray(msg.ids) ? msg.ids : []).map(String));
      const surten = j.far.filter((t) => ids.has(t.id));
      if (!surten.length) return err("Marca les fitxes que vols canviar.");
      if (est.bossa.length < 7) return err("Queden menys de set fitxes a la bossa: ja no se'n poden canviar.");
      j.far = j.far.filter((t) => !ids.has(t.id));
      for (let q = 0; q < surten.length; q++) j.far.push(est.bossa.pop());
      for (const t of surten) est.bossa.splice(aleatori(est.bossa.length + 1), 0, t);
      est.hist.push({ qui: j.nom, txt: "canvia " + surten.length + " fitxes", p: 0 });
      this.senseJugada();
    } else if (msg.t === "passa") {
      est.hist.push({ qui: j.nom, txt: "passa", p: 0 });
      this.senseJugada();
    } else return;
    await this.desa();
    this.difon();
    await this.avisaDespres(k);
  }
  passaTorn() { this.est.torn = (this.est.torn + 1) % this.est.n; this.engegaRellotge(); }
  senseJugada() {
    // Tres voltes seguides sense que ningú faci punts: s'acaba la partida.
    this.est.sensePunts++;
    if (this.est.sensePunts >= 3 * this.est.n) this.acaba(-1); else this.passaTorn();
  }
  acaba(quiAcaba) {
    const est = this.est;
    const resta = est.jugadors.map((j) => j.far.reduce((s, t) => s + t.v, 0));
    const altres = resta.reduce((s, x) => s + x, 0);
    est.jugadors.forEach((j, k) => {
      if (k === quiAcaba) { if (altres) { j.punts += altres; est.hist.push({ qui: j.nom, txt: "fitxes dels altres", p: altres }); } }
      else if (resta[k]) { j.punts -= resta[k]; est.hist.push({ qui: j.nom, txt: "fitxes que li queden", p: -resta[k] }); }
    });
    est.fase = "final";
  }
  async webSocketClose(ws) { try { ws.close(); } catch (e) {} if (await this.carrega()) this.difon(); }
  async webSocketError() {}
}

// =============================================================================
// CURSA EN DIRECTE: qualsevol joc, tots alhora
// =============================================================================
// El professor crea la sala amb el contingut de la partida (el genera el joc mateix) i la comença;
// cada alumne la juga al seu portàtil i va enviant el progrés. La classificació: punts i, si hi ha
// empat, qui ha acabat abans.
// Estat: { codi, joc, nom, tema, classe, temps (s, 0 = sense límit), dades, fase:"espera"|"joc"|"final", inici,
//          jugadors:{ nom:{ punts, encerts, total, fet, ms, detall } } }
export class Cursa {
  constructor(ctx, env) { this.ctx = ctx; this.env = env; this.est = null; this.dades = null; }
  async carrega() { if (!this.est) { this.est = (await this.ctx.storage.get("est")) || null; this.dades = (await this.ctx.storage.get("dades")) || null; } return this.est; }
  async desa() { await this.ctx.storage.put("est", this.est); }

  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/crea") {
      if (await this.carrega()) return new Response("ocupada", { status: 409 });
      let cos; try { cos = await req.json(); } catch (e) { return new Response("Dades incorrectes", { status: 400 }); }
      if (!cos || !cos.dades || !cos.joc) return new Response("Falta el contingut de la partida", { status: 400 });
      this.est = { codi: url.searchParams.get("codi"), joc: textNet(cos.joc, 30), nom: textNet(cos.nom, 60), tema: textNet(cos.tema, 120), classe: textNet(cos.classe, 4),
        temps: Math.max(0, Math.min(3600, Number(cos.temps) || 0)), fase: "espera", inici: 0, jugadors: {}, creat: Date.now(), amf: String(cos.amf || ""),
        // 07.12.2026: partides per torns (penjat): tots juguen la mateixa paraula i diuen una lletra cadascú per ordre.
        torns: !!(cos.dades && cos.dades.torns), ordre: [], torn: 0, tornInici: 0, jugades: [] };
      // 14.12.2026: opcions dels jocs per torns nous (escacs, tres en ratlla, parxís, Wordle a torns)
      //   max: jugadors que juguen (la resta miren) · lliure: la jugada és un text curt, no una lletra
      //   estricte: el torn no salta mai (ni si algú marxa) · salta: ms d'espera abans de poder passar el torn (0 = mai)
      //   repeteix: si la jugada acaba en «+», torna a jugar el mateix (parxís: un 6)
      if (this.est.torns) {
        const d = cos.dades;
        this.est.tc = { max: Math.max(0, Math.min(40, Number(d.maxJug) || 0)), lliure: !!d.jugadaLliure, estricte: !!d.estricte,
          salta: d.saltaMs == null ? 20000 : Math.max(0, Math.min(600000, Number(d.saltaMs) || 0)), repeteix: !!d.repeteix };
      }
      this.est.ambCorreu = await classeAmbCorreu(this.env, this.est.classe);
      this.dades = cos.dades;
      await this.ctx.storage.put("dades", this.dades);
      await this.desa();
      await this.ctx.storage.setAlarm(Date.now() + 6 * 3600 * 1000);
      return new Response("ok");
    }
    const est = await this.carrega();
    if (url.pathname === "/info") return est ? json({ codi: est.codi, joc: est.joc, nom: est.nom, tema: est.tema, classe: est.classe, fase: est.fase, ambCorreu: !!est.ambCorreu }) : error("No hi ha cap partida amb aquest codi", 404);
    if (!est) return new Response("No hi ha cap partida amb aquest codi", { status: 404 });
    const rol = url.searchParams.get("rol") === "profe" ? "profe" : "alumne";
    let nom = textNet(url.searchParams.get("nom"), 60);
    const av = textNet(url.searchParams.get("av"), 16);
    if (rol === "alumne" && est.ambCorreu) {
      nom = await nomDelToken(this.env, url.searchParams.get("tok"), est.classe);
      if (!nom) return new Response("Identifica't amb el teu correu de l'institut per jugar aquesta partida.", { status: 403 });
    }
    if (rol === "alumne" && !nom) return new Response("Falta el nom", { status: 400 });
    const parell = new WebSocketPair();
    const esAmf = rol === "alumne" && !!est.amf && url.searchParams.get("amf") === est.amf;
    this.ctx.acceptWebSocket(parell[1], esAmf ? [rol, "a:" + nom, "amf"] : [rol, rol === "alumne" ? "a:" + nom : "profe"]);
    if (rol === "alumne" && !est.jugadors[nom] && est.fase !== "final") { est.jugadors[nom] = { punts: 0, encerts: 0, total: 0, fet: false, ms: 0, detall: "", av }; await this.desa(); }
    else if (rol === "alumne" && est.jugadors[nom] && av && est.jugadors[nom].av !== av) { est.jugadors[nom].av = av; await this.desa(); }
    if (rol === "alumne" && est.torns && est.fase === "joc" && !est.ordre.includes(nom) && !(est.tc && est.tc.max && est.ordre.length >= est.tc.max)) { est.ordre.push(nom); await this.desa(); }
    queueMicrotask(() => { if (est.torns && est.fase === "joc") this.difon(); else { this.enviaEstat(parell[1], rol, nom, esAmf); this.avisaProfe(); } });
    return new Response(null, { status: 101, webSocket: parell[0] });
  }

  async alarm() {
    const est = await this.carrega();
    if (est && est.fase === "joc") { await this.acaba(); this.difon(); await this.ctx.storage.setAlarm(Date.now() + 6 * 3600 * 1000); return; }
    await this.ctx.storage.deleteAll(); this.est = null; this.dades = null;
    for (const ws of this.ctx.getWebSockets()) { try { ws.close(1000, "Sala tancada"); } catch (e) {} }
  }
  rolDe(ws) { const t = this.ctx.getTags(ws); return { rol: t.includes("profe") ? "profe" : "alumne", nom: (t.find((x) => x.startsWith("a:")) || "a:").slice(2), amf: t.includes("amf") }; }
  envia(ws, msg) { try { ws.send(JSON.stringify(msg)); } catch (e) {} }
  connectats() { const s = new Set(); for (const ws of this.ctx.getWebSockets("alumne")) s.add(this.rolDe(ws).nom); return s; }
  classificacio() {
    const con = this.connectats();
    return Object.entries(this.est.jugadors).map(([nom, j]) => ({ nom, av: j.av || "", punts: j.punts, encerts: j.encerts, total: j.total, fet: j.fet, ms: j.ms, detall: j.detall, on: con.has(nom) }))
      .sort((a, b) => b.punts - a.punts || (a.fet === b.fet ? (a.fet ? a.ms - b.ms : 0) : a.fet ? -1 : 1) || a.nom.localeCompare(b.nom));
  }
  enviaEstat(ws, rol, nom, amf) {
    const est = this.est;
    const m = { t: "estat", fase: est.fase, codi: est.codi, joc: est.joc, nom: est.nom, tema: est.tema, temps: est.temps, classe: est.classe, ara: Date.now(), inici: est.inici, n: Object.keys(est.jugadors).length, lliure: !!est.amf };
    const cl = this.classificacio();
    if (rol === "profe") { m.classificacio = cl; m.dades = this.dades; }
    else {
      if (est.fase !== "espera") m.dades = this.dades;
      const k = cl.findIndex((x) => x.nom === nom);
      m.jo = k >= 0 ? Object.assign({ posicio: k + 1 }, cl[k]) : null;
      if (est.fase === "final") m.classificacio = cl.slice(0, 10);
      if (est.torns && est.fase === "joc") {
        const con = this.connectats();
        m.torns = { ordre: est.ordre.map((n) => ({ nom: n, av: (est.jugadors[n] || {}).av || "", on: con.has(n) })), torn: est.torn, tornInici: est.tornInici, jugades: est.jugades };
      }
      if (amf) { m.amf = true; if (est.fase !== "final") m.classificacio = cl.slice(0, 40).map((x) => ({ nom: x.nom, av: x.av, on: x.on, fet: x.fet })); }
    }
    this.envia(ws, m);
  }
  difon() { for (const ws of this.ctx.getWebSockets()) { const { rol, nom, amf } = this.rolDe(ws); this.enviaEstat(ws, rol, nom, amf); } }
  avisaProfe() {
    for (const ws of this.ctx.getWebSockets("profe")) this.enviaEstat(ws, "profe", "");
    for (const ws of this.ctx.getWebSockets("amf")) this.enviaEstat(ws, "alumne", this.rolDe(ws).nom, true);
  }

  passaTorn() {
    const est = this.est, con = this.connectats(), n = est.ordre.length;
    if (!n) return;
    if (est.tc && est.tc.estricte) { est.torn = (est.torn + 1) % n; est.tornInici = Date.now(); return; }
    let seg = (est.torn + 1) % n;
    for (let i = 1; i <= n; i++) { const idx = (est.torn + i) % n; if (con.has(est.ordre[idx])) { seg = idx; break; } }
    est.torn = seg; est.tornInici = Date.now();
  }
  async webSocketMessage(ws, data) {
    const est = await this.carrega();
    if (!est) return;
    let msg; try { msg = JSON.parse(data); } catch (e) { return; }
    const { rol, nom, amf } = this.rolDe(ws);
    if (rol === "alumne" && est.torns && est.fase === "joc" && (msg.t === "jugada" || msg.t === "salta")) {
      if (Number(msg.k) !== est.jugades.length) return;
      const de = est.ordre[est.torn];
      if (msg.t === "jugada") {
        const tc = est.tc || {};
        const l = String(msg.l || "").toLowerCase();
        if (de !== nom || !(tc.lliure ? /^[a-z0-9ñçàáèéíïòóúü·\-+]{1,40}$/ : /^[a-zñç]$/).test(l) || est.jugades.length > 3000) return;
        est.jugades.push({ n: nom, l });
        if (tc.repeteix && l.endsWith("+")) { est.tornInici = Date.now(); await this.desa(); this.difon(); return; }
      } else {
        const tc = est.tc || {}, espera = tc.salta == null ? 20000 : tc.salta;
        if (tc.estricte && !espera) return;
        if (this.connectats().has(de) && Date.now() - est.tornInici < (espera || 20000)) return;
      }
      this.passaTorn();
      await this.desa();
      this.difon();
      return;
    }
    if (rol === "alumne" && !(amf && (msg.t === "comenca" || msg.t === "acaba"))) {
      if (msg.t === "progres" && est.fase === "joc") {
        const j = est.jugadors[nom] || (est.jugadors[nom] = { punts: 0, encerts: 0, total: 0, fet: false, ms: 0, detall: "" });
        if (j.fet) return;
        const n = (x) => Math.max(0, Math.min(1000000, Math.round(Number(x) || 0)));
        // Si l'alumne recarrega la pàgina i torna a començar, es queda el millor que havia fet.
        if (n(msg.punts) >= j.punts) { j.punts = n(msg.punts); j.encerts = n(msg.encerts); j.total = n(msg.total); j.detall = textNet(msg.detall, 200); }
        if (msg.fet) { j.fet = true; j.ms = Date.now() - est.inici; }
        await this.desa();
        this.avisaProfe();
        this.enviaEstat(ws, "alumne", nom, amf);
        if (Object.values(est.jugadors).length && Object.values(est.jugadors).every((x) => x.fet)) await this.acaba();
        // Per torns la partida és una de sola: quan algú l'acaba, s'esperen 3 s els punts dels altres i es tanca.
        else if (est.torns && msg.fet) await this.ctx.storage.setAlarm(Date.now() + 3000);
      }
      return;
    }
    if (msg.t === "comenca" && est.fase === "espera") {
      est.fase = "joc"; est.inici = Date.now();
      if (est.torns) {
        const con = this.connectats();
        const v = Object.keys(est.jugadors).filter((n) => con.has(n));
        for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; }
        est.ordre = est.tc && est.tc.max ? v.slice(0, est.tc.max) : v; est.torn = 0; est.tornInici = Date.now(); est.jugades = [];
      }
      await this.desa();
      if (est.temps) await this.ctx.storage.setAlarm(est.inici + est.temps * 1000 + 1500);
      this.difon();
    } else if (msg.t === "acaba") {
      await this.acaba();
    } else if (msg.t === "expulsa") {
      const qui = textNet(msg.nom, 60);
      delete est.jugadors[qui];
      await this.desa();
      for (const w of this.ctx.getWebSockets("a:" + qui)) { this.envia(w, { t: "expulsat" }); try { w.close(1000, "Expulsat"); } catch (e) {} }
      this.avisaProfe();
    }
  }
  async acaba() {
    const est = this.est;
    if (!est || est.fase === "final") return;
    est.fase = "final";
    await this.desa();
    await this.ctx.storage.setAlarm(Date.now() + 6 * 3600 * 1000);
    this.difon();
    if (est.classe) {
      const cl = this.classificacio();
      const resultats = cl.map((x, k) => ({ alumne: x.nom, punts: x.punts, encerts: x.encerts, total: x.total, posicio: k + 1, detall: x.detall }));
      const reg = this.env.REGISTRE.get(this.env.REGISTRE.idFromName("registre"));
      await reg.fetch(new Request("https://registre/api/resultats-sala", { method: "POST", headers: { "X-Es-Profe": "1" }, body: JSON.stringify({ classe: est.classe, tema: est.nom + (est.tema ? " · " + est.tema : ""), nivell: 0, resultats }) }));
    }
  }
  async webSocketClose(ws) { try { ws.close(); } catch (e) {} const est = await this.carrega(); if (est) { if (est.torns && est.fase === "joc") this.difon(); else this.avisaProfe(); } }
  async webSocketError() {}
}
