// =============================================================================
// Plantes i ocells de les Gavarres per al joc de memory.
// Cada espècie: id, nom en català (ca), en castellà (es), nom científic (sci) i
// una pista (en català). Si hi ha «img», el joc fa servir aquesta imatge (les
// cartes pròpies, a jocs/memory/cartes/); si no, una foto de la Viquipèdia.
// =============================================================================
window.GAVARRES = {
  plantes: [
    { id: "alzina-surera", ca: "Alzina surera", es: "Alcornoque", sci: "Quercus suber", pista: "Arbre d'escorça gruixuda, de la qual es fa el suro." },
    { id: "alzina", ca: "Alzina", es: "Encina", sci: "Quercus ilex", pista: "Arbre de fulla perenne i dura que fa glans; forma alzinars." },
    { id: "roure-martinenc", ca: "Roure martinenc", es: "Roble pubescente", sci: "Quercus pubescens", pista: "Roure de fulles lobulades i peludes per sota, que es queden seques a l'arbre a l'hivern." },
    { id: "castanyer", ca: "Castanyer", es: "Castaño", sci: "Castanea sativa", pista: "Arbre de les castanyes, que es fan dins d'un eriçó ple de punxes." },
    { id: "pi-pinyer", ca: "Pi pinyer", es: "Pino piñonero", sci: "Pinus pinea", pista: "Pi de capçada ampla en forma de para-sol que fa pinyons." },
    { id: "pi-blanc", ca: "Pi blanc", es: "Pino carrasco", sci: "Pinus halepensis", pista: "Pi d'escorça grisenca, molt resistent a la sequera." },
    { id: "arboc", ca: "Arboç", es: "Madroño", sci: "Arbutus unedo", pista: "Arbust de fruits rodons, vermells i granulats: les cireres d'arboç." },
    { id: "bruc-boal", ca: "Bruc boal", es: "Brezo blanco", sci: "Erica arborea", pista: "Arbust de flors blanquinoses molt petites; de la soca se'n fan pipes." },
    { id: "estepa-negra", ca: "Estepa negra", es: "Jaguarzo negro", sci: "Cistus monspeliensis", pista: "Mata de fulles estretes i enganxoses i flors blanques, que fa olor a l'estiu." },
    { id: "estepa-borrera", ca: "Estepa borrera", es: "Jaguarzo morisco", sci: "Cistus salviifolius", pista: "Estepa de fulles semblants a les de la sàlvia i flors blanques." },
    { id: "gatosa", ca: "Gatosa", es: "Aulaga", sci: "Ulex parviflorus", pista: "Mata molt punxosa de flors grogues." },
    { id: "romani", ca: "Romaní", es: "Romero", sci: "Salvia rosmarinus", pista: "Planta aromàtica de flors blaves, molt usada a la cuina." },
    { id: "llentiscle", ca: "Llentiscle", es: "Lentisco", sci: "Pistacia lentiscus", pista: "Arbust de fulles compostes, amb boletes vermelles que es tornen negres." },
    { id: "marfull", ca: "Marfull", es: "Durillo", sci: "Viburnum tinus", pista: "Arbust de flors blanques en ramells que floreix a l'hivern." },
    { id: "aladern", ca: "Aladern", es: "Aladierno", sci: "Rhamnus alaternus", pista: "Arbust de fulla perenne i lluent, amb fruits vermells que es tornen negres." },
    { id: "aritjol", ca: "Arítjol", es: "Zarzaparrilla", sci: "Smilax aspera", pista: "Liana punxosa de fulles en forma de cor i raïms de boletes vermelles." },
    { id: "heura", ca: "Heura", es: "Hiedra", sci: "Hedera helix", pista: "Enfiladissa que s'aferra a troncs i parets i no perd la fulla." },
    { id: "falguera", ca: "Falguera aquilina", es: "Helecho común", sci: "Pteridium aquilinum", pista: "Falguera gran que cobreix les clarianes; no fa flors." },
    { id: "vern", ca: "Vern", es: "Aliso", sci: "Alnus glutinosa", pista: "Arbre de les vores de les rieres, amb pinyetes petites." },
    { id: "avellaner", ca: "Avellaner", es: "Avellano", sci: "Corylus avellana", pista: "Arbust que fa avellanes; a l'hivern en pengen les candeles." },
    { id: "galzeran", ca: "Galzeran", es: "Rusco", sci: "Ruscus aculeatus", pista: "Mata baixa de falses fulles punxents, amb una bola vermella al mig." },
    { id: "ginesta", ca: "Ginesta", es: "Retama de olor", sci: "Spartium junceum", pista: "Arbust de branques primes i flors grogues molt oloroses." },
    { id: "farigola", ca: "Farigola", es: "Tomillo", sci: "Thymus vulgaris", pista: "Mata petita i aromàtica per a infusions i per a la cuina." },
    { id: "lligabosc", ca: "Lligabosc", es: "Madreselva", sci: "Lonicera implexa", pista: "Enfiladissa de flors llargues i perfumades." }
  ],
  ocells: [
    { id: "pit-roig", ca: "Pit-roig", es: "Petirrojo", sci: "Erithacus rubecula", pista: "Ocell petit amb el pit i la cara de color taronja." },
    { id: "merla", ca: "Merla", es: "Mirlo común", sci: "Turdus merula", pista: "El mascle és tot negre, amb el bec groc." },
    { id: "garsa", ca: "Garsa", es: "Urraca", sci: "Pica pica", pista: "Ocell blanc i negre de cua molt llarga." },
    { id: "gaig", ca: "Gaig", es: "Arrendajo", sci: "Garrulus glandarius", pista: "Ocell rosat amb una taca blava a les ales; amaga glans." },
    { id: "tallarol-capnegre", ca: "Tallarol capnegre", es: "Curruca cabecinegra", sci: "Curruca melanocephala", pista: "Ocell petit de les bosquines; el mascle té el cap negre i l'ull envoltat de vermell." },
    { id: "mallerenga-carbonera", ca: "Mallerenga carbonera", es: "Carbonero común", sci: "Parus major", pista: "Panxa groga amb una corbata negra al mig." },
    { id: "mallerenga-blava", ca: "Mallerenga blava", es: "Herrerillo común", sci: "Cyanistes caeruleus", pista: "Petita, de capell blau i panxa groga." },
    { id: "pinsa", ca: "Pinsà comú", es: "Pinzón vulgar", sci: "Fringilla coelebs", pista: "El mascle té el pit rosat i dues franges blanques a l'ala." },
    { id: "cadernera", ca: "Cadernera", es: "Jilguero", sci: "Carduelis carduelis", pista: "Cara vermella i una franja groga a l'ala." },
    { id: "gafarro", ca: "Gafarró", es: "Verdecillo", sci: "Serinus serinus", pista: "Petit i groguenc, de cant ràpid i metàl·lic." },
    { id: "picot-verd", ca: "Picot verd", es: "Pito real", sci: "Picus viridis", pista: "Picot verd amb el capell vermell; sovint menja formigues a terra." },
    { id: "picot-garser", ca: "Picot garser gros", es: "Pico picapinos", sci: "Dendrocopos major", pista: "Picot blanc i negre amb vermell sota la cua." },
    { id: "puput", ca: "Puput", es: "Abubilla", sci: "Upupa epops", pista: "Cresta en forma de ventall i ales ratllades de blanc i negre." },
    { id: "abellerol", ca: "Abellerol", es: "Abejaruco europeo", sci: "Merops apiaster", pista: "Molt acolorit; caça abelles i altres insectes al vol." },
    { id: "oriol", ca: "Oriol", es: "Oropéndola", sci: "Oriolus oriolus", pista: "El mascle és d'un groc intens, amb les ales negres." },
    { id: "rossinyol", ca: "Rossinyol", es: "Ruiseñor común", sci: "Luscinia megarhynchos", pista: "Ocell bru de cant molt variat, que sovint canta de nit." },
    { id: "tudo", ca: "Tudó", es: "Paloma torcaz", sci: "Columba palumbus", pista: "Colom gros amb una taca blanca al coll." },
    { id: "mussol", ca: "Mussol comú", es: "Mochuelo europeo", sci: "Athene noctua", pista: "Rapinyaire nocturn petit, d'ulls grocs." },
    { id: "gamarus", ca: "Gamarús", es: "Cárabo común", sci: "Strix aluco", pista: "Rapinyaire nocturn de bosc, de cap rodó i sense plomalls." },
    { id: "oliba", ca: "Òliba", es: "Lechuza común", sci: "Tyto alba", pista: "Rapinyaire nocturn de cara blanca en forma de cor." },
    { id: "aligot", ca: "Aligot comú", es: "Busardo ratonero", sci: "Buteo buteo", pista: "Rapinyaire de mida mitjana que plana sobre camps i boscos." },
    { id: "aliga-marcenca", ca: "Àliga marcenca", es: "Culebrera europea", sci: "Circaetus gallicus", pista: "Àliga de panxa clara que caça serps." },
    { id: "astor", ca: "Astor", es: "Azor común", sci: "Accipiter gentilis", pista: "Rapinyaire de bosc, de vol àgil entre els arbres." },
    { id: "esparver", ca: "Esparver", es: "Gavilán común", sci: "Accipiter nisus", pista: "Rapinyaire petit que caça ocellets entre la vegetació." },
    { id: "cucut", ca: "Cucut", es: "Cuco común", sci: "Cuculus canorus", pista: "Pon els ous als nius d'altres ocells." },
    { id: "pica-soques", ca: "Pica-soques blau", es: "Trepador azul", sci: "Sitta europaea", pista: "Baixa pels troncs de cap per avall; té l'esquena blavosa." },
    { id: "cargolet", ca: "Cargolet", es: "Chochín común", sci: "Troglodytes troglodytes", pista: "Un dels ocells més petits: bru i amb la cua aixecada." },
    { id: "bitxac", ca: "Bitxac comú", es: "Tarabilla europea", sci: "Saxicola rubicola", pista: "Es posa dalt de les mates; el mascle té el cap negre." }
  ]
};
