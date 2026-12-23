// =============================================================================
// LLUNARI: LA LLUNA SEGONS LA TRADICIÓ I LA BIODINÀMICA — Bitàcola · 23.12.2026
// La posició de la Lluna es calcula aquí mateix (Meeus, cap. 47, abreujat); no surt de cap almanac ni web.
// Les regles són un resum propi, contrastat (23.12.2026) amb els Lunario 2013, 2019 i 2025 de Michel Gros i el calendari biodinàmic
// 2023 de Maria Thun: hi quadren els signes, les constel·lacions, l'ascendent/descendent, el perigeu i els nodes.
// Es carrega després de sants.js.
// =============================================================================
(function () {
  if (!window.SantsLluna) return;
  const R = Math.PI / 180, sin = g => Math.sin(g * R), cos = g => Math.cos(g * R), n360 = x => ((x % 360) + 360) % 360;
  const H = 3600000, DIA = 24 * H;
  // [D, M, M', F, longitud (1e-6 graus), distància (1e-3 km)]
  const LR = [[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],
    [2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],
    [2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],
    [1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884]];
  // [D, M, M', F, latitud]
  const B = [[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200]];
  function pos(t) {
    const T = ((t + 69000) / 86400000 + 2440587.5 - 2451545) / 36525;
    const L = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T, D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T, M = 357.5291092 + 35999.0502909 * T,
      Q = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T, F = 93.272095 + 483202.0175233 * T - 0.0036539 * T * T, E = 1 - 0.002516 * T;
    let l = 0, r = 0, b = 0;
    LR.forEach(c => { const a = c[0] * D + c[1] * M + c[2] * Q + c[3] * F, e = Math.pow(E, Math.abs(c[1])); l += c[4] * e * sin(a); r += c[5] * e * cos(a); });
    B.forEach(c => { b += c[4] * Math.pow(E, Math.abs(c[1])) * sin(c[0] * D + c[1] * M + c[2] * Q + c[3] * F); });
    const lon = n360(L + l / 1e6 - 0.0048 * sin(125.04 - 1934.136 * T)), lat = b / 1e6, ob = 23.4393 - 0.013 * T;
    return { lon, lat, dist: 385000.56 + r / 1000, dec: Math.asin(sin(lat) * cos(ob) + cos(lat) * sin(ob) * sin(lon)) / R, j2000: n360(lon - 1.39697 * T) };
  }
  // Saturn vist des de la Terra (elements de Kepler del JPL, 1800-2050). La seva quadratura (90°) amb la Lluna és l'únic
  // aspecte planetari que explica dies desfavorables tant al Lunario 2013 com al 2019 i al 2025; dura unes quatre hores per banda.
  function orbita(a, e, L, w, O, I) {
    const M = n360(L - w); let E = M; for (let i = 0; i < 6; i++) E = M + e / R * sin(E);
    const x = a * (cos(E) - e), y = a * Math.sqrt(1 - e * e) * sin(E), u = w - O;
    const p = x * cos(u) - y * sin(u), q = x * sin(u) + y * cos(u);
    return [p * cos(O) - q * cos(I) * sin(O), p * sin(O) + q * cos(I) * cos(O)];
  }
  function saturn(t) {
    const T = (t / 86400000 + 2440587.5 - 2451545) / 36525;
    const s = orbita(9.53667594 - 0.0012506 * T, 0.05386179 - 0.00050991 * T, 49.95424423 + 1222.49362201 * T, 92.59887831 - 0.41897216 * T, 113.66242448 - 0.28867794 * T, 2.48599187 + 0.00193609 * T),
      e = orbita(1.00000261 + 0.00000562 * T, 0.01671123 - 0.00004392 * T, 100.46457166 + 35999.37244981 * T, 102.93768193 + 0.32327364 * T, 0, 0);
    return n360(Math.atan2(s[1] - e[1], s[0] - e[0]) / R + 1.39697 * T);
  }
  const quad = t => cos(pos(t).lon - saturn(t)) > 0;          // canvia de signe just a la quadratura
  const foraSat = t => Math.abs(cos(pos(t).lon - saturn(t))) > sin(2.2);

  // Constel·lacions reals, de mida desigual (biodinàmica): on comença cadascuna (longitud J2000)
  const CONST = [[29.4, "Àries", 3], [53.5, "Taure", 0], [89.5, "Bessons", 1], [117.4, "Cranc", 2], [138.5, "Lleó", 3], [173.4, "Verge", 0], [219.4, "Balança", 1], [237.4, "Escorpió", 2], [268.7, "Sagitari", 3], [298.4, "Capricorn", 0], [326.4, "Aquari", 1], [351.6, "Peixos", 2]];
  const TIPUS = [
    { i: "🥕", n: "arrel", q: "pastanaga, rave, ceba, all, patata" }, { i: "🌸", n: "flor", q: "flors, bròquil, coliflor, carxofa" },
    { i: "🥬", n: "fulla", q: "enciam, espinacs, bledes, cols" }, { i: "🍅", n: "fruit i llavor", q: "tomàquet, pebrot, mongeta, pèsol, fruiters" }];
  // Signes del zodíac (30° cadascun) i la part del cos que els atribueix la tradició
  const SIGNES = [["Àries", "el crani, la cara, els ulls i la mandíbula superior"], ["Taure", "el coll, la gola, les orelles i la mandíbula inferior"], ["Bessons", "els braços, les mans i els pulmons"], ["Cranc", "l'esòfag, l'estómac i el pit"], ["Lleó", "el cor i les vèrtebres dorsals"], ["Verge", "el ventre i els budells"],
    ["Balança", "els ronyons i la zona lumbar"], ["Escorpió", "la bufeta, els genitals, el recte i el nas"], ["Sagitari", "els malucs, la pelvis i les cuixes"], ["Capricorn", "els genolls, la pell i els ossos"], ["Aquari", "les cames i els turmells"], ["Peixos", "els peus"]];
  const constel = t => { const x = pos(t).j2000; let k = 11; CONST.forEach((c, i) => { if (x >= c[0]) k = i; }); return k; };
  const signe = t => Math.floor(pos(t).lon / 30);
  const puja = t => pos(t + 600000).dec > pos(t - 600000).dec;
  const allunya = t => pos(t + 600000).dist > pos(t - 600000).dist;
  const nord = t => pos(t).lat > 0;

  const F = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const local = t => { const p = {}; F.formatToParts(new Date(t)).forEach(x => { p[x.type] = x.value; }); return { iso: p.year + "-" + p.month + "-" + p.day, h: p.hour + "." + p.minute + " h" }; };
  const inici = iso => { const u = Date.parse(iso + "T00:00:00Z"); return local(u - 2 * H).iso === iso ? u - 2 * H : u - H; };
  const sum = (iso, n) => new Date(Date.parse(iso + "T00:00:00Z") + n * DIA).toISOString().slice(0, 10);
  // Moments en què canvia una funció entre a i b
  function canvis(f, a, b) {
    const l = []; let v = f(a);
    for (let t = a; t < b; t += 3 * H) {
      const u = Math.min(t + 3 * H, b), w = f(u);
      if (w !== v) { let x = t, y = u; while (y - x > 30000) { const m = (x + y) / 2; if (f(m) === v) x = m; else y = m; } l.push({ t: y, de: v, a: w }); v = w; }
    }
    return l;
  }
  const mem = {};
  function dia(iso) {
    if (mem[iso]) return mem[iso];
    const a = inici(iso), b = inici(sum(iso, 1)) - 1000, evita = [];
    canvis(allunya, a, b).filter(c => c.a).forEach(c => evita.push("el perigeu, la Lluna més a prop (" + local(c.t).h + ")"));
    canvis(nord, a, b).forEach(c => evita.push("el node lunar (" + local(c.t).h + ")"));
    const sat = canvis(quad, a, b)[0];
    return (mem[iso] = { sat: sat ? local(sat.t).h : "", con: constel(a), cc: canvis(constel, a, b)[0], sig: signe(a), cs: canvis(signe, a, b)[0], asc: puja(a), ca: canvis(puja, a, b)[0], evita });
  }
  const creix = iso => { const l = SantsLluna.lluna(iso); return l.n === "Lluna nova" ? "nova" : l.n === "Lluna plena" ? "plena" : /creixent/.test(l.n) ? "creixent" : "minvant"; };

  const dm = iso => iso.slice(8) + "." + iso.slice(5, 7), ap = d => /^(01|11)/.test(d) ? "l'" + d : "el " + d;
  // «del 02.01 al 06.01», amb l'article apostrofat davant de l'1 i de l'11
  const interval = (x, y) => x === y ? ap(dm(x)) : (/^(01|11)/.test(dm(x)) ? "de l'" : "del ") + dm(x) + (/^(01|11)/.test(dm(y)) ? " a l'" : " al ") + dm(y);
  const llista = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " i " + l[l.length - 1];
  const trams = (dies, f) => { const o = []; let i = null, p = null; dies.forEach(d => { if (f(d)) { if (!i) i = d; p = d; } else if (i) { o.push(interval(i, p)); i = null; } }); if (i) o.push(interval(i, p)); return llista(o) || "cap dia"; };

  const NOTA = '<p class="font">Tradició popular i biodinàmica, no consell mèdic. La gran majoria d\'estudis, alguns amb milers de pacients, no han trobat que la Lluna influeixi en el resultat de les operacions: la data l\'ha de decidir el metge o el dentista, i no s\'ha d\'ajornar res per la Lluna. Regles resumides del Lunario de Michel Gros i del calendari biodinàmic de Maria Thun, amb la Lluna calculada per a cada any; dels planetes només s\'hi compta la quadratura amb Saturn; els almanacs hi afegeixen altres aspectes.</p>';
  const P = (t, x) => '<p><span class="hort-t">' + t + "</span>" + x + "</p>";

  // Dents i cabells (deduït dels quadres del Lunario 2013 i 2019, comprovats dia per dia) · ungles, durícies i operacions (text del mateix llibre)
  const EXTR = [5, 6, 9, 10], treu = (t, k) => EXTR.includes(k) && (k !== 9 || puja(t)), IMPL = [4, 5, 6, 8], DENT_NO = [7, 11], UNGLA = [1, 2, 5, 6, 9, 10];
  const OPERA = [1, 2, 5, 6, 9, 10], PENTINA = [1, 4, 5, 8], PERMAN = [0, 1, 4, 5, 8, 9], GRUIX = [1, 4, 5, 8];
  // Sagitari (8) hi entra al Lunario 2025; al 2013 i al 2019 encara no hi era: mana l'edició més recent
  const caiguda = (c, k) => k === 4 || k === 5 || k === 8 || (k === 1 && c === "creixent");
  // Dies que el Lunario evita per operar: la lluna plena, la nova i els dies del costat
  const evitaOp = iso => [-1, 0, 1].some(n => ["plena", "nova"].includes(creix(sum(iso, n))));
  // Entre el quart minvant i la lluna nova (tosca i amalgames)
  const finalMin = iso => { const l = SantsLluna.lluna(iso); return l.i === "🌘" || l.i === "🌗"; };
  function diaHTML(iso) {
    const d = dia(iso), c = creix(iso), T = k => TIPUS[CONST[k][2]];
    const mateix = d.cc && CONST[d.cc.a][2] === CONST[d.con][2];
    const org = T(d.con).i + " Dia de sembrar i treballar plantes " + (T(d.con).n === "arrel" ? "d'" : "de ") + "<b>" + T(d.con).n + "</b> (" + T(d.con).q + "), Lluna a la constel·lació de " + CONST[d.con][1] +
      (d.cc && !mateix ? ", fins a les " + local(d.cc.t).h + "; després, " + T(d.cc.a).i + " <b>" + T(d.cc.a).n + "</b> (" + T(d.cc.a).q + "), a " + CONST[d.cc.a][1] : "") + ".";
    const nomA = x => x ? "ascendent" : "descendent", fer = x => x ? "empeltar i collir fruita i verdura de fulla" : "plantar, trasplantar, podar, adobar i collir arrels";
    const asc = "Lluna <b>" + nomA(d.asc) + "</b>: bona per " + fer(d.asc) + (d.ca ? ". A partir de les " + local(d.ca.t).h + ", <b>" + nomA(d.ca.a) + "</b>: " + fer(d.ca.a) : "") + ".";
    const S = SIGNES[d.sig], zod = "Lluna al signe " + (/^[ÀAE]/.test(S[0]) ? "d'" : "de ") + S[0] + " (" + S[1] + ")" + (d.cs ? "; des de les " + local(d.cs.t).h + ", " + SIGNES[d.cs.a][0] + " (" + SIGNES[d.cs.a][1] + ")" : "");
    const fase = "Lluna <b>" + c + "</b>.";
    // Moment del migdia: fase + ascendent/descendent + constel·lació
    const M = inici(iso) + 12 * H, up = puja(M), S2 = signe(M), min = c === "minvant", cab = [];
    if (c === "creixent" && up) cab.push("bon dia perquè creixin <b>de pressa</b> i per tenyir-los");
    if (min && !up) cab.push("bon dia perquè creixin <b>a poc a poc</b> i per a les puntes obertes");
    if (min && GRUIX.includes(S2)) cab.push("bon dia perquè surtin <b>més gruixuts i forts</b>");
    if (caiguda(c, S2)) cab.push("bon dia per <b>retardar-ne la caiguda</b>");
    if (c === "creixent" && PENTINA.includes(S2)) cab.push("bon dia perquè quedin <b>fàcils de pentinar</b>");
    if (min && PERMAN.includes(S2)) cab.push("bon dia per fer-se la <b>permanent</b>");
    if (!up && CONST[constel(M)][2] === 0) cab.push("bon dia per <b>enfortir-los</b>, segons Maria Thun");
    const avis = [d.evita.length ? "hi ha hores a evitar (perigeu o node)" : "", d.sat ? "val més evitar unes quatre hores abans i després de les " + d.sat + " (quadratura amb Saturn)" : ""].filter(Boolean).join(" i ");
    const cabT = (cab.length ? cab.join("; ") : "cap indicació especial") + (avis ? ". Aquest dia, però, " + avis : "");
    const dep = "<b>Depilació:</b> " + (up ? "millor esperar la lluna descendent." : min ? "molt bon dia (descendent i minvant): el pèl triga més a sortir." : "bon dia (descendent).");
    const ung = "<b>Ungles:</b> " + (min && UNGLA.includes(S2) && !d.evita.length ? "bon dia per tallar-les i que quedin fortes." : "no és dels dies indicats (minvant, amb la Lluna en signe de terra o d'aire).") +
      (min && [1, 9].includes(S2) ? "<br><b>Durícies i ulls de poll:</b> bon dia." : "");
    const pell = "<b>Neteja de la pell:</b> " + (up ? "millor amb la descendent." : "bon dia (descendent).") + "<br><b>Massatge:</b> " + (c === "creixent" && up ? "ideal si és vigoritzant." : min && !up ? "ideal si és relaxant." : "sense cap indicació especial.");
    const den = [];
    if (treu(M, S2)) den.push("bon dia per <b>treure una dent o matar el nervi</b>");
    if (S2 === 1) den.push("bon dia per treure una dent o matar el nervi <b>només a dalt</b>; res a la mandíbula de baix");
    if (IMPL.includes(S2)) den.push((S2 === 5 || S2 === 6 ? "molt bon dia" : "bon dia") + " per a <b>implants i corones</b>" + (S2 === 5 || S2 === 6 ? " i per als <b>empastaments</b>" : ""));
    if (finalMin(iso) && UNGLA.includes(S2)) den.push("bon dia per a la <b>neteja de la tosca</b>");
    if (S2 === 0) den.push("s'evita tocar la mandíbula de dalt");
    if (DENT_NO.includes(S2)) den.push("dia que més val evitar");
    const denT = (den.join("; ") || "dia neutre") + (avis ? ". Però " + avis : "") + ". " + zod;
    const op = [];
    if (evitaOp(iso)) op.push("dia que el Lunari evita (a tocar de la lluna plena o de la nova)");
    else op.push(OPERA.includes(S2) ? "signe favorable" + (min ? ", i encara més perquè és minvant" : "") : "signe que el Lunari no recomana");
    if (avis) op.push(avis);
    return '<div class="hort-g">' +
      P("🌱 Hort i jardí", org + "<br>" + asc + (d.evita.length ? "<br>⚠️ Millor no treballar l'hort unes hores abans i després: " + d.evita.join(" i ") + "." : "")) +
      P("✂️ Cabells", "Lluna <b>" + c + "</b> i <b>" + nomA(up) + "</b>: " + cabT + ".") +
      P("💅 Ungles i depilació", dep + "<br>" + ung) +
      P("🧴 Pell i massatges", pell) +
      P("🦷 Dentista", denT[0].toUpperCase() + denT.slice(1) + ".") +
      P("🏥 Operacions", (x => x[0].toUpperCase() + x.slice(1))(op.join("; ")) + ". No s'opera la part del cos del signe on és la Lluna. " + zod + ".") +
      "</div>" + NOTA;
  }
  function mesHTML(primer) {
    const dies = []; for (let d = primer; d.slice(0, 7) === primer.slice(0, 7); d = sum(d, 1)) dies.push(d);
    
    // A migdia, perquè cada dia compti un sol cop
    const mig = d => inici(d) + 12 * H, tip = k => trams(dies, d => CONST[constel(mig(d))][2] === k);
    const ev = dies.filter(d => dia(d).evita.length).map(d => ap(dm(d)));
    const sg = (l, f) => trams(dies, d => foraSat(mig(d)) && l.includes(signe(mig(d))) && (!f || creix(d) === f));
    const T2 = d => CONST[constel(mig(d))][2], qui = (f, u, k, cab) => trams(dies, d => (!f || creix(d) === f) && (!f || !cab || foraSat(mig(d))) && puja(mig(d)) === u && (k === undefined || T2(d) === k));
    // Operacions: trams de dies seguits amb la Lluna al mateix signe, en ordre de data
    const hores = d => dia(d).evita.length > 0 || !!dia(d).sat;
    const opera = f => {
      const o = [];
      dies.forEach(d => {
        const k = signe(mig(d));
        if (creix(d) !== f || !OPERA.includes(k) || evitaOp(d) || hores(d)) return;
        const u = o[o.length - 1];
        if (u && u.k === k && sum(u.y, 1) === d) u.y = d; else o.push({ k, x: d, y: d });
      });
      return o.map(u => interval(u.x, u.y) + " (" + SIGNES[u.k][0] + ": " + SIGNES[u.k][1] + ")").join("; ") || "cap dia";
    };
    return '<div class="hort-g">' +
      P("🌱 Hort: feines", "<b>Empeltar i collir fruita i verdura de fulla</b> (ascendent): " + trams(dies, d => puja(mig(d))) + ".<br><b>Plantar, trasplantar, podar i adobar</b> (descendent): " + trams(dies, d => !puja(mig(d))) + "." +
        (ev.length ? "<br><b>Dies amb hores a evitar</b> (nodes i perigeu): " + llista(ev) + "." : "")) +
      P("🌿 Hort: què sembrar", TIPUS.map((t, k) => t.i + " <b>" + t.n[0].toUpperCase() + t.n.slice(1) + ":</b> " + tip(k) + ".").join("<br>")) +
      P("✂️ Cabells", "<b>Creixement ràpid i tenyir</b> (creixent i ascendent): " + qui("creixent", true, undefined, true) + ".<br><b>Creixement lent i puntes obertes</b> (minvant i descendent): " + qui("minvant", false, undefined, true) +
        ".<br><b>Més gruixuts i forts</b> (minvant): " + sg(GRUIX, "minvant") + ".<br><b>Retardar-ne la caiguda:</b> " + trams(dies, d => foraSat(mig(d)) && caiguda(creix(d), signe(mig(d)))) +
        ".<br><b>Fàcils de pentinar</b> (creixent): " + sg(PENTINA, "creixent") + ".<br><b>Permanent</b> (minvant): " + sg(PERMAN, "minvant") + ".<br><b>Enfortir-los, segons Maria Thun</b> (arrel i descendent): " + qui("", false, 0) + ".") +
      P("💅 Ungles i depilació", "<b>Depilació, els millors dies</b> (minvant i descendent): " + qui("minvant", false) + ".<br><b>Depilació, dies bons</b> (creixent i descendent): " + qui("creixent", false) +
        ".<br><b>Ungles fortes</b> (minvant, signes de terra o d'aire): " + trams(dies, d => creix(d) === "minvant" && UNGLA.includes(signe(mig(d))) && !dia(d).evita.length) + ".<br><b>Durícies i ulls de poll</b> (minvant, Taure o Capricorn): " + trams(dies, d => creix(d) === "minvant" && [1, 9].includes(signe(mig(d)))) + ".") +
      P("🦷 Dentista", "<b>Treure dents o matar el nervi:</b> " + trams(dies, d => foraSat(mig(d)) && treu(mig(d), signe(mig(d)))) + ".<br><b>Només a dalt:</b> " + sg([1]) + ".<br><b>Implants i corones:</b> " + sg(IMPL) + "; els millors, i també per als <b>empastaments</b>, " + sg([5, 6]) + ".<br><b>Neteja de la tosca:</b> " + trams(dies, d => finalMin(d) && UNGLA.includes(signe(mig(d)))) + ".<br><b>Més val evitar:</b> " + trams(dies, d => DENT_NO.includes(signe(mig(d)))) + ".") +
      P("🧴 Pell i massatges", "<b>Neteja de la pell</b> (descendent): " + trams(dies, d => !puja(mig(d))) + ".<br><b>Massatge vigoritzant</b> (creixent i ascendent): " + qui("creixent", true) + ".<br><b>Massatge relaxant</b> (minvant i descendent): " + qui("minvant", false) + ".") +
      P("🏥 Operacions", "<b>Els millors dies</b> (minvant): " + opera("minvant") + ".<br><b>Dies favorables</b> (creixent): " + opera("creixent") + ".<br>Entre parèntesis, el signe de la Lluna i la part del cos que aquells dies no s'opera.<br>⚠️ <b>Dies a evitar</b><br><b>Lluna plena, nova i dies del costat:</b> " + trams(dies, evitaOp) +
        ".<br><b>Perigeu, node o quadratura amb Saturn</b> (unes hores; l'hora surt a la vista del dia): " + trams(dies, d => !evitaOp(d) && hores(d)) +
        ".<br><b>Signe no recomanat</b> (Àries, Cranc, Lleó, Escorpió, Sagitari o Peixos): " + trams(dies, d => !evitaOp(d) && !hores(d) && !OPERA.includes(signe(mig(d)))) + ".") +
      "</div>" + NOTA;
  }
  window.Llunari = { diaHTML, mesHTML, dia, pos, saturn, constel, puja, regles: { treu, foraSat, creix, signe, evitaOp, caiguda, EXTR, IMPL, UNGLA, OPERA, PENTINA, PERMAN, GRUIX } };
})();
