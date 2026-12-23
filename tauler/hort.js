// =============================================================================
// QUÈ SEMBRAR I PLANTAR CADA MES, I PRODUCTES DE TEMPORADA — Bitàcola · 23.12.2026
// Resum propi a partir del Calendari dels pagesos 2027 (Publicacions Tomàs). Es pot editar mes per mes.
// s: sembrar · p: plantar · c: collir · f: altres feines   |   v: verdura · fr: fruita de temporada
// =============================================================================
window.Hort = {
  totAny: "all sec, ceba seca, enciam, julivert, pastanaga, raves i remolatxa",
  1: {
    horta: { s: "espinacs, julivert, alls, pèsols i faves tardanes", p: "cebes, cols, enciams, escaroles, bròquils i bledes" },
    camp: { f: "adobar i preparar la terra per a l'alfals, la remolatxa i el blat de moro" },
    fruiters: { p: "fruiters nous, si no glaça", f: "poda i tractaments d'hivern amb olis" },
    jardi: { s: "malves, violers, roselles dobles, gladiols i tulipes", c: "romaní florit", f: "esqueixos d'aromàtiques arbustives" },
    v: "alls tendres, api, bleda, bròquil, calçot, carxofa, col, col de Brussel·les, col llombarda, coliflor, endívia, escarola, espinacs, fonoll, nap, porro, xicoira i xirivia",
    fr: "aranja, kiwi, llimona, mandarina, taronja i xirimoia"
  },
  2: {
    horta: { s: "pastanagues, raves, patata primerenca, espinacs, julivert, alls, pèsols i faves tardanes", p: "cebes, cols, enciams, escaroles, bròquils i bledes", c: "calçots i escaroles" },
    camp: { s: "herba per a les prades i cereals per collir al juny i al juliol", f: "femar i preparar les sembres de primavera" },
    fruiters: { p: "últimes plantades", f: "acabar la poda i els empelts; adobar" },
    jardi: { s: "muguet, lliris, gardènies i verbenàcies; en hivernacle, alfàbrega i calèndula", f: "esqueixos de gerani a mitjan mes" },
    v: "alls tendres, api, bleda, bròquil, calçot, carxofa, col, col de Brussel·les, col llombarda, coliflor, endívia, escarola, espinacs, fonoll, porro, xicoira i xirivia",
    fr: "aranja, kiwi, llimona, mandarina, taronja i xirimoia"
  },
  3: {
    horta: { s: "raves i pastanagues; patata a les zones fredes; a les càlides, tomàquet primerenc, fesols d'enramar i, a final de mes, blat de moro, remolatxa i cigrons", p: "maduixots", c: "carxofes, apis, escaroles i enciams" },
    camp: { s: "prades i, si no fa fred, els primers cultius de primavera", f: "preparar la terra per als cereals" },
    fruiters: { f: "treure les males herbes abans que brotin els arbres" },
    jardi: { s: "pèsols d'olor, cascalls, violers, campanetes, anemones, malves, petúnies, margarides, violetes i clavells", p: "lliris d'aigua, narcisos i arbustives mediterrànies resistents al fred", f: "desherbar" },
    v: "alls tendres, api, bleda, bròquil, calçot, carxofa, col, col llombarda, endívia, escarola, espàrrecs, espinacs, fava, fonoll, pèsol, porro, xicoira i xirivia",
    fr: "aranja, llimona, mandarina i taronja"
  },
  4: {
    horta: { s: "mongeta tendra, melons, síndries, carbassons, pastanagues, raves i els últims espinacs", p: "tomàquets, pebrots i albergínies" },
    camp: { s: "blat de moro de cicle llarg, remolatxa, cotó i cànem", f: "adobar els cereals, treure males herbes i vigilar els fongs" },
    fruiters: { f: "començar la poda en verd i treure males herbes" },
    jardi: { s: "coronats, pensaments, margarides, veròniques, jacints i dàlies", p: "maria lluïsa, poliol, estèvia, herba llimona i alfàbrega", c: "farigola i sàlvia" },
    v: "alls tendres, api, bleda, col, endívia, espàrrecs, espinacs, fava, fonoll, pèsol i xicoira",
    fr: "llimona, maduixa, nespra i taronja"
  },
  5: {
    horta: { s: "carbasses, porros, apis, cebollins i cards; encara mongeta tendra, melons, síndries, carbassons, pastanagues i raves", p: "tomàquets, albergínies i pebrots; a les zones més fresques, cols", c: "faves, pèsols, cols, carxofes, maduixots, espàrrecs, cebes i enciams" },
    camp: { s: "blat de moro, sorgo, cànem, cotó, remolatxa i tabac", c: "ordis primerencs, alfals i trepadella" },
    fruiters: { f: "adobar i femar" },
    jardi: { s: "petúnies, amarants, coronats i calèndules (ajuden contra els pugons)", c: "camamilla, calèndula, sempreviva, espernallac i hipèric" },
    v: "bolets, endívia, espinacs, espàrrecs, fava, mongeta tendra, patata, pèsol i xicoira",
    fr: "albercoc, cirera, llimona, maduixa, nespra, pruna i taronja"
  },
  6: {
    horta: { s: "fesols d'enramar i cogombres", p: "tomàquets tardans", c: "les hortalisses d'estiu" },
    camp: { s: "sorgo i blat de moro de rostoll a les zones càlides", f: "sega, batuda i empacada de la palla" },
    fruiters: { c: "préssecs, prunes i les primeres peres", f: "poda en verd" },
    jardi: { p: "clavellines (trasplantar)", c: "orenga, marduix, mentes i, cap a Sant Joan, espígol", f: "esqueixos; treure els bulbs de tulipa i jacint" },
    v: "albergínia, all, carbassó, ceba, cogombre, mongeta tendra, patata, pebrot i tomàquet",
    fr: "albercoc, bacores, cirera, maduixa, meló, nectarina, nespra, pera de Sant Joan, préssec, pruna i síndria"
  },
  7: {
    horta: { p: "tomàquets tardans, per collir a l'octubre o al novembre", c: "tomàquets i carbassons", f: "preparar la terra per a bròquils, coliflors, escaroles, espinacs, bledes i raves" },
    camp: { s: "últim blat de moro de rostoll i fesols", f: "acabar la sega i la batuda; regar i eixarcolar" },
    fruiters: { c: "peres, préssecs i raïm moscatell", f: "vigilar la mosca de l'olivera" },
    jardi: { p: "crisantems", c: "maria lluïsa, mentes, tarongina i estèvia", f: "regar cada dia, al vespre o de bon matí" },
    v: "albergínia, all, blat de moro, carbassó, ceba, cogombre, mongeta tendra, pebrot i tomàquet",
    fr: "albercoc, bacores, cirera, gerd, meló, nabiu, nectarina, pera, préssec, préssec pla, pruna i síndria"
  },
  8: {
    horta: { s: "patates de segona collita", p: "coliflors, bròquils i cols", c: "les hortalisses d'estiu", f: "preparar la sembra de l'enciam" },
    camp: { s: "naps farratgers", c: "blat de moro primerenc", f: "preparar la terra amb les primeres pluges" },
    fruiters: { f: "empelts d'escudet" },
    jardi: { c: "maria lluïsa, mentes, poniol i llavors de calèndula", f: "regar bé la gespa" },
    v: "albergínia, blat de moro, carbassó, ceba, cogombre, mongeta tendra, pebrot i tomàquet",
    fr: "albercoc, figa, gerd, grosella, meló, mora, nabiu, nectarina, pera, poma, préssec, préssec pla, pruna i síndria"
  },
  9: {
    horta: { s: "raves i faves primerenques", p: "bròquils, cols, bledes, escaroles i cebes", c: "carbasses i les últimes hortalisses d'estiu" },
    camp: { s: "naps, patata tardana, alfals i prades; sègol a les zones fredes", c: "blat de moro, sorgo i tabac" },
    fruiters: { c: "pomes, peres i raïm (verema)" },
    jardi: { s: "aromàtiques i medicinals", p: "calèndules", f: "esqueixos; regar bé la gespa" },
    v: "albergínia, blat de moro, bolets, carbassa, carbassó, cogombre, mongeta tendra, moniato, patata, pebrot, porro i tomàquet",
    fr: "aranyó, codony, figa, gerd, gínjol, grosella, magrana, meló, mora, nabiu, nectarina, pera, poma, préssec i raïm"
  },
  10: {
    horta: { s: "faves, espinacs, raves, julivert, naps i pèsols", p: "bledes, cols, enciam romà, escarola, cebes i porros" },
    camp: { s: "cereals, si ha plogut", c: "mongetes per desgranar", f: "llaurar i adobar" },
    fruiters: { c: "peres i pomes tardanes" },
    jardi: { s: "violers, roselles, cascalls dobles, clavells xinesos, sabonera i malva florida; per a la primavera, llobí i rosella de Califòrnia", c: "romaní, fonoll i safrà" },
    v: "albergínia, alls tendres, api, bolets, carbassa, carbassó, col, col de Brussel·les, coliflor, endívia, mongeta tendra, moniato, nap, patata, pebrot, porro i tomàquet de penjar",
    fr: "aranja, aranyó, caqui, codony, gerd, gínjol, llimona, magrana, mandarina, nabiu, pera, poma i raïm"
  },
  11: {
    horta: { sp: "bledes, xicoira, cols, espinacs, escaroles, xirivia, pèsols, cebes, faves primerenques, nap fi i pastanaga fina" },
    camp: { c: "remolatxa i l'últim blat de moro", f: "acabar la sembra de cereals; última tallada d'alfals" },
    fruiters: { c: "pomes, fruita seca i cítrics", f: "netejar sota les oliveres per a la collita" },
    jardi: { s: "les mateixes flors que a l'octubre", c: "crisantems, clavells i romaní" },
    v: "alls tendres, api, bleda, bolets, bròquil, carbassa, carxofa, col, col de Brussel·les, coliflor, endívia, escarola, espinacs, moniato, nap, patata, porro, tomàquet de penjar i xirivia",
    fr: "aranja, aranyó, caqui, codony, kiwi, llimona, magrana, mandarina, nabiu, poma, raïm i taronja"
  },
  12: {
    horta: { c: "cols, bròquils, espinacs, bledes, enciams, escaroles i apis de Nadal", f: "és mes de collir; el calendari no hi indica cap sembra d'horta" },
    camp: { c: "remolatxa i les últimes patates de segona collita", f: "treballar els guarets, si no glaça" },
    fruiters: { p: "fruiters nous, si no hi ha risc de gelada", c: "olives i cítrics", f: "començar la poda i els empelts" },
    jardi: { s: "anemones, tulipes, jacints, narcisos, clavells xinesos, crisantems, pensaments i malves", f: "posar compost a les aromàtiques i podar-les, si cal" },
    v: "alls tendres, api, bleda, bròquil, calçot, carxofa, col, col de Brussel·les, col llombarda, coliflor, endívia, escarola, espinacs, fonoll, nap, porro, tomàquet de penjar, xicoira i xirivia",
    fr: "aranja, caqui, codony, kiwi, llimona, mandarina, nabiu, poma, taronja i xirimoia"
  }
};
