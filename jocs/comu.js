// =============================================================================
// Comú a tots els jocs: servidor, identificació de l'alumne i registre de
// resultats. Si l'alumne no s'ha identificat, els jocs funcionen igual i no
// s'envia res.
// =============================================================================
(function () {
  "use strict";
  const SERVIDOR = (function () {
    try { const s = localStorage.getItem("jocs-servidor"); if (s) return s.replace(/\/+$/, ""); } catch (e) {}
    return "https://jocs.ignasicorney.workers.dev";
  })();
  const llegeix = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const desa = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  async function api(cami, opcions) {
    opcions = opcions || {};
    const cap = { "Content-Type": "application/json" };
    const clau = opcions.profe ? Jocs.clauProfe() : "";
    if (clau) cap["X-Profe"] = clau;
    const r = await fetch(SERVIDOR + cami, { method: opcions.method || (opcions.body ? "POST" : "GET"), headers: cap, body: opcions.body ? JSON.stringify(opcions.body) : undefined });
    let dades = null;
    try { dades = await r.json(); } catch (e) {}
    if (!r.ok) throw new Error((dades && dades.error) || ("Error " + r.status));
    return dades;
  }

  const Jocs = {
    SERVIDOR,
    api,
    jo() { return llegeix("jocs-jo"); },                        // { classe, classeNom, alumne }
    posaJo(v) { desa("jocs-jo", v); Jocs.pintaJo(); },
    clauProfe() { const c = llegeix("jocs-profe"); return c || ""; },
    posaClauProfe(c) { desa("jocs-profe", c || null); },
    async registra(r) {
      const jo = Jocs.jo();
      if (!jo || !jo.classe || !jo.alumne) return { enviat: false };
      try { await api("/api/resultat", { body: Object.assign({ classe: jo.classe, alumne: jo.alumne }, r) }); return { enviat: true }; }
      catch (e) {
        // Si no hi ha connexió, es guarda i s'envia la propera vegada.
        const cua = llegeix("jocs-cua") || [];
        cua.push(Object.assign({ classe: jo.classe, alumne: jo.alumne }, r));
        desa("jocs-cua", cua.slice(-50));
        return { enviat: false, error: e.message };
      }
    },
    async buidaCua() {
      const cua = llegeix("jocs-cua") || [];
      if (!cua.length) return;
      const resta = [];
      for (const r of cua) { try { await api("/api/resultat", { body: r }); } catch (e) { if (!/llista|desconeguda/.test(e.message)) resta.push(r); } }
      desa("jocs-cua", resta);
    },
    // Caixa petita «Jugues com a …» per a qualsevol joc: <div id="jocs-jo"></div>
    pintaJo() {
      const el = document.getElementById("jocs-jo");
      if (!el) return;
      const jo = Jocs.jo();
      el.className = "jocs-jo";
      el.innerHTML = jo && jo.alumne
        ? '👤 <b>' + esc(jo.alumne) + "</b> · " + esc(jo.classeNom || "") + ' <button type="button" data-jo="canvia">Canvia</button>'
        : '👤 Si vols que el professor vegi els teus resultats, <button type="button" data-jo="entra">identifica\'t</button>';
      el.querySelector("button").addEventListener("click", Jocs.dialegJo);
    },
    dialegJo() {
      let d = document.getElementById("jocs-dialeg");
      if (d) d.remove();
      d = document.createElement("div");
      d.id = "jocs-dialeg";
      d.innerHTML = '<div class="jd-caixa" role="dialog" aria-modal="true" aria-label="Identifica\'t">' +
        '<h2>Qui ets?</h2><p>Escriu el codi de la teva classe (te\'l dona el professor) i tria el teu nom.</p>' +
        '<label>Codi de la classe <input id="jdCodi" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="0000"></label>' +
        '<div id="jdNoms"></div><p id="jdAvis" class="jd-avis"></p>' +
        '<div class="jd-botons">' + (Jocs.jo() ? '<button type="button" id="jdSurt">Deixa de jugar identificat</button>' : "") + '<button type="button" id="jdTanca">Tanca</button></div></div>';
      document.body.appendChild(d);
      const codi = d.querySelector("#jdCodi");
      const jo = Jocs.jo();
      if (jo && jo.classe) codi.value = jo.classe;
      const carrega = async () => {
        const v = codi.value.trim();
        d.querySelector("#jdNoms").innerHTML = ""; d.querySelector("#jdAvis").textContent = "";
        if (!/^\d{4}$/.test(v)) return;
        d.querySelector("#jdAvis").textContent = "Buscant la classe…";
        try {
          const c = await api("/api/classe/" + v);
          d.querySelector("#jdAvis").textContent = "";
          d.querySelector("#jdNoms").innerHTML = "<p><b>" + esc(c.nom) + "</b>: tria el teu nom</p>" + '<div class="jd-llista">' + c.alumnes.map((a) => '<button type="button" class="jd-nom">' + esc(a) + "</button>").join("") + "</div>";
          d.querySelectorAll(".jd-nom").forEach((b) => b.addEventListener("click", () => { Jocs.posaJo({ classe: c.codi, classeNom: c.nom, alumne: b.textContent }); d.remove(); Jocs.buidaCua(); }));
        } catch (e) { d.querySelector("#jdAvis").textContent = e.message === "Failed to fetch" ? "No hi ha connexió amb el servidor." : e.message; }
      };
      codi.addEventListener("input", carrega);
      if (codi.value) carrega();
      d.querySelector("#jdTanca").addEventListener("click", () => d.remove());
      const s = d.querySelector("#jdSurt"); if (s) s.addEventListener("click", () => { Jocs.posaJo(null); d.remove(); });
      d.addEventListener("click", (e) => { if (e.target === d) d.remove(); });
      setTimeout(() => codi.focus(), 30);
    }
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  const estil = document.createElement("style");
  estil.textContent = ".jocs-jo{font-size:.85rem;color:#6b6b66;margin:6px 0}.jocs-jo button,.jd-botons button{font:inherit;color:#b4462c;background:#fff;border:1px solid #e3e1db;border-radius:999px;padding:1px 10px;cursor:pointer}" +
    "#jocs-dialeg{position:fixed;inset:0;background:#0006;display:flex;align-items:center;justify-content:center;z-index:50;padding:12px}" +
    ".jd-caixa{background:#fff;border-radius:14px;padding:18px 20px;max-width:460px;width:100%;max-height:90vh;overflow:auto;font:16px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif;color:#1d1d1b}" +
    ".jd-caixa h2{margin:0 0 6px;font-size:1.2rem}.jd-caixa label{display:block;margin:8px 0}.jd-caixa input{font:inherit;font-size:1.3rem;letter-spacing:.2em;width:7em;padding:6px 10px;border:2px solid #e3e1db;border-radius:10px;margin-left:6px}" +
    ".jd-llista{display:grid;gap:6px;grid-template-columns:1fr 1fr}.jd-nom{font:inherit;text-align:left;padding:8px 10px;border:1px solid #e3e1db;border-radius:10px;background:#f6f5f2;cursor:pointer}.jd-nom:hover{border-color:#b4462c}" +
    ".jd-avis{color:#c33;min-height:1em}.jd-botons{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}@media(max-width:480px){.jd-llista{grid-template-columns:1fr}}";
  document.head.appendChild(estil);
  window.Jocs = Jocs;
  document.addEventListener("DOMContentLoaded", () => { Jocs.pintaJo(); Jocs.buidaCua(); });
})();
