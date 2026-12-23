// =============================================================================
// MERCATS, FIRES I FESTES MAJORS DEL BAIX EMPORDÀ — Bitàcola · 23.12.2026
// Font: Calendari dels pagesos 2027 (Publicacions Tomàs), només els pobles de la comarca.
// Es carrega després de sants.js. Per corregir un poble o una data, n'hi ha prou d'editar la línia.
// =============================================================================
(function () {
  // 0 = dilluns … 6 = diumenge
  const MERCATS = [
    ["Torroella de Montgrí"], ["Palamós", "Verges"], ["Sant Antoni de Calonge"], ["Calonge", "L'Estartit"],
    ["La Bisbal d'Empordà", "Platja d'Aro"], [], ["Palafrugell", "Sant Feliu de Guíxols"]
  ];
  // Quan: "7" (dia fix) · "dg1" (primer diumenge), "ds2" (segon dissabte) · "~25" (diumenge més proper al 25)
  //       "ult" (última setmana) · "P+7" (dies després de Pasqua, sense mes)
  //       "=2027-07-10" (només aquell any: Fonteta, Vulpellac i Corçà van amb la festa local que ha passat l'Ignasi, no amb la data del llibre)
  const FESTES = [
    [1, "7", "Verges (festa petita)"], [1, "22", "Regencós"], [1, "22", "Rupià"],
    [5, "dg2", "Cruïlles"],
    [6, "24", "Foixà"], [6, "24", "Palamós"], [6, "29", "Begur"], [6, "29", "Calella de Palafrugell"],
    [7, "=2027-07-10", "Fonteta"], [7, "20", "Palafrugell"], [7, "20", "Rupià"], [7, "22", "Ullà"], [7, "24", "Santa Cristina d'Aro"],
    [7, "26", "L'Estartit"], [7, "30", "Gualta"], [7, "ds1", "Fontanilles"], [7, "dg1", "Ultramort"], [7, "ds2", "Calonge"],
    [8, "1", "Parlavà"], [8, "1", "Sant Feliu de Guíxols"], [8, "6", "Peratallada"], [8, "10", "Ullastret"],
    [8, "15", "La Bisbal d'Empordà"], [8, "15", "Platja d'Aro"], [8, "15", "La Tallada d'Empordà"], [8, "15", "Tamariu"],
    [8, "=2027-08-19", "Vulpellac"], [8, "25", "Torroella de Montgrí"], [8, "dg1", "Pals"], [8, "~25", "Monells"], [8, "ult", "Llafranc"],
    [9, "1", "Sant Antoni de Calonge"], [9, "1", "Torrent"], [9, "8", "Castell d'Aro"], [9, "12", "Colomers"],
    [9, "dg2", "Verges"], [9, "dg3", "Begur"], [9, "dg3", "Palamós (barri de Sant Joan)"], [9, "~21", "Vall-llobrega"],
    [9, "=2027-09-27", "Corçà"],
    [11, "11", "Calonge"], [11, "~11", "Jafre"],
    [12, "10", "Ultramort"],
    [0, "P+7", "Castell d'Aro"], [0, "P+49", "Palafrugell (Festes de Primavera)"], [0, "P+56", "La Pera"]
  ];
  const FIRES = [[11, "30", "Torroella de Montgrí"]];

  // ---------------- Dates ----------------
  const DIA = 86400000, fmt = t => new Date(t).toISOString().slice(0, 10);
  const setm = t => (new Date(t).getUTCDay() + 6) % 7;
  function pasqua(y) {   // diumenge de Pasqua (calendari gregorià)
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = b >> 2, e = b % 4, g = Math.floor((8 * b + 13) / 25);
    const h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const n = h + l - 7 * m + 114;
    return Date.UTC(y, Math.floor(n / 31) - 1, n % 31 + 1);
  }
  function dies(y, m, q) {
    let r;
    if (q[0] === "=") return q.slice(1, 5) === String(y) ? [Date.parse(q.slice(1) + "T00:00:00Z")] : [];
    if (/^\d+$/.test(q)) return [Date.UTC(y, m - 1, +q)];
    if ((r = /^P\+(\d+)$/.exec(q))) return [pasqua(y) + r[1] * DIA];
    if ((r = /^(ds|dg)(\d)$/.exec(q))) { const t = Date.UTC(y, m - 1, 1); return [t + (((r[1] === "ds" ? 5 : 6) - setm(t) + 7) % 7 + 7 * (r[2] - 1)) * DIA]; }
    if ((r = /^~(\d+)$/.exec(q))) { const t = Date.UTC(y, m - 1, +r[1]), s = setm(t); return [t + (s < 3 ? -(s + 1) : 6 - s) * DIA]; }
    const fi = Date.UTC(y, m, 0); return [6, 5, 4, 3, 2, 1, 0].map(n => fi - n * DIA);   // "ult"
  }
  const memoria = {};
  function any(y) {
    if (memoria[y]) return memoria[y];
    const o = {};
    const posa = (llista, clau) => llista.forEach(([m, q, nom]) => dies(y, m, q).forEach(t => {
      const d = o[fmt(t)] = o[fmt(t)] || { festes: [], fires: [] }; d[clau].push(nom);
    }));
    posa(FESTES, "festes"); posa(FIRES, "fires");
    return (memoria[y] = o);
  }
  // Festes movibles, canvi d'hora, estacions i eclipsis visibles des d'aquí
  const MOVIBLES = [[-52, "Dijous Gras"], [-49, "Carnestoltes"], [-46, "Dimecres de Cendra"], [-9, "Divendres de Dolors"], [-7, "Diumenge de Rams"],
    [-3, "Dijous Sant"], [-2, "Divendres Sant"], [0, "Pasqua"], [1, "Dilluns de Pasqua"], [42, "Ascensió"], [49, "Pentecosta (Pasqua Granada)"],
    [56, "Santíssima Trinitat"], [60, "Corpus"], [68, "Sagrat Cor de Jesús"], [69, "Immaculat Cor de Maria"]];
  // Dates pròpies de cada any: quan surti el calendari nou, s'hi afegeixen les del 2028. Hores d'aquí; l'eclipsi, calculat per a la Bisbal
  const UN_ANY = {
    "2027-02-20": ["Eclipsi penombral de Lluna, visible des d'aquí (de les 22:12 a les 02:13)"],
    "2027-03-20": ["Comença la primavera (21:24)"], "2027-06-21": ["Comença l'estiu (16:11)"],
    "2027-09-23": ["Comença la tardor (08:02)"], "2027-12-22": ["Comença l'hivern (03:42)"],
    "2027-08-02": ["Eclipsi de Sol, aquí parcial: el Sol tapat en un 79 % (de les 09:53 a les 12:12, màxim a les 11:00). Cal mirar-lo amb ulleres homologades"],
    "2027-05-01": ["Mare de Déu dels Desemparats"], "2027-08-22": ["Mare de Déu de la Font de la Salut"], "2027-08-29": ["Mare de Déu del Far"],
    "2027-09-04": ["Mare de Déu de la Cinta"], "2027-10-10": ["Mare de Déu del Remei"], "2027-10-17": ["Mare de Déu de la Bonanova"]
  };
  // Festes jueves i musulmanes: es calculen cada any amb els calendaris hebreu i islàmic (Umm al-Qura) del navegador.
  // Les jueves comencen la vigília al vespre (dates de la diàspora); les musulmanes poden variar un dia segons la lluna.
  const VIGILIA = " (comença la vigília, en pondre's el sol)", APROX = " (data prevista: pot variar un dia segons l'observació de la lluna)";
  const JUEVES = [[/^Tish/, 1, "Roix ha-Xanà, any nou jueu"], [/^Tish/, 10, "Iom Kippur, dia de l'Expiació"], [/^Tish/, 15, "Comença Sukkot, festa de les Cabanyes"],
    [/^Tish/, 23, "Simkhat Torà"], [/^Kislev/, 25, "Comença Hanukkà, festa de les Llums"], [/^Adar( II)?$/, 14, "Purim"],
    [/^Nisan/, 15, "Comença Péssah, la Pasqua jueva"], [/^Nisan/, 22, "Últim dia de Péssah"], [/^Sivan/, 6, "Xavuot, Pentecosta jueva"]];
  const MUSULMANES = [[9, 1, "Comença el Ramadà"], [10, 1, "Eid al-Fitr, final del Ramadà"], [12, 10, "Eid al-Adha, festa del Sacrifici"],
    [1, 1, "Any nou islàmic"], [1, 10, "Aixura"], [3, 12, "Màwlid, naixement del profeta Mahoma"]];
  function religions(y, posa) {
    try {
      const F = (cal, month) => new Intl.DateTimeFormat("en-u-ca-" + cal + "-nu-latn", { timeZone: "UTC", day: "numeric", month });
      const H = F("hebrew", "long"), I = F("islamic-umalqura", "numeric");
      if (H.resolvedOptions().calendar !== "hebrew" || I.resolvedOptions().calendar !== "islamic-umalqura") return;
      const parts = (f, t) => { const p = {}; f.formatToParts(t).forEach(x => { p[x.type] = x.value; }); return p; };
      for (let t = Date.UTC(y, 0, 1); t < Date.UTC(y + 1, 0, 1); t += DIA) {
        const h = parts(H, t), i = parts(I, t);
        JUEVES.forEach(([m, d, n]) => { if (+h.day === d && m.test(h.month)) posa(t, "✡️ " + n + VIGILIA); });
        MUSULMANES.forEach(([m, d, n]) => { if (+i.day === d && +i.month === m) posa(t, "☪️ " + n + APROX); });
      }
    } catch (e) { /* navegador sense aquests calendaris: la resta surt igual */ }
  }
  const memEf = {};
  function efAny(y) {
    if (memEf[y]) return memEf[y];
    const o = {}, posa = (t, n) => { const k = fmt(t); (o[k] = o[k] || []).push(n); }, P = pasqua(y);
    MOVIBLES.forEach(([d, n]) => posa(P + d * DIA, n));
    const darrerDg = m => { const t = Date.UTC(y, m, 0); return t - (setm(t) + 1) % 7 * DIA; };
    posa(darrerDg(3), "Canvi d'hora: a les 02:00 seran les 03:00"); posa(darrerDg(10), "Canvi d'hora: a les 03:00 seran les 02:00");
    const nadal = Date.UTC(y, 11, 25), adv4 = nadal - (setm(nadal) + 1) * DIA;
    posa(adv4 - 28 * DIA, "Crist Rei"); posa(adv4 - 21 * DIA, "Primer diumenge d'Advent");
    posa(setm(nadal) === 6 ? nadal + 5 * DIA : nadal + (6 - setm(nadal)) * DIA, "Sagrada Família");
    Object.keys(UN_ANY).filter(k => k.startsWith(y + "-")).forEach(k => UN_ANY[k].forEach(n => posa(Date.parse(k + "T00:00:00Z"), n)));
    religions(y, posa);
    return (memEf[y] = o);
  }
  const efemerides = iso => efAny(Number(iso.slice(0, 4)))[iso] || [];
  const BUIT = { festes: [], fires: [] };
  const actes = iso => any(Number(iso.slice(0, 4)))[iso] || BUIT;
  const mercats = iso => MERCATS[setm(Date.parse(iso + "T00:00:00Z"))];
  window.Pagesos = { mercats, actes, efemerides };
})();
