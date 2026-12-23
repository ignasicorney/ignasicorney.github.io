// =============================================================================
// LLUNARI: LA LLUNA SEGONS LA TRADICIÓ I LA BIODINÀMICA — Bitàcola · 23.12.2026
// La posició de la Lluna es calcula aquí mateix (Meeus, cap. 47, abreujat); no surt de cap almanac ni web.
// Les regles són un resum propi de la tradició popular i biodinàmica. Es carrega després de sants.js.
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
  // Constel·lacions reals, de mida desigual (biodinàmica): on comença cadascuna (longitud J2000)
  const CONST = [[29, "Àries", 3], [53.5, "Taure", 0], [90.2, "Bessons", 1], [118, "Cranc", 2], [138.1, "Lleó", 3], [173.9, "Verge", 0], [217.8, "Balança", 1], [241.1, "Escorpió", 2], [266.3, "Sagitari", 3], [299.7, "Capricorn", 0], [327.6, "Aquari", 1], [351.6, "Peixos", 2]];
  const TIPUS = [
    { i: "🥕", n: "arrel", q: "pastanaga, rave, ceba, all, patata" }, { i: "🌸", n: "flor", q: "flors, bròquil, coliflor, carxofa" },
    { i: "🥬", n: "fulla", q: "enciam, espinacs, bledes, cols" }, { i: "🍅", n: "fruit i llavor", q: "tomàquet, pebrot, mongeta, pèsol, fruiters" }];
  // Signes del zodíac (30° cadascun) i la part del cos que els atribueix la tradició
  const SIGNES = [["Àries", "el cap"], ["Taure", "el coll i la gola"], ["Bessons", "les espatlles, els braços i els pulmons"], ["Cranc", "el pit i l'estómac"], ["Lleó", "el cor i l'esquena"], ["Verge", "el ventre i els budells"],
    ["Balança", "els ronyons i els malucs"], ["Escorpió", "els òrgans sexuals i la bufeta"], ["Sagitari", "les cuixes"], ["Capricorn", "els genolls, els ossos i la pell"], ["Aquari", "les cames i els turmells"], ["Peixos", "els peus"]];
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
    canvis(allunya, a, b).filter(c => c.a).forEach(c => evita.push("perigeu (la Lluna més a prop), " + local(c.t).h));
    canvis(nord, a, b).forEach(c => evita.push("node lunar, " + local(c.t).h));
    return (mem[iso] = { con: constel(a), cc: canvis(constel, a, b)[0], sig: signe(a), cs: canvis(signe, a, b)[0], asc: puja(a), ca: canvis(puja, a, b)[0], evita });
  }
  const creix = iso => { const l = SantsLluna.lluna(iso); return l.n === "Lluna nova" ? "nova" : l.n === "Lluna plena" ? "plena" : /creixent/.test(l.n) ? "creixent" : "minvant"; };

  const dm = iso => iso.slice(8) + "." + iso.slice(5, 7), ap = d => /^(01|11)/.test(d) ? "l'" + d : "el " + d;
  // «del 02.01 al 06.01», amb l'article apostrofat davant de l'1 i de l'11
  const interval = (x, y) => x === y ? ap(dm(x)) : (/^(01|11)/.test(dm(x)) ? "de l'" : "del ") + dm(x) + (/^(01|11)/.test(dm(y)) ? " a l'" : " al ") + dm(y);
  const llista = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " i " + l[l.length - 1];
  const trams = (dies, f) => { const o = []; let i = null, p = null; dies.forEach(d => { if (f(d)) { if (!i) i = d; p = d; } else if (i) { o.push(interval(i, p)); i = null; } }); if (i) o.push(interval(i, p)); return llista(o) || "cap dia"; };

  const NOTA = '<p class="font">Tradició popular i biodinàmica, no consell mèdic. La gran majoria d\'estudis, alguns amb milers de pacients, no han trobat que la Lluna influeixi en el resultat de les operacions: la data l\'ha de decidir el metge o el dentista, i no s\'ha d\'ajornar res per la Lluna. Posició de la Lluna calculada a la mateixa pàgina; cada almanac fa servir criteris una mica diferents.</p>';
  const P = (t, x) => '<p><span class="hort-t">' + t + "</span>" + x + "</p>";

  function diaHTML(iso) {
    const d = dia(iso), c = creix(iso), T = k => TIPUS[CONST[k][2]];
    const mateix = d.cc && CONST[d.cc.a][2] === CONST[d.con][2];
    const org = T(d.con).i + " Dia de <b>" + T(d.con).n + "</b> (" + T(d.con).q + "), Lluna a la constel·lació de " + CONST[d.con][1] +
      (d.cc && !mateix ? ", fins a les " + local(d.cc.t).h + "; després, " + T(d.cc.a).i + " <b>" + T(d.cc.a).n + "</b> (" + T(d.cc.a).q + "), a " + CONST[d.cc.a][1] : "") + ".";
    const nomA = x => x ? "ascendent" : "descendent", fer = x => x ? "sembrar, empeltar i collir fruita i fulla" : "plantar, trasplantar, podar, adobar i collir arrels";
    const asc = "Lluna <b>" + nomA(d.asc) + "</b>: bona per " + fer(d.asc) + (d.ca ? ". A partir de les " + local(d.ca.t).h + ", <b>" + nomA(d.ca.a) + "</b>: " + fer(d.ca.a) : "") + ".";
    const S = SIGNES[d.sig], zod = "Lluna al signe " + (/^[ÀAE]/.test(S[0]) ? "d'" : "de ") + S[0] + " (" + S[1] + ")" + (d.cs ? "; des de les " + local(d.cs.t).h + ", " + SIGNES[d.cs.a][0] + " (" + SIGNES[d.cs.a][1] + ")" : "");
    const fase = "Lluna <b>" + c + "</b>.";
    const cab = { creixent: "bon moment si vols que creixin de pressa.", minvant: "bon moment si vols que el tall duri i que creixin més a poc a poc.", plena: "la tradició hi veu un bon dia per donar-los força i volum.", nova: "la tradició aconsella esperar uns dies." }[c];
    const ung = c === "minvant" ? "bon moment: diuen que triguen més a tornar a créixer." : "la tradició prefereix la lluna minvant.";
    return '<div class="hort-g">' +
      P("🌱 Hort i jardí", org + "<br>" + asc + (d.evita.length ? "<br>⚠️ La biodinàmica aconsella no fer feines d'hort prop d'aquesta hora: " + d.evita.join(" i ") + "." : "")) +
      P("✂️ Cabells", fase + " " + cab[0].toUpperCase() + cab.slice(1)) +
      P("💅 Ungles i depilació", fase + " " + ung[0].toUpperCase() + ung.slice(1)) +
      P("🦷 Dentista", "La tradició prefereix la minvant i evita la Lluna en Àries, Cranc i Peixos. " + fase + " " + zod + ".") +
      P("🏥 Operacions", "La tradició prefereix la minvant, evita la lluna plena i no opera la part del cos del signe on és la Lluna. " + fase + " " + zod + ".") +
      "</div>" + NOTA;
  }
  function mesHTML(primer) {
    const dies = []; for (let d = primer; d.slice(0, 7) === primer.slice(0, 7); d = sum(d, 1)) dies.push(d);
    const cr = trams(dies, d => creix(d) === "creixent"), mi = trams(dies, d => creix(d) === "minvant");
    // A migdia, perquè cada dia compti un sol cop
    const mig = d => inici(d) + 12 * H, tip = k => trams(dies, d => CONST[constel(mig(d))][2] === k);
    const ev = dies.filter(d => dia(d).evita.length).map(d => ap(dm(d)));
    const dent = trams(dies, d => creix(d) === "minvant" && ![0, 3, 11].includes(signe(mig(d))));
    return '<div class="hort-g">' +
      P("🌱 Hort: feines", "<b>Sembrar, empeltar i collir fruita i fulla</b> (ascendent): " + trams(dies, d => puja(mig(d))) + ".<br><b>Plantar, trasplantar, podar i adobar</b> (descendent): " + trams(dies, d => !puja(mig(d))) + "." +
        (ev.length ? "<br><b>Dies que la biodinàmica evita</b> (nodes i perigeu): " + llista(ev) + "." : "")) +
      P("🌿 Hort: segons la planta", TIPUS.map((t, k) => t.i + " <b>" + t.n[0].toUpperCase() + t.n.slice(1) + ":</b> " + tip(k) + ".").join("<br>")) +
      P("✂️ Cabells", "<b>Perquè creixin de pressa</b> (creixent): " + cr + ".<br><b>Perquè el tall duri</b> (minvant): " + mi + ".") +
      P("💅 Ungles i depilació", "<b>Minvant:</b> " + mi + ".") +
      P("🦷 Dentista", "<b>Minvant, sense Àries, Cranc ni Peixos:</b> " + dent + ".") +
      P("🏥 Operacions", "La tradició prefereix la minvant, evita la lluna plena i la part del cos del signe on és la Lluna (surt a la vista del dia).") +
      "</div>" + NOTA;
  }
  window.Llunari = { diaHTML, mesHTML, dia, pos, constel, puja };
})();
