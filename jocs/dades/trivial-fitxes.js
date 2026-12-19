// =============================================================================
// Ampliació del Trivial (19.12.2026) a partir de fitxes revisades: el Pirineu i
// el foehn, bacteris i virus, xifres romanes, alfabet de l'OTAN, calendaris,
// llengües (el basc), dialectes del català i història de Catalunya.
//   [pregunta, resposta bona, falsa 1, falsa 2, falsa 3, nivell (1 fàcil · 2 mitjà · 3 difícil)]
// =============================================================================
(function () {
  const T = window.TRIVIAL;
  const afegeix = (cat, llista) => { const ja = new Set(T[cat].map((q) => q[0])); llista.forEach((q) => { if (!ja.has(q[0])) { T[cat].push(q); ja.add(q[0]); } }); };

  afegeix("cie", [
    ["Com s'anomena l'aire càlid i sec que baixa per una muntanya després d'haver-la superat?", "Efecte foehn", "Marinada", "Tramuntana", "Garbí", 2],
    ["Quan l'aire sec baixa per una muntanya, quant s'escalfa, aproximadament?", "Uns 1 °C cada 100 m", "Uns 1 °C cada 1.000 m", "Uns 10 °C cada 100 m", "No s'escalfa gens", 3],
    ["Per què el Pirineu frena l'aire fred de l'hivern?", "Perquè l'aire fred és dens i es mou arran de terra", "Perquè l'aire fred és més lleuger", "Perquè a l'hivern no fa vent", "Perquè la neu l'escalfa", 2],
    ["Com és l'aire fred comparat amb l'aire calent?", "Més dens i pesant", "Més lleuger", "Igual de dens", "Sempre més humit", 1],
    ["Com es diu la brisa de mar que refresca la costa catalana les tardes d'estiu?", "La marinada", "El foehn", "La tramuntana", "El terral", 1],
    ["Per què la calor de l'estiu sí que passa per sobre del Pirineu?", "Perquè l'aire calent és lleuger i ocupa tota l'alçada de l'atmosfera", "Perquè el Pirineu es fon a l'estiu", "Perquè ve sempre pel mar", "Perquè a l'estiu no hi ha muntanyes nevades", 3],
    ["Quin d'aquests organismes és una cèl·lula procariota, sense nucli?", "Un bacteri", "Un virus", "Un fong", "Una ameba", 2],
    ["Contra quines infeccions serveixen els antibiòtics?", "Contra les dels bacteris", "Contra les dels virus", "Contra totes", "Contra les al·lèrgies", 1],
    ["Què necessita un virus per reproduir-se?", "Entrar dins d'una cèl·lula", "Llum del sol", "Molt d'oxigen", "Res: es divideix sol", 2],
    ["Normalment, quin és més petit?", "Un virus", "Un bacteri", "Un gra de pol·len", "Un glòbul vermell", 2]
  ]);

  afegeix("his", [
    ["Com s'escriu 49 en xifres romanes?", "XLIX", "IL", "XXXXIX", "XLVIIII", 2],
    ["Quin nombre és MCMXCIX?", "1999", "1899", "2001", "1499", 3],
    ["Quant val la D en xifres romanes?", "500", "50", "1.000", "100", 1],
    ["Com s'escriu 90 en xifres romanes?", "XC", "LXL", "LXXXX", "IC", 2],
    ["Com s'escriu 2026 en xifres romanes?", "MMXXVI", "MMXXIV", "MMXVI", "MXXVI", 2],
    ["Què vol dir una ratlla a sobre d'una xifra romana?", "Que es multiplica per 1.000", "Que es divideix per 10", "Que és negativa", "Res: és decoració", 3],
    ["Quin nombre és CDXLIV?", "444", "644", "464", "446", 3],
    ["Qui va impulsar el calendari que fem servir avui, el 1582?", "El papa Gregori XIII", "Juli Cèsar", "Carlemany", "Galileu", 2],
    ["Des de quin any compta el calendari islàmic, el de l'Hègira?", "Des del 622", "Des de l'any 1", "Des del 1492", "Des del 800", 3],
    ["Qui va ser el primer president de la Generalitat, el 1359?", "Berenguer de Cruïlles", "Pau Claris", "Francesc Macià", "Ramon Berenguer IV", 2],
    ["En quines Corts es van aprovar el 1283 les Constitucions que obligaven el rei a convocar-les cada any?", "A les Corts de Barcelona", "A les Corts de Cadis", "A les Corts de Lleida", "A les Corts de Montsó", 3]
  ]);

  afegeix("geo", [
    ["Quina d'aquestes llengües no és indoeuropea?", "El basc", "El català", "L'alemany", "El grec", 2],
    ["De quina llengua antiga ve el basc, segons la teoria més acceptada?", "De l'aquità", "De l'ibèric", "Del llatí", "Del celta", 3],
    ["Què se sap del parentiu entre el basc i l'ibèric?", "No s'ha demostrat", "Són la mateixa llengua", "L'ibèric ve del basc", "Totes dues són llengües romàniques", 3],
    ["Què vol dir «aran» en basc, la paraula que dona nom a la Vall d'Aran?", "Vall", "Muntanya", "Riu", "Neu", 3],
    ["A quina família pertanyen el finès i l'hongarès?", "A la uràlica", "A la indoeuropea", "A la semítica", "A la cèltica", 2],
    ["A quina branca de les llengües indoeuropees pertany el català?", "A la romànica", "A la germànica", "A l'eslava", "A la cèltica", 1],
    ["Quina d'aquestes llengües és germànica, com l'alemany?", "L'anglès", "El francès", "El romanès", "L'albanès", 2],
    ["En quin país l'any oficial va uns set o vuit anys per darrere del nostre?", "A Etiòpia", "Al Japó", "A Tailàndia", "A Israel", 3],
    ["Com compta els anys el Japó, a més del calendari gregorià?", "Per eres de l'emperador (ara, l'era Reiwa)", "Amb el calendari maia", "Amb el calendari islàmic", "Amb el calendari jueu", 3],
    ["Quin d'aquests calendaris té el número d'any més alt?", "El jueu (més de 5.700)", "L'islàmic", "El gregorià", "L'etíop", 3]
  ]);

  afegeix("esp", [
    ["En l'alfabet fonètic de l'OTAN, quina paraula correspon a la B?", "Bravo", "Beta", "Barcelona", "Baker", 1],
    ["Quina paraula correspon a la M a l'alfabet de l'OTAN?", "Mike", "Mary", "Metro", "Mama", 1],
    ["A l'alfabet de l'OTAN, quina lletra és «Whiskey»?", "W", "V", "X", "H", 1],
    ["Com s'escriu oficialment la A a l'alfabet de l'OTAN?", "Alfa", "Alpha", "Alfha", "Alpa", 3],
    ["Quina lletra és «Quebec» a l'alfabet de l'OTAN?", "Q", "K", "C", "B", 1],
    ["Quina paraula correspon a la Z a l'alfabet de l'OTAN?", "Zulu", "Zebra", "Zero", "Zeta", 2]
  ]);

  afegeix("cat", [
    ["En quins dos grans blocs es divideixen els dialectes del català?", "Oriental i occidental", "Nord i sud", "Continental i insular", "Català i valencià", 1],
    ["Quin dialecte del català es parla a Lleida?", "El lleidatà (nord-occidental)", "El central", "El gironí", "El tarragoní", 1],
    ["Què és el «salat»?", "L'article «es, sa», que es fa servir a les Illes i en punts de la Costa Brava", "Un dialecte del Rosselló", "Una manera de pronunciar la ela", "Un plat típic de la costa", 2],
    ["On es parla l'alguerès?", "A l'Alguer, a Sardenya", "A Andorra", "A la Franja", "A Menorca", 1],
    ["On es parla el rossellonès?", "A la Catalunya del Nord", "A Andorra", "A l'Alguer", "A la Franja", 2],
    ["Quin dialecte es parla a les Terres de l'Ebre?", "El tortosí", "El tarragoní", "El lleidatà", "El ribagorçà", 2],
    ["A quin bloc dialectal pertany el valencià?", "A l'occidental", "A l'oriental", "A l'insular", "Al septentrional", 2],
    ["De quin castell del Baix Empordà duia el nom el llinatge del primer president de la Generalitat?", "De Cruïlles", "De Monells", "De Peratallada", "De Pals", 3]
  ]);
})();
