// =============================================================================
// Ampliació del Trivial (19.12.2026): orientar-se pel Sol i les estrelles, i la
// Ruta dels Ibers (Museu d'Arqueologia de Catalunya). Mateix format que trivial.js:
//   [pregunta, resposta bona, falsa 1, falsa 2, falsa 3, nivell (1 fàcil · 2 mitjà · 3 difícil)]
// =============================================================================
(function () {
  const T = window.TRIVIAL;
  const afegeix = (cat, llista) => { const ja = new Set(T[cat].map((q) => q[0])); llista.forEach((q) => { if (!ja.has(q[0])) { T[cat].push(q); ja.add(q[0]); } }); };

  // ---------------------------------------------------------------- Orientar-se
  afegeix("cie", [
    ["Per on surt el Sol, aproximadament?", "Per l'est", "Per l'oest", "Pel nord", "Pel sud", 1],
    ["Per on es pon el Sol, aproximadament?", "Per l'oest", "Per l'est", "Pel nord", "Pel sud", 1],
    ["Quins dies de l'any surt el Sol exactament per l'est?", "Als equinoccis de primavera i de tardor", "Als solsticis d'estiu i d'hivern", "Cada dia de l'any", "Només el dia de Sant Joan", 3],
    ["A l'estiu, a Catalunya, per on surt el Sol?", "Pel nord-est", "Pel sud-est", "Exactament per l'est", "Pel nord-oest", 3],
    ["Per què el Sol surt per l'est i es pon per l'oest?", "Perquè la Terra gira d'oest a est", "Perquè el Sol gira al voltant de la Terra", "Perquè la Terra gira d'est a oest", "Per l'efecte del vent", 2],
    ["Si apuntes amb el braç dret cap a l'est, cap a on mires?", "Cap al nord", "Cap al sud", "Cap a l'oest", "Cap a l'est", 2],
    ["Si mires cap al nord, què tens a l'esquena?", "El sud", "L'est", "L'oest", "El nord", 1],
    ["Si mires cap al nord, cap a on queda l'oest?", "A l'esquerra", "A la dreta", "Al davant", "Al darrere", 2],
    ["A migdia, a Catalunya, cap a on fa ombra un pal clavat a terra?", "Cap al nord", "Cap al sud", "Cap a l'est", "No en fa", 3],
    ["Per on surt la Lluna?", "Per l'est, com el Sol", "Per l'oest", "Sempre pel nord", "Sempre pel sud", 2],
    ["Quina estrella indica el nord a l'hemisferi nord?", "L'estrella Polar", "Sírius", "Vega", "Betelgeuse", 1],
    ["Quina constel·lació ajuda a trobar l'estrella Polar?", "L'Óssa Major (el Carro)", "Orió", "L'Escorpió", "La Creu del Sud", 2],
    ["L'altura de l'estrella Polar sobre l'horitzó equival, aproximadament, a…", "la latitud del lloc", "la longitud del lloc", "l'altitud sobre el nivell del mar", "l'hora de la nit", 3],
    ["Com més arran de l'horitzó veus l'estrella Polar, més a prop ets…", "de l'equador", "del pol nord", "del meridià de Greenwich", "del tròpic de Càncer", 2],
    ["Si fossis al pol nord, on veuries l'estrella Polar?", "Gairebé just a sobre del cap", "Arran de l'horitzó", "No es veuria mai", "Cap al sud", 3],
    ["A l'hemisferi sud, quina constel·lació ajuda a trobar el sud?", "La Creu del Sud", "L'Óssa Major", "Cassiopea", "Orió", 3],
    ["Cap a on baixa l'aigua d'un riu?", "Cap a la desembocadura, sovint al mar", "Cap al naixement", "Sempre cap al nord", "Sempre cap a l'est", 1]
  ]);

  // ---------------------------------------------------------------- Els ibers
  afegeix("his", [
    ["Entre quins segles es va desenvolupar la cultura ibèrica a Catalunya?", "Entre els segles VI i I aC", "Entre els segles X i V aC", "Entre els segles I i V dC", "Entre els segles VIII i XI", 2],
    ["Quins dos cabdills ilergets van encapçalar la revolta dels ibers contra Roma?", "Indíbil i Mandoni", "Viriat i Indíbil", "Mandoni i Aníbal", "Amílcar i Asdrúbal", 3],
    ["Quin cònsol romà va vèncer els ibers el 195 aC i va fer enderrocar les seves fortificacions?", "Marc Porci Cató", "Juli Cèsar", "Escipió l'Africà", "Pompeu", 3],
    ["Què se sap de la llengua ibèrica?", "Es pot llegir, però encara no s'entén", "S'entén perfectament", "És l'avantpassat directe del català", "No es va escriure mai", 2],
    ["D'on prové l'escriptura dels ibers?", "De l'alfabet fenici, amb influència grega", "Dels jeroglífics egipcis", "De l'alfabet llatí", "De les runes germàniques", 3],
    ["Amb qui comerciaven sobretot els indigets de l'Empordà?", "Amb els grecs d'Empòrion (Empúries)", "Amb els fenicis de Tir", "Amb els romans de Tàrraco", "Amb els cartaginesos de Cartago Nova", 2],
    ["Quin poble ibèric vivia a la zona de Lleida i l'Urgell?", "Els ilergets", "Els indigets", "Els laietans", "Els ceretans", 2],
    ["Quin poble ibèric vivia a la costa de Barcelona i al Vallès?", "Els laietans", "Els ilergets", "Els ilercavons", "Els ausetans", 2],
    ["Quin poble ibèric vivia a la plana de Vic?", "Els ausetans", "Els cossetans", "Els indigets", "Els lacetans", 3],
    ["Quin poble ibèric vivia a les terres de l'Ebre?", "Els ilercavons", "Els ilergets", "Els laietans", "Els ceretans", 3],
    ["Quin poble ibèric vivia a la Cerdanya?", "Els ceretans", "Els lacetans", "Els indigets", "Els ausetans", 2],
    ["Quin poble ibèric vivia al Penedès i al Camp de Tarragona?", "Els cossetans", "Els laietans", "Els ilercavons", "Els indigets", 3],
    ["Com tractaven els ibers els seus morts, majoritàriament?", "Els incineraven i en guardaven les cendres en urnes", "Els momificaven", "Els enterraven en piràmides", "Els deixaven a l'aire lliure", 2],
    ["Com eren les cases dels ibers?", "Rectangulars, amb sòcol de pedra i parets de tova", "Rodones i de fusta", "Coves excavades a la roca", "De maó cuit i teulada de teula", 3],
    ["On solien construir els ibers els poblats més grans?", "Dalt de turons, emmurallats", "Al fons de les valls, sense muralla", "Dins de coves", "Sobre l'aigua, en palafits", 2],
    ["Com es deia la ciutat ibèrica dels ilergets on avui hi ha Lleida?", "Iltirta", "Ausa", "Bàrcino", "Empòrion", 3],
    ["Com es deia la ciutat dels ausetans que dona nom a Vic?", "Ausa", "Iltirta", "Kesse", "Rhode", 3],
    ["Quina llegenda duien les monedes que encunyaven els ausetans?", "ausesken", "iltirta", "barkeno", "untikesken", 3]
  ]);

  // ---------------------------------------------------------------- La Ruta dels Ibers
  afegeix("cat", [
    ["Quants jaciments de la Ruta dels Ibers hi ha al Baix Empordà?", "Tres: Ullastret, Castell (Palamós) i Sant Sebastià de la Guarda (Palafrugell)", "Un: Ullastret", "Cinc", "Cap", 2],
    ["Com es diuen els dos nuclis de la ciutat ibèrica d'Ullastret?", "El Puig de Sant Andreu i l'Illa d'en Reixac", "El Turó Rodó i el Puig de Castellet", "Castell i la Fosca", "L'Esquerda i el Montgròs", 3],
    ["Quin poblat ibèric hi ha a Palamós, a tocar de la platja de Castell?", "El poblat ibèric de Castell", "El Turó Rodó", "Sant Sebastià de la Guarda", "Puig Castellar", 2],
    ["En quin municipi hi ha el jaciment ibèric de Sant Sebastià de la Guarda?", "Palafrugell", "Begur", "Palamós", "Torroella de Montgrí", 2],
    ["Quins dos jaciments ibèrics té Lloret de Mar?", "El Puig de Castellet i el Turó Rodó", "Ullastret i Castell", "L'Esquerda i el Montgròs", "Darró i Olèrdola", 3],
    ["En quin municipi hi ha la Fortalesa dels Vilars?", "Arbeca", "Ullastret", "Tivissa", "Calafell", 3],
    ["On hi ha una ciutadella ibèrica reconstruïda que es pot visitar?", "A Calafell", "A Ullastret", "A Gandesa", "A Sallent", 2],
    ["En quin municipi hi ha el poblat ibèric de Puig Castellar?", "Santa Coloma de Gramenet", "Lloret de Mar", "Palamós", "Roda de Ter", 3],
    ["La ciutat ibèrica de Kum, al Castellet de Banyoles, és al terme de…", "Tivissa", "Banyoles", "Agramunt", "Verdú", 3],
    ["L'Esquerda, jaciment ibèric i medieval, és al terme de…", "Roda de Ter", "Folgueroles", "El Brull", "Vic", 3],
    ["Quin poble ibèric vivia on avui hi ha el jaciment d'Ullastret?", "Els indigets", "Els laietans", "Els ilergets", "Els cossetans", 2],
    ["Quin poble ibèric habitava el poblat de Puig Castellar (Santa Coloma de Gramenet)?", "Els laietans", "Els indigets", "Els ausetans", "Els ilercavons", 3]
  ]);
})();
