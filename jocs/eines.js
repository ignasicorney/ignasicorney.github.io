// =============================================================================
// Eines comunes dels jocs nous: utilitats, triadors (pastilles), mode pissarra,
// rècords i enllaç de tornada (que sobra dins la Bitàcola).
// =============================================================================
(function () {
  "use strict";
  const E = {
    $: (id) => document.getElementById(id),
    esc: (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])),
    barreja(v) { v = v.slice(); for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; } return v; },
    tria: (v) => v[Math.floor(Math.random() * v.length)],
    llegeix(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    desa(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    // Normalitza per comparar respostes: minúscules, sense accents ni signes (la ñ i la ç es mantenen si es demana).
    norm(s, mantenir) {
      let t = String(s || "").toLowerCase().replace(/l·l/g, "ll").replace(/l\.l/g, "ll");
      if (mantenir) t = t.replace(/ñ/g, "\u0001").replace(/ç/g, "\u0002");
      t = t.normalize("NFD").replace(/[̀-ͯ]/g, "");
      if (mantenir) t = t.replace(/\u0001/g, "ñ").replace(/\u0002/g, "ç");
      return t.replace(/[’']/g, "'").replace(/[-–—_.,;:!?¿¡«»"()]/g, " ").replace(/\s+/g, " ").trim();
    },
    // Pastilles: <div data-grup="ll"><button class="pastilla" data-v="ca">…
    pastilles(nom, valor, canvi) {
      const bs = document.querySelectorAll('[data-grup="' + nom + '"] .pastilla');
      const marca = (v) => bs.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
      marca(valor);
      bs.forEach((b) => b.addEventListener("click", () => { marca(b.dataset.v); canvi(b.dataset.v); }));
      return marca;
    },
    record(clau, valor, mesBaix) {
      const ant = Number(E.llegeix("rec-" + clau, "")) || null;
      const nou = ant === null || (mesBaix ? valor < ant : valor > ant);
      if (nou) E.desa("rec-" + clau, String(valor));
      return { nou, rec: nou ? valor : ant };
    },
    registra(r) { if (window.Jocs) Jocs.registra(r); },
    enCurs(r) { if (window.Jocs) Jocs.enCurs(r); },
    abandona() { if (window.Jocs) Jocs.abandona(); },
    pissarra(boto) {
      if (!boto) return;
      boto.addEventListener("click", () => {
        document.body.classList.toggle("pissarra");
        try { if (document.body.classList.contains("pissarra")) { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); } else if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
      });
      document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) document.body.classList.remove("pissarra"); });
    }
  };
  window.E = E;
  document.addEventListener("DOMContentLoaded", () => {
    let dins = true; try { dins = window.self !== window.top; } catch (e) {}
    if (dins) { const a = document.querySelector("header .tornar"); if (a) a.remove(); }
  });
})();
