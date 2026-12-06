// =============================================================================
// Temes de paraules per al Penjat i la Sopa de lletres, a partir de les dades
// de literatura i dels termes. Cada paraula: { p: paraula, pista: text }.
// =============================================================================
const TEMES_LEXIC = (function () {
  const obra = (o) => o.replace(/ \((poema|oda|article|artículo)\)$/, "");
  const fes = (ll) => ({
    termes: { nom: ll === "ca" ? "Termes literaris" : "Términos literarios", v: TERMES[ll].map((t) => ({ p: t[0], pista: t[1] })) },
    autors: { nom: ll === "ca" ? "Autors" : "Autores", v: LIT.autors.filter((a) => a.ll === ll && a.clau).map((a) => ({ p: a.clau[0], pista: a.nom.replace(/ \(.*\)$/, "") === a.clau[0] ? "«" + obra(a.obres[0]) + "»" : "«" + obra(a.obres[0]) + "» · " + a.dates })) },
    gramatica: { nom: ll === "ca" ? "Gramàtica i retòrica" : "Gramática y retórica", v: GRUPS[ll].flatMap(([g, ps]) => ps.filter((p) => p.length >= 3).map((p) => ({ p, pista: g }))) }
  });
  return { ca: fes("ca"), es: fes("es") };
})();
