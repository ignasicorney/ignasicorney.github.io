// =============================================================================
// Progrés de l'alumnat (15.12.2026): resum gràfic per alumne i per temes, comú a tots els jocs
// (mode professor › 📊 Resultats). Progres.pinta(element, { alumnes, res, noms }) — res de la més nova a la més antiga.
// =============================================================================
(function () {
  "use strict";
  const NOMS_DEF = { ortografia: "Taller de ortografía", dictats: "Dictats", dictados: "Dictados", "catala-facil": "Català fàcil", preguntes: "Preguntes", directe: "En directe", literatura: "Autors i obres", paraula: "Endevina la paraula", sudoku: "Sudoku", lletres: "Set lletres", scrabble: "Paraules encreuades", municipis: "Quants municipis saps?",
    rosco: "El Rosco", connexions: "Connexions", temps: "Línia del temps", mapa: "Mapa literari", endevina: "Endevina l'autor", poema: "Reconstrueix el poema", sillabes: "Compta les síl·labes", errors: "Caçador d'errors", refranys: "Refranys i falsos amics", penjat: "El penjat", sopa: "Sopa de lletres", trivial: "Trivial", a1: "Primeres passes en català", verbs: "Els verbs", pinball: "Pinball", memory: "Memory de les Gavarres", escacs: "Escacs", tres: "Tres en ratlla", parxis: "Parxís", oca: "El joc de l'oca", domino: "Dominó", dames: "Dames", colors: "Colors!", misteri: "El misteri de l'institut", equips: "Repte per equips", prohibida: "Paraula prohibida", impostor: "L'impostor", solitari: "Solitari", pescamines: "Pescamines", microbis: "Microbis!", pistes: "Pistes secretes", enigmes: "Enigmes de sí o no", histories: "Daus d'històries" };
  let NOMS = NOMS_DEF, AL = null, JOC = null;
  const llegeixL = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const desaL = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const dosD = (n) => String(n).padStart(2, "0");
  const dataHora = (ms) => { const d = new Date(ms); return dosD(d.getDate()) + "." + dosD(d.getMonth() + 1) + "." + d.getFullYear() + " " + dosD(d.getHours()) + ":" + dosD(d.getMinutes()); };
  // 14.12.2026: resum visual (colors de les notes de la Bitàcola: <47 vermell, 47-66 groc, 67-86 verd, ≥87 blau)
  const colorPct = (p) => (p == null ? "#c9c7c0" : p < 47 ? "#d0473a" : p < 67 ? "#e0a800" : p < 87 ? "#2f8f5b" : "#2b6cb0");
  function sparkline(v) {
    if (v.length < 2) return "";
    const W = 96, H = 26, x = (i) => 3 + (i * (W - 6)) / (v.length - 1), y = (p) => H - 3 - (p * (H - 6)) / 100;
    const pts = v.map((p, i) => x(i).toFixed(1) + "," + y(p).toFixed(1)).join(" "), u = v[v.length - 1];
    return '<svg class="dr-spark" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Evolució: ' + v.join(" %, ") + ' %"><title>Evolució de les darreres partides: ' + v.join(" % · ") + ' %</title><line x1="0" x2="' + W + '" y1="' + y(50).toFixed(1) + '" y2="' + y(50).toFixed(1) + '" stroke="#e3e1db" stroke-dasharray="2 3"/><polyline points="' + pts + '" fill="none" stroke="#8a877f" stroke-width="1.5" stroke-linejoin="round"/><circle cx="' + x(v.length - 1).toFixed(1) + '" cy="' + y(u).toFixed(1) + '" r="3" fill="' + colorPct(u) + '"/></svg>';
  }
  function graficResultats(fitxa, ordre) {
    const n = fitxa.length, jugat = fitxa.filter((f) => f.rs.length), amb = fitxa.filter((f) => f.m != null);
    const partides = fitxa.reduce((s, f) => s + f.rs.length, 0);
    const mitjClasse = amb.length ? Math.round(amb.reduce((s, f) => s + f.m, 0) / amb.length) : null;
    const maxP = Math.max(1, ...fitxa.map((f) => f.rs.length));
    const ord = fitxa.slice();
    if (ordre === "mitjana") ord.sort((a, b) => (b.m == null ? -1 : b.m) - (a.m == null ? -1 : a.m));
    else if (ordre === "partides") ord.sort((a, b) => b.rs.length - a.rs.length);
    const pctJ = n ? Math.round((100 * jugat.length) / n) : 0;
    const kpi = '<div class="dr-kpis"><div class="dr-kpi"><span>Han jugat</span><b>' + jugat.length + ' <small>de ' + n + '</small></b><i class="dr-kbar"><i style="width:' + pctJ + '%"></i></i></div>' +
      '<div class="dr-kpi"><span>Partides</span><b>' + partides + "</b><small>" + (jugat.length ? "≈ " + (partides / jugat.length).toFixed(1).replace(".", ",") + " per alumne que juga" : "cap encara") + "</small></div>" +
      '<div class="dr-kpi"><span>Mitjana de la classe</span><b style="color:' + colorPct(mitjClasse) + '">' + (mitjClasse == null ? "—" : mitjClasse + " %") + "</b><small>dels qui han jugat</small></div>" +
      '<div class="dr-kpi"><span>Sense jugar</span><b class="' + (n - jugat.length ? "dr-mal" : "") + '">' + (n - jugat.length) + "</b><small>" + (n - jugat.length ? "alumnes" : "tothom ha jugat ✔") + "</small></div></div>";
    const files = ord.map((f) => {
      const np = f.rs.length;
      const barra = np ? (f.m == null ? '<span class="dr-suau">sense encerts comptats</span>' : '<span class="dr-gbar"><i style="width:' + Math.max(f.m, 2) + "%;background:" + colorPct(f.m) + '"></i></span><b class="dr-gpct" style="color:' + colorPct(f.m) + '">' + f.m + " %</b>") : '<span class="dr-suau">no ha jugat</span>';
      return '<div class="dr-gfila' + (np ? " dr-gclic" : " dr-gzero") + '"' + (np ? ' data-al="' + esc(f.a) + '" title="Què aprèn ' + esc(f.a) + '"' : "") + '><span class="dr-gnom">' + esc(f.a) + (np ? ' <span class="dr-gveu">🔎</span>' : "") + '</span><span class="dr-gpart" title="' + np + ' partides"><i style="width:' + Math.round((100 * np) / maxP) + '%"></i><em class="' + (np ? "" : "dr-mal") + '">' + np + '<span class="dr-gpu"> ' + (np === 1 ? "partida" : "partides") + "</span></em></span>" + '<span class="dr-gmitj">' + barra + '</span><span class="dr-gevol">' + sparkline(f.evol) + '</span><span class="dr-gdata dr-suau">' + (np ? dataHora(f.rs[0].quan) : "") + "</span></div>";
    }).join("");
    return kpi + '<div class="dr-fila dr-gopc"><label class="dr-l">Ordena per <select id="rOrdre"><option value="alfa">llista de la classe</option><option value="mitjana">mitjana d\'encerts</option><option value="partides">partides jugades</option></select></label>' +
      '<span class="dr-llegenda"><i style="background:#d0473a"></i>&lt; 47 %<i style="background:#e0a800"></i>47-66 %<i style="background:#2f8f5b"></i>67-86 %<i style="background:#2b6cb0"></i>≥ 87 %</span></div>' +
      '<div class="dr-graf"><div class="dr-gfila dr-gcap"><span>Alumne</span><span>Partides</span><span>Mitjana d\'encerts</span><span>Evolució</span><span>Darrera vegada</span></div>' + files + "</div>";
  }
  // 15.12.2026: «Què aprèn»: per a cada joc i tema, com li va al principi i ara (primera meitat de les partides i darrera)
  const etTema = (r) => { const j = NOMS[r.joc] || r.joc, t = String(r.tema || "").trim(); return t && t !== j ? j + " · " + t : j; };
  const pctDe = (l) => { const t = l.reduce((s, r) => s + r.total, 0); return t ? Math.round((100 * l.reduce((s, r) => s + r.encerts, 0)) / t) : null; };
  function temesDe(rs) {
    const g = {};
    rs.slice().sort((a, b) => a.quan - b.quan).forEach((r) => { const k = etTema(r); (g[k] = g[k] || []).push(r); });
    return Object.entries(g).map(([k, l]) => {
      const amb = l.filter((r) => r.total > 0);
      const o = { k, n: l.length, amb: amb.length, pct: pctDe(amb), ini: null, ara: null, darrer: l[l.length - 1].quan, estat: "sense" };
      if (!amb.length) return o;
      if (amb.length >= 2) { const m = Math.floor(amb.length / 2); o.ini = pctDe(amb.slice(0, m)); o.ara = pctDe(amb.slice(amb.length - m)); }
      const ara = o.ara != null ? o.ara : o.pct, d = o.ini != null ? o.ara - o.ini : 0;
      o.estat = ara >= 80 ? "domina" : d >= 10 ? "millora" : d <= -10 ? "baixa" : ara < 50 ? "treballar" : "practica";
      return o;
    });
  }
  const ESTATS = { domina: ["✅", "Domina", "#2b6cb0"], millora: ["📈", "Millora", "#2f8f5b"], practica: ["➖", "Hi practica, sense canvis clars", "#8a877f"], baixa: ["📉", "Ha baixat", "#e0a800"], treballar: ["⚠️", "A treballar", "#d0473a"], sense: ["🎲", "Jocs sense encerts comptats", "#8a877f"] };
  function resumAprenentatge(ts) {
    const nom = (e) => ts.filter((t) => t.estat === e).map((t) => t.k);
    const parts = [];
    const dm = ts.filter((t) => t.estat === "domina");
    if (dm.length) parts.push("Domina " + dm.map((t) => t.k + (t.ini != null && t.ara - t.ini >= 10 ? " (ha passat del " + t.ini + " % al " + t.ara + " %)" : "")).join(", ") + ".");
    const mi = ts.filter((t) => t.estat === "millora");
    if (mi.length) parts.push("Millora en " + mi.map((t) => t.k + " (del " + t.ini + " % al " + t.ara + " %)").join(", ") + ".");
    if (nom("baixa").length) parts.push("Ha baixat a " + nom("baixa").join(", ") + ".");
    if (nom("treballar").length) parts.push("Ha de treballar " + nom("treballar").join(", ") + ".");
    return parts.join(" ") || "Encara hi ha poques partides per veure què aprèn.";
  }
  // 15.12.2026: gràfic gran de totes les partides de l'alumne (encerts de cada partida, en ordre de temps)
  function graficAlumne(rs) {
    const l = rs.filter((r) => r.total > 0).slice().sort((a, b) => a.quan - b.quan).slice(-40);
    if (!l.length) return "";
    const W = 640, H = 170, L = 50, R = 10, T = 10, B = 26, v = l.map((r) => Math.round((100 * r.encerts) / r.total));
    const x = (i) => L + (l.length === 1 ? (W - L - R) / 2 : (i * (W - L - R)) / (l.length - 1)), y = (p) => T + ((100 - p) * (H - T - B)) / 100;
    const linia = (p, t) => '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(p) + '" y2="' + y(p) + '" stroke="#e3e1db"' + (p ? ' stroke-dasharray="3 4"' : "") + '/><text x="' + (L - 6) + '" y="' + (y(p) + 4) + '" text-anchor="end" font-size="11" fill="#8a877f">' + t + "</text>";
    return '<div class="dr-agraf"><svg viewBox="0 0 ' + W + " " + H + '" width="100%" role="img" aria-label="Encerts de cada partida">' +
      linia(0, "0") + linia(50, "50 %") + linia(100, "100 %") +
      (l.length > 1 ? '<polyline points="' + v.map((p, i) => x(i).toFixed(1) + "," + y(p).toFixed(1)).join(" ") + '" fill="none" stroke="#8a877f" stroke-width="2" stroke-linejoin="round"/>' : "") +
      v.map((p, i) => '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p).toFixed(1) + '" r="5" fill="' + colorPct(p) + '"><title>' + esc(dataHora(l[i].quan) + " · " + etTema(l[i]) + " · " + p + " %") + "</title></circle>").join("") +
      '<text x="' + L + '" y="' + (H - 6) + '" font-size="11" fill="#8a877f">' + dataHora(l[0].quan).slice(0, 10) + '</text><text x="' + (W - R) + '" y="' + (H - 6) + '" font-size="11" fill="#8a877f" text-anchor="end">' + dataHora(l[l.length - 1].quan).slice(0, 10) + "</text></svg>" +
      '<p class="dr-suau" style="margin:2px 0 0">Cada punt és una partida (encerts en %), de la més antiga a la més nova.</p></div>';
  }
  // Barra de 0 a 100 amb el punt d'«abans» (gris) i el d'«ara» (de color), unides per una fletxa
  function barraEvol(ini, ara) {
    const pt = (p, c, r) => '<i class="dr-bpt" style="left:' + p + "%;background:" + c + (r ? ";width:" + r + "px;height:" + r + "px" : "") + '"></i>';
    if (ini == null) return '<span class="dr-bev"><span class="dr-btr"><i class="dr-bfill" style="width:' + ara + "%;background:" + colorPct(ara) + '"></i></span></span>';
    const a = Math.min(ini, ara), b = Math.max(ini, ara), col = ara > ini ? "#2f8f5b" : ara < ini ? "#d0473a" : "#8a877f";
    return '<span class="dr-bev"><span class="dr-btr"><i class="dr-bseg" style="left:' + a + "%;width:" + (b - a) + "%;background:" + col + '"></i>' + pt(ini, "#c9c7c0", 12) + pt(ara, colorPct(ara), 16) + "</span></span>";
  }
  const pctEtiq = (t) => t.ini != null ? '<span class="dr-bnum"><span class="dr-suau">' + t.ini + ' %</span> → <b style="color:' + colorPct(t.ara) + '">' + t.ara + " %</b></span>" : '<span class="dr-bnum"><b style="color:' + colorPct(t.pct) + '">' + t.pct + ' %</b> <span class="dr-suau">(1 partida)</span></span>';
  const nomJoc = (r) => NOMS[r.joc] || r.joc;
  // Com temesDe, però agrupat per joc
  function jocsDe(rs) {
    const g = {};
    rs.slice().sort((a, b) => a.quan - b.quan).forEach((r) => { const k = nomJoc(r); (g[k] = g[k] || []).push(r); });
    return Object.entries(g).map(([k, l]) => {
      const amb = l.filter((r) => r.total > 0), o = { k, id: l[0].joc, n: l.length, pct: pctDe(amb), ini: null, ara: null, estat: "sense" };
      if (!amb.length) return o;
      if (amb.length >= 2) { const m = Math.floor(amb.length / 2); o.ini = pctDe(amb.slice(0, m)); o.ara = pctDe(amb.slice(amb.length - m)); }
      const ara = o.ara != null ? o.ara : o.pct, d = o.ini != null ? o.ara - o.ini : 0;
      o.estat = ara >= 80 ? "domina" : d >= 10 ? "millora" : d <= -10 ? "baixa" : ara < 50 ? "treballar" : "practica";
      return o;
    });
  }
  const ORDRE = ["treballar", "baixa", "millora", "practica", "domina", "sense"];
  function filesEvol(ts, clic) {
    return ts.sort((x, y) => ORDRE.indexOf(x.estat) - ORDRE.indexOf(y.estat) || y.n - x.n).map((t) => { const e = ESTATS[t.estat]; return '<div class="dr-bfila' + (clic && t.id ? ' dr-gclic" data-joc="' + esc(t.id) + '" title="Detall de ' + esc(t.k) : "") + '"><span class="dr-btema"><b>' + esc(t.k) + (clic && t.id ? ' <span class="dr-gveu">🔎</span>' : "") + '</b><span class="dr-xip" style="background:' + e[2] + '1f;color:' + e[2] + '">' + e[0] + " " + esc(e[1]) + '</span><span class="dr-suau"> ' + t.n + " " + (t.n === 1 ? "partida" : "partides") + "</span></span>" + barraEvol(t.ini, t.ara != null ? t.ara : t.pct) + pctEtiq(t) + "</div>"; }).join("");
  }
  function fitxaAlumne(a, rs) {
    const amb = rs.filter((r) => r.total > 0), preg = amb.reduce((s, r) => s + r.total, 0), pc = pctDe(amb);
    const ts = temesDe(rs), js = jocsDe(rs);
    const tsN = ts.filter((t) => t.estat !== "sense"), jsN = js.filter((t) => t.estat !== "sense"), senseN = js.filter((t) => t.estat === "sense");
    const nomsJ = new Set(js.map((t) => t.k)), ambTemes = tsN.some((t) => !nomsJ.has(t.k));
    const kpi = '<div class="dr-kpis"><div class="dr-kpi"><span>Partides</span><b>' + rs.length + "</b><small>" + (js.length > 1 ? js.length + " jocs" : esc((js[0] || {}).k || "")) + "</small></div>" +
      '<div class="dr-kpi"><span>Preguntes o jugades</span><b>' + preg + "</b><small>amb encerts comptats</small></div>" +
      '<div class="dr-kpi"><span>Encerts</span><b style="color:' + colorPct(pc) + '">' + (pc == null ? "—" : pc + " %") + "</b><small>de tot el que ha fet</small></div>" +
      '<div class="dr-kpi"><span>Darrera vegada</span><b style="font-size:1.05rem">' + (rs.length ? dataHora(rs[0].quan).slice(0, 10) : "—") + "</b><small>" + (rs.length ? dataHora(rs[0].quan).slice(11) : "") + "</small></div></div>";
    return '<div class="dr-rcap"><span class="dr-fila"><button type="button" class="dr-b" id="pgTorna">← Tota la classe</button>' + (JOC ? '<button type="button" class="dr-b" id="pgTotsJ">← Tots els seus jocs</button>' : "") + "</span><h3>" + esc(a) + (JOC ? " · " + esc(NOMS[JOC] || JOC) : "") + "</h3></div>" + kpi +
      graficAlumne(rs) +
      '<p class="dr-aresum">' + esc(resumAprenentatge(ts)) + ' <button type="button" class="dr-b dr-bpetit" id="pgCopia">📋 Copia</button></p>' +
      (js.length > 1 ? '<h3>Per jocs</h3><p class="dr-suau" style="margin:0 0 6px">Toca un joc per veure\'n el detall. Punt gris: com li anava al principi. Punt de color: com li va ara. Verd si ha pujat, vermell si ha baixat.</p><div class="dr-bllista">' + filesEvol(jsN, true) + (senseN.length ? filesEvol(senseN, true) : "") + "</div>" : "") +
      (ambTemes ? "<h3>Per temes</h3>" + (jsN.length > 1 ? "" : '<p class="dr-suau" style="margin:0 0 6px">Punt gris: com li anava al principi. Punt de color: com li va ara. Verd si ha pujat, vermell si ha baixat.</p>') + '<div class="dr-bllista">' + filesEvol(tsN) + "</div>" : "") +
      (senseN.length && js.length < 2 ? '<p class="dr-suau">També hi ha jugat (sense encerts comptats): ' + senseN.map((t) => esc(t.k) + " (" + t.n + ")").join(", ") + ".</p>" : "") +
      (JOC ? '<h3>Les seves partides</h3><div class="dr-tcont"><table class="dr-t2"><tr><th>Quan</th><th>Tema</th><th>Encerts</th><th>Detall</th></tr>' + rs.map((r) => "<tr><td>" + dataHora(r.quan) + "</td><td>" + esc(r.tema || "") + "</td><td>" + (r.total ? '<b style="color:' + colorPct(Math.round(100 * r.encerts / r.total)) + '">' + r.encerts + "/" + r.total + "</b>" : "") + '</td><td class="dr-suau">' + esc(r.detall || "") + "</td></tr>").join("") + "</table></div>" : "");
  }
  function fitxaClasse(per) {
    const g = {};
    Object.entries(per).forEach(([a, rs]) => temesDe(rs).forEach((t) => { if (t.estat === "sense") return; const x = g[t.k] = g[t.k] || { al: 0, ini: [], ara: [], tr: [] }; x.al++; if (t.ini != null) x.ini.push(t.ini); x.ara.push(t.ara != null ? t.ara : t.pct); if (t.estat === "treballar" || t.estat === "baixa") x.tr.push(a); }));
    const mitj = (v) => (v.length ? Math.round(v.reduce((s, y) => s + y, 0) / v.length) : null);
    const l = Object.entries(g).map(([k, x]) => ({ k, al: x.al, ini: mitj(x.ini), ara: mitj(x.ara), tr: x.tr })).sort((a, b) => a.ara - b.ara);
    if (!l.length) return "";
    return '<h3>Temes de la classe (del més fluix al més fort)</h3><div class="dr-bllista">' + l.map((t) => '<div class="dr-bfila"><span class="dr-btema"><b>' + esc(t.k) + '</b><span class="dr-suau"> ' + t.al + " alumne" + (t.al === 1 ? "" : "s") + "</span>" + (t.tr.length ? '<span class="dr-suau dr-btr2">⚠️ ' + esc(t.tr.join(", ")) + "</span>" : "") + "</span>" + barraEvol(t.ini, t.ara) + pctEtiq({ ini: t.ini, ara: t.ara, pct: t.ara }) + "</div>").join("") + "</div>" +
      '<p class="dr-suau">Mitjana dels alumnes que hi han jugat. Toca el nom d\'un alumne (🔎) per veure la seva evolució.</p>';
  }
  // Jocs de la classe (vista global): una fila per joc, que es pot tocar per veure'n només aquell
  function jocsClasse(per) {
    const g = {};
    Object.values(per).forEach((rs) => jocsDe(rs).forEach((t) => { const x = g[t.id] = g[t.id] || { k: t.k, al: 0, n: 0, ini: [], ara: [] }; x.al++; x.n += t.n; if (t.ini != null) x.ini.push(t.ini); const v = t.ara != null ? t.ara : t.pct; if (v != null) x.ara.push(v); }));
    const l = Object.entries(g);
    if (l.length < 2) return "";
    const mitj = (v) => (v.length ? Math.round(v.reduce((s, y) => s + y, 0) / v.length) : null);
    return '<h3>Jocs de la classe</h3><p class="dr-suau" style="margin:0 0 6px">Toca un joc per veure només els seus resultats.</p><div class="dr-bllista">' + l.sort((a, b) => b[1].n - a[1].n).map(([id, x]) => { const ini = mitj(x.ini), ara = mitj(x.ara); return '<div class="dr-bfila dr-gclic" data-jocc="' + esc(id) + '"><span class="dr-btema"><b>' + esc(x.k) + ' <span class="dr-gveu">🔎</span></b><span class="dr-suau"> ' + x.al + " alumne" + (x.al === 1 ? "" : "s") + " · " + x.n + " partides</span></span>" + (ara == null ? '<span class="dr-suau">sense encerts comptats</span><span></span>' : barraEvol(ini, ara) + pctEtiq({ ini, ara, pct: ara })) + "</div>"; }).join("") + "</div>";
  }
  function pinta(el, o) {
    if (!el) return;
    NOMS = Object.assign({}, NOMS_DEF, o.noms || {});
    const per = {};
    (o.alumnes || []).forEach((a) => { per[a] = []; });
    (o.res || []).forEach((r) => { (per[r.alumne] = per[r.alumne] || []).push(r); });
    const refa = () => pinta(el, o);
    if (AL && per[AL]) {
      const rsA = JOC ? per[AL].filter((r) => r.joc === JOC) : per[AL];
      if (JOC && !rsA.length) JOC = null;
      el.innerHTML = fitxaAlumne(AL, JOC ? rsA : per[AL]);
      el.querySelectorAll("[data-joc]").forEach((x) => x.addEventListener("click", () => { JOC = x.dataset.joc; refa(); el.scrollIntoView({ block: "start" }); }));
      const bt = el.querySelector("#pgTotsJ"); if (bt) bt.addEventListener("click", () => { JOC = null; refa(); });
      el.querySelector("#pgTorna").addEventListener("click", () => { AL = null; JOC = null; refa(); });
      el.querySelector("#pgCopia").addEventListener("click", (ev) => { const t = "Què aprèn " + AL + ": " + resumAprenentatge(temesDe(per[AL])); navigator.clipboard.writeText(t).then(() => { ev.target.textContent = "✔ Copiat"; }).catch(() => {}); });
      return;
    }
    AL = null; JOC = null;
    const vista = llegeixL("dr-r-vista", "grafic"), ordre = llegeixL("dr-r-ordre", "alfa");
    const fitxa = Object.entries(per).map(([a, rs]) => {
      const amb = rs.filter((r) => r.total > 0);
      const m = amb.length ? Math.round(100 * amb.reduce((s, r) => s + r.encerts / r.total, 0) / amb.length) : null;
      return { a, rs, m, evol: amb.slice(0, 12).reverse().map((r) => Math.round(100 * r.encerts / r.total)) };
    });
    const taula = '<div class="dr-tcont"><table class="dr-t2"><tr><th>Alumne</th><th>Partides</th><th>Mitjana d\'encerts</th><th>Darrera vegada</th></tr>' +
      fitxa.map((f) => "<tr" + (f.rs.length ? ' class="dr-gclic" data-al="' + esc(f.a) + '"' : "") + "><td>" + esc(f.a) + (f.rs.length ? ' <span class="dr-gveu">🔎</span>' : "") + "</td><td>" + (f.rs.length || '<span class="dr-mal">0</span>') + "</td><td>" + (f.m == null ? "—" : f.m + " %") + "</td><td>" + (f.rs.length ? dataHora(f.rs[0].quan) : "—") + "</td></tr>").join("") + "</table></div>";
    el.innerHTML = '<div class="dr-rcap"><h3>Resum per alumne</h3><span class="dr-seg" data-pg="vista"><button type="button" data-v="grafic" aria-pressed="' + (vista !== "taula") + '">📊 Gràfic</button><button type="button" data-v="taula" aria-pressed="' + (vista === "taula") + '">📋 Taula</button></span></div>' +
      (vista === "taula" ? taula : graficResultats(fitxa, ordre)) + (o.onJoc ? jocsClasse(per) : "") + fitxaClasse(per);
    if (o.onJoc) el.querySelectorAll("[data-jocc]").forEach((x) => x.addEventListener("click", () => o.onJoc(x.dataset.jocc)));
    el.querySelectorAll("[data-al]").forEach((x) => x.addEventListener("click", () => { AL = x.dataset.al; refa(); el.scrollIntoView({ block: "start" }); }));
    el.querySelectorAll('[data-pg="vista"] button').forEach((b) => b.addEventListener("click", () => { desaL("dr-r-vista", b.dataset.v); refa(); }));
    const so = el.querySelector("#rOrdre"); if (so) { so.value = ordre; so.addEventListener("change", () => { desaL("dr-r-ordre", so.value); refa(); }); }
  }
  const estil = document.createElement("style");
  estil.textContent = ".dr-b{font:inherit;padding:6px 14px;border-radius:10px;border:1px solid #b4462c;background:#fff;color:#b4462c;cursor:pointer;white-space:nowrap}.dr-l{margin:4px 0}.dr-l select{font:inherit;padding:6px 10px;border:2px solid #e3e1db;border-radius:10px;margin-left:6px;max-width:100%}.dr-fila{display:flex;gap:10px;flex-wrap:wrap;align-items:center}" +
    ".dr-tcont{overflow-x:auto}.dr-t2{width:100%;border-collapse:collapse;font-size:.95rem}.dr-t2 th{text-align:left;background:#f3f1ec;padding:6px 8px}.dr-t2 td{padding:6px 8px;border-bottom:1px solid #eee;vertical-align:top}.dr-mal{color:#c33;font-weight:700}.dr-suau{color:#6b6b66;font-size:.92rem}.dr-aresum{background:#f6f5f2;border-radius:12px;padding:10px 14px;line-height:1.45;margin:4px 0 8px}" +
      ".dr-rcap{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin:14px 0 8px}.dr-rcap h3{margin:0}.dr-seg{display:inline-flex;border:1px solid #e3e1db;border-radius:999px;overflow:hidden}.dr-seg button{font:inherit;font-size:.9rem;padding:5px 12px;border:0;background:#fff;cursor:pointer}.dr-seg button[aria-pressed=true]{background:#b4462c;color:#fff}" +
      ".dr-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:6px 0 10px}.dr-kpi{background:#f6f5f2;border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;gap:2px}.dr-kpi span{color:#6b6b66;font-size:.88rem}.dr-kpi b{font-size:1.7rem;line-height:1.1;font-variant-numeric:tabular-nums}.dr-kpi b small{font-size:.95rem;color:#6b6b66;font-weight:400}.dr-kpi>small{color:#6b6b66;font-size:.8rem}.dr-kbar{display:block;height:6px;border-radius:3px;background:#e3e1db;margin-top:6px;overflow:hidden}.dr-kbar i{display:block;height:100%;background:#2f8f5b}" +
      ".dr-gopc{justify-content:space-between}.dr-gopc .dr-l{margin:4px 0}.dr-llegenda{font-size:.85rem;color:#6b6b66;display:flex;align-items:center;gap:4px;flex-wrap:wrap}.dr-llegenda i{display:inline-block;width:10px;height:10px;border-radius:3px;margin:0 2px 0 8px}" +
      ".dr-graf{margin:4px 0 12px}.dr-gfila{display:grid;grid-template-columns:minmax(130px,1.3fr) minmax(70px,.7fr) minmax(150px,2fr) 104px 140px;gap:12px;align-items:center;padding:7px 8px;border-bottom:1px solid #eee}.dr-gcap{background:#f3f1ec;font-weight:700;font-size:.9rem;border-radius:8px 8px 0 0}.dr-gzero .dr-gnom{color:#8a877f}" +
      ".dr-gpart{position:relative;height:20px;display:flex;align-items:center}.dr-gpart i{position:absolute;left:0;top:4px;bottom:4px;background:#efe7e2;border-radius:4px}.dr-gpart em{position:relative;font-style:normal;font-variant-numeric:tabular-nums;padding-left:6px}" +
      ".dr-gmitj{display:flex;align-items:center;gap:8px}.dr-gbar{flex:1;height:14px;background:#f0eee9;border-radius:7px;overflow:hidden}.dr-gbar i{display:block;height:100%;border-radius:7px}.dr-gpct{min-width:3.2em;text-align:right;font-variant-numeric:tabular-nums}.dr-gdata{font-size:.85rem;white-space:nowrap;font-variant-numeric:tabular-nums}.dr-spark{display:block}.dr-gpu{display:none}" +
      ".dr-agraf{background:#fbfaf7;border:1px solid #eeece6;border-radius:12px;padding:8px 10px;margin:4px 0 10px}.dr-bpetit{padding:2px 10px!important;font-size:.85rem!important;margin-left:6px}" +
      ".dr-bllista{margin:4px 0 10px}.dr-bfila{display:grid;grid-template-columns:minmax(160px,1.4fr) minmax(140px,2fr) 120px;gap:12px;align-items:center;padding:8px 4px;border-bottom:1px solid #eeece6}" +
      ".dr-btema{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}.dr-btr2{flex-basis:100%;font-size:.85rem}.dr-xip{font-size:.78rem;padding:1px 8px;border-radius:999px;white-space:nowrap}" +
      ".dr-bev{display:block}.dr-btr{position:relative;display:block;height:12px;background:#f0eee9;border-radius:6px}.dr-bfill{position:absolute;left:0;top:0;bottom:0;border-radius:6px}.dr-bseg{position:absolute;top:3px;height:6px;border-radius:3px}" +
      ".dr-bpt{position:absolute;top:50%;width:12px;height:12px;border-radius:50%;transform:translate(-50%,-50%);border:2px solid #fff;box-shadow:0 0 0 1px #0002}.dr-bnum{text-align:right;white-space:nowrap}" +
      "@media(max-width:760px){.dr-bfila{grid-template-columns:1fr auto}.dr-bev{grid-column:1/-1;grid-row:2}}" +
      ".dr-cons{border-bottom:1px solid #eeece6;padding:7px 4px;margin:0!important}.dr-cons summary{cursor:pointer;font-weight:700}.dr-cons summary .dr-suau{font-weight:400}" +
      ".dr-gclic{cursor:pointer}.dr-gclic:hover{background:#f6f5f2}.dr-gveu{font-size:.8em;opacity:.55}.dr-aresum{background:#f6f5f2;border-radius:12px;padding:10px 14px;line-height:1.45;margin:4px 0 8px}" +
      ".dr-alleg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:.85rem;color:#6b6b66;margin:10px 0 4px}.dr-alst{margin:4px 0 12px}.dr-afila{display:grid;grid-template-columns:28px 1fr auto;gap:10px;align-items:center;padding:7px 4px;border-bottom:1px solid #eeece6}.dr-aest{font-size:1.1rem;text-align:center}.dr-adet{padding-left:18px;font-size:.92rem}.dr-adet li{margin:4px 0}" +
      "@media(max-width:760px){.dr-afila{grid-template-columns:24px 1fr}.dr-afila>span:last-child{grid-column:2}}" +
      "@media(max-width:760px){.dr-kpis{grid-template-columns:1fr 1fr}.dr-gcap{display:none}.dr-gfila{grid-template-columns:1fr auto;gap:4px 10px}.dr-gnom{font-weight:700}.dr-gmitj{grid-column:1/-1}.dr-gevol{grid-column:1}.dr-gdata{text-align:right}.dr-gpart{justify-content:flex-end}.dr-gpart i{display:none}.dr-gpu{display:inline!important}}";
  document.head.appendChild(estil);
  // 23.12.2026: qui entra al material de consulta (mapes, teoria i fitxes), quant de temps i si després practica
  const durada = (s) => (s < 60 ? s + " s" : Math.round(s / 60) + " min");
  function consultes(el, o) {
    if (!el) return;
    const per = {}, mat = {}; (o.alumnes || []).forEach((a) => { per[a] = { v: [], pr: 0 }; });
    (o.res || []).slice().sort((a, b) => a.quan - b.quan).forEach((r) => {
      const p = per[r.alumne] = per[r.alumne] || { v: [], pr: 0 }, u = p.v[p.v.length - 1], s = r.punts | 0;
      if (u && u.tema === r.tema && r.quan - u.quan < 600000 + s * 1000 && !/^Ficha/.test(r.tema)) { u.s += s; u.quan = r.quan; }   // la mateixa consulta, amb una pausa curta
      else p.v.push({ tema: r.tema || "", s, quan: r.quan, detall: r.detall || "" });
    });
    (o.partides || []).forEach((r) => { if (per[r.alumne] && (r.joc === "ortografia" || /^Repaso de 4\.º/.test(r.tema || ""))) per[r.alumne].pr++; });
    Object.entries(per).forEach(([a, p]) => p.v.forEach((v) => { const m = mat[v.tema] = mat[v.tema] || { al: new Set(), n: 0, s: 0 }; m.al.add(a); m.n++; m.s += v.s; }));
    const noms = Object.keys(per), han = noms.filter((a) => per[a].v.length), no = noms.filter((a) => !per[a].v.length), tot = han.reduce((s, a) => s + per[a].v.reduce((x, v) => x + v.s, 0), 0), nv = han.reduce((s, a) => s + per[a].v.length, 0);
    const suma = (v) => v.reduce((x, y) => x + y.s, 0);
    el.innerHTML = '<div class="dr-kpis"><div class="dr-kpi"><span>Hi han entrat</span><b>' + han.length + " <small>de " + noms.length + '</small></b></div><div class="dr-kpi"><span>Consultes</span><b>' + nv + '</b></div><div class="dr-kpi"><span>Temps total</span><b>' + durada(tot) + '</b></div><div class="dr-kpi"><span>Sense entrar-hi</span><b class="' + (no.length ? "dr-mal" : "") + '">' + no.length + "</b></div></div>" +
      '<p class="dr-suau">Compta quan un alumne identificat obre un mapa o la teoria d\'una unitat (5 segons o més) o prepara una fitxa. «Pràctica» són les partides al Taller de ortografía i al Repaso de 4.º.</p>' +
      (no.length ? '<p><b>No hi han entrat:</b> ' + esc(no.join(", ")) + ".</p>" : "") +
      "<h3>Per alumne</h3>" + (han.length ? han.sort((a, b) => per[b].v.length - per[a].v.length).map((a) => { const v = per[a].v; return '<details class="dr-cons"><summary>' + esc(a) + ' <span class="dr-suau">' + v.length + (v.length === 1 ? " consulta" : " consultes") + " · " + durada(suma(v)) + " · pràctica: " + per[a].pr + (per[a].pr ? "" : " ⚠️") + " · " + dataHora(v[v.length - 1].quan) + '</span></summary><div class="dr-tcont"><table class="dr-t2"><tr><th>Quan</th><th>Material</th><th>Temps</th></tr>' + v.slice().reverse().map((x) => "<tr><td>" + dataHora(x.quan) + "</td><td>" + esc(x.tema) + (x.detall ? '<br><span class="dr-suau">' + esc(x.detall) + "</span>" : "") + "</td><td>" + (x.s ? durada(x.s) : "—") + "</td></tr>").join("") + "</table></div></details>"; }).join("") : '<p class="dr-suau">Encara no hi ha entrat ningú.</p>') +
      (nv ? '<h3>Per material</h3><div class="dr-tcont"><table class="dr-t2"><tr><th>Material</th><th>Alumnes</th><th>Consultes</th><th>Temps</th></tr>' + Object.entries(mat).sort((a, b) => b[1].al.size - a[1].al.size || b[1].n - a[1].n).map(([k, m]) => "<tr><td>" + esc(k) + "</td><td>" + m.al.size + "</td><td>" + m.n + "</td><td>" + (m.s ? durada(m.s) : "—") + "</td></tr>").join("") + "</table></div>" : "");
  }
  window.Progres = { consultes, pinta, temesDe, noms: () => NOMS_DEF, reinicia() { AL = null; JOC = null; } };
})();
