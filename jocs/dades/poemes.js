// =============================================================================
// Poemes i fragments de domini públic per a «Reconstrueix el poema» i «Compta
// les síl·labes». «mesura»: síl·labes mètriques de cada vers (en català, fins a
// l'última tònica; en castellà, amb la regla de l'aguda +1 i l'esdrúixola −1).
// null = vers que no surt al joc de síl·labes (hi ha més d'una lectura possible).
// =============================================================================
const POEMES = [
  { ll: "ca", titol: "Veles e vents (fragment)", autor: "Ausiàs March", obra: "segle XV",
    versos: ["Veles e vents han mos desigs complir,", "faent camins dubtosos per la mar.", "Mestre i ponent contra d'ells veig armar;", "xaloc, llevant los deuen subvenir", "ab llurs amics lo grec e lo migjorn,", "fent humils precs al vent tramuntanal", "que en son bufar los sia parcial", "e que tots cinc complesquen mon retorn."],
    mesura: [10, 10, 10, 10, 10, 10, 10, 10] },
  { ll: "ca", titol: "La pàtria (inici)", autor: "Bonaventura Carles Aribau", obra: "1833",
    versos: ["Adéu-siau, turons, per sempre adéu-siau;", "oh serres desiguals, que allí en la pàtria mia", "dels núvols e del cel de lluny vos distingia", "per lo repòs etern, per lo color més blau."], mesura: null },
  { ll: "ca", titol: "L'emigrant (inici)", autor: "Jacint Verdaguer", obra: "Pàtria",
    versos: ["Dolça Catalunya,", "pàtria del meu cor,", "quan de tu s'allunya", "d'enyorança es mor.", "Hermosa vall, bressol de ma infantesa,", "blanc Pirineu,", "marges i rius, ermita al cim suspesa,", "adéu-siau!"], mesura: [5, null, 5, 5, 10, 4, 10, null] },
  { ll: "ca", titol: "La vaca cega (inici)", autor: "Joan Maragall", obra: "Visions & cants",
    versos: ["Topant de cap en una i altra soca,", "avançant d'esma pel camí de l'aigua,", "se'n ve la vaca tota sola. És cega.", "D'un cop de roc llançat amb massa traça,", "el vailet va buidar-li un ull, i en l'altre", "se li ha posat un tel: la vaca és cega."],
    mesura: [10, 10, 10, 10, 10, 10] },
  { ll: "ca", titol: "La ginesta (inici)", autor: "Joan Maragall", obra: "",
    versos: ["La ginesta altra vegada!", "La ginesta amb tanta olor!", "És la meva enamorada", "que ve a treure's la tristor."], mesura: [7, 7, 7, 7] },
  { ll: "ca", titol: "Cant espiritual (inici)", autor: "Joan Maragall", obra: "Seqüències",
    versos: ["Si el món ja és tan formós, Senyor, si es mira", "amb la pau vostra a dintre de l'ull nostre,", "què més ens podeu dar en una altra vida?", "Per això estic tan gelós dels ulls, i el rostre,", "i el cos que m'heu donat, Senyor, i el cor", "que s'hi mou sempre..., i temo tant la mort!"], mesura: [10, 10, null, null, null, null] },

  { ll: "es", titol: "Coplas por la muerte de su padre (I)", autor: "Jorge Manrique", obra: "c. 1476",
    versos: ["Recuerde el alma dormida,", "avive el seso y despierte", "contemplando", "cómo se pasa la vida,", "cómo se viene la muerte", "tan callando;", "cuán presto se va el placer,", "cómo, después de acordado,", "da dolor;", "cómo, a nuestro parecer,", "cualquiera tiempo pasado", "fue mejor."],
    mesura: [8, 8, 4, 8, 8, 4, 8, 8, 4, 8, 8, 4] },
  { ll: "es", titol: "Soneto XXIII", autor: "Garcilaso de la Vega", obra: "Sonetos",
    versos: ["En tanto que de rosa y azucena", "se muestra la color en vuestro gesto,", "y que vuestro mirar ardiente, honesto,", "con clara luz la tempestad serena;", "y en tanto que el cabello, que en la vena", "del oro se escogió, con vuelo presto", "por el hermoso cuello blanco, enhiesto,", "el viento mueve, esparce y desordena:", "coged de vuestra alegre primavera", "el dulce fruto antes que el tiempo airado", "cubra de nieve la hermosa cumbre.", "Marchitará la rosa el viento helado,", "todo lo mudará la edad ligera", "por no hacer mudanza en su costumbre."],
    mesura: [11, 11, 11, 11, 11, 11, null, 11, 11, 11, null, 11, 11, null] },
  { ll: "es", titol: "Vivo sin vivir en mí (estribillo)", autor: "Santa Teresa de Jesús", obra: "Poesías",
    versos: ["Vivo sin vivir en mí,", "y tan alta vida espero,", "que muero porque no muero."], mesura: [8, 8, 8] },
  { ll: "es", titol: "Soneto («Desmayarse, atreverse…»)", autor: "Lope de Vega", obra: "Rimas",
    versos: ["Desmayarse, atreverse, estar furioso,", "áspero, tierno, liberal, esquivo,", "alentado, mortal, difunto, vivo,", "leal, traidor, cobarde y animoso;", "no hallar fuera del bien centro y reposo,", "mostrarse alegre, triste, humilde, altivo,", "enojado, valiente, fugitivo,", "satisfecho, ofendido, receloso;", "huir el rostro al claro desengaño,", "beber veneno por licor suave,", "olvidar el provecho, amar el daño;", "creer que un cielo en un infierno cabe,", "dar la vida y el alma a un desengaño;", "esto es amor, quien lo probó lo sabe."], mesura: null },
  { ll: "es", titol: "A una nariz", autor: "Francisco de Quevedo", obra: "Poesía",
    versos: ["Érase un hombre a una nariz pegado,", "érase una nariz superlativa,", "érase una nariz sayón y escriba,", "érase un peje espada muy barbado.", "Era un reloj de sol mal encarado,", "érase una alquitara pensativa,", "érase un elefante boca arriba,", "era Ovidio Nasón más narizado.", "Érase un espolón de una galera,", "érase una pirámide de Egipto,", "las doce tribus de narices era.", "Érase un naricísimo infinito,", "muchísimo nariz, nariz tan fiera", "que en la cara de Anás fuera delito."], mesura: null },
  { ll: "es", titol: "Canción del pirata (inicio)", autor: "José de Espronceda", obra: "1835",
    versos: ["Con diez cañones por banda,", "viento en popa, a toda vela,", "no corta el mar, sino vuela", "un velero bergantín;", "bajel pirata que llaman,", "por su bravura, el Temido,", "en todo mar conocido", "del uno al otro confín."], mesura: [8, 8, 8, 8, 8, 8, 8, 8] },
  { ll: "es", titol: "Rima XXI", autor: "Gustavo Adolfo Bécquer", obra: "Rimas",
    versos: ["¿Qué es poesía?, dices mientras clavas", "en mi pupila tu pupila azul.", "¿Qué es poesía? ¿Y tú me lo preguntas?", "Poesía... eres tú."], mesura: [11, 11, 11, 7] },
  { ll: "es", titol: "Rima LIII (inicio)", autor: "Gustavo Adolfo Bécquer", obra: "Rimas",
    versos: ["Volverán las oscuras golondrinas", "en tu balcón sus nidos a colgar,", "y otra vez con el ala a sus cristales", "jugando llamarán.", "Pero aquellas que el vuelo refrenaban", "tu hermosura y mi dicha a contemplar,", "aquellas que aprendieron nuestros nombres...", "ésas... ¡no volverán!"], mesura: [11, 11, 11, 7, 11, 11, 11, 7] },
  { ll: "es", titol: "Sonatina (inicio)", autor: "Rubén Darío", obra: "Prosas profanas",
    versos: ["La princesa está triste... ¿Qué tendrá la princesa?", "Los suspiros se escapan de su boca de fresa,", "que ha perdido la risa, que ha perdido el color.", "La princesa está pálida en su silla de oro,", "está mudo el teclado de su clave sonoro,", "y en un vaso, olvidada, se desmaya una flor."], mesura: null },
  { ll: "es", titol: "Retrato (inicio)", autor: "Antonio Machado", obra: "Campos de Castilla",
    versos: ["Mi infancia son recuerdos de un patio de Sevilla,", "y un huerto claro donde madura el limonero;", "mi juventud, veinte años en tierras de Castilla;", "mi historia, algunos casos que recordar no quiero."], mesura: [14, 14, 14, 14] },
  { ll: "es", titol: "Caminante, no hay camino", autor: "Antonio Machado", obra: "Campos de Castilla",
    versos: ["Caminante, son tus huellas", "el camino y nada más;", "caminante, no hay camino,", "se hace camino al andar.", "Al andar se hace camino,", "y al volver la vista atrás", "se ve la senda que nunca", "se ha de volver a pisar.", "Caminante, no hay camino,", "sino estelas en la mar."], mesura: [8, 8, 8, 8, 8, 8, 8, 8, 8, 8] },
  { ll: "es", titol: "Romance sonámbulo (inicio)", autor: "Federico García Lorca", obra: "Romancero gitano",
    versos: ["Verde que te quiero verde.", "Verde viento. Verdes ramas.", "El barco sobre la mar", "y el caballo en la montaña."], mesura: [8, 8, 8, 8] }
];
