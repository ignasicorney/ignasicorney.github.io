// =============================================================================
// Les cartes del memory de les Gavarres (les de l'Ignasi: 21 ocells i 20 plantes).
// Cada espècie: id (= nom del fitxer a jocs/memory/cartes/<grup>/), nom en català
// tal com surt a la carta (ca), en castellà (es), nom científic (sci) i una pista.
// Imatges: <id>-p.jpg (petita, per al tauler) i <id>.jpg (gran, per ampliar-la).
// =============================================================================
window.GAVARRES = {
  ocells: [
    { id: "cadernera", ca: "Cadernera", es: "Jilguero", sci: "Carduelis carduelis", pista: "Cara vermella i una franja groga a l'ala." },
    { id: "picot-garser", ca: "Picot garser", es: "Pico picapinos", sci: "Dendrocopos major", pista: "Picot blanc i negre amb una taca vermella sota la cua." },
    { id: "tallarol-casquet", ca: "Tallarol de casquet", es: "Curruca capirotada", sci: "Sylvia atricapilla", pista: "El mascle porta un casquet negre i la femella, un de bru." },
    { id: "tallarol-capnegre", ca: "Tallarol de cap negre", es: "Curruca cabecinegra", sci: "Sylvia melanocephala", pista: "Cap negre i l'ull envoltat d'un anell vermell." },
    { id: "picot-verd", ca: "Picot verd", es: "Pito real", sci: "Picus viridis", pista: "Picot verd amb el capell vermell; sovint menja formigues a terra." },
    { id: "titella", ca: "Titella", es: "Bisbita pratense", sci: "Anthus pratensis", pista: "Ocell petit i bru, ratllat, que corre per terra als prats." },
    { id: "mosquiter", ca: "Mosquiter comú", es: "Mosquitero común", sci: "Phylloscopus collybita", pista: "Petit i verdós; el seu cant repeteix «txif-txaf»." },
    { id: "raspinell", ca: "Raspinell", es: "Agateador europeo", sci: "Certhia brachydactyla", pista: "Puja pels troncs en espiral i hi busca insectes amb el bec corbat." },
    { id: "pica-soques", ca: "Pica-soques", es: "Trepador azul", sci: "Sitta europaea", pista: "Baixa pels troncs de cap per avall; té l'esquena blavosa." },
    { id: "puput", ca: "Puput", es: "Abubilla", sci: "Upupa epops", pista: "Cresta en forma de ventall i ales ratllades de blanc i negre." },
    { id: "duc", ca: "Duc o mussol", es: "Búho real", sci: "Bubo bubo", pista: "El rapinyaire nocturn més gran, amb plomalls al cap i ulls taronja." },
    { id: "abellerol", ca: "Abellerol", es: "Abejaruco europeo", sci: "Merops apiaster", pista: "Molt acolorit; caça abelles i altres insectes al vol." },
    { id: "cargolet", ca: "Cargolet", es: "Chochín común", sci: "Troglodytes troglodytes", pista: "Un dels ocells més petits: bru i amb la cua aixecada." },
    { id: "tord-comu", ca: "Tord comú", es: "Zorzal común", sci: "Turdus philomelos", pista: "Pit clar ple de taques fosques; trenca cargols picant-los contra una pedra." },
    { id: "rossinyol-bord", ca: "Rossinyol bord", es: "Ruiseñor bastardo", sci: "Cettia cetti", pista: "Cant fort i explosiu que esclata d'entre els matolls de les rieres; es deixa veure poc." },
    { id: "rossinyol", ca: "Rossinyol", es: "Ruiseñor común", sci: "Luscinia megarhynchos", pista: "Ocell bru de cant molt variat, que sovint canta de nit." },
    { id: "bruel", ca: "Bruel", es: "Reyezuelo listado", sci: "Regulus ignicapilla", pista: "Petitíssim, amb una cresta taronja i una cella blanca." },
    { id: "mallerenga-blava", ca: "Mallerenga blava", es: "Herrerillo común", sci: "Cyanistes caeruleus", pista: "Petita, de capell blau i panxa groga." },
    { id: "mallerenga-cuallarga", ca: "Mallerenga cuallarga", es: "Mito común", sci: "Aegithalos caudatus", pista: "Bola rosada i blanca amb una cua molt llarga; va en grupets." },
    { id: "mallerenga-carbonera", ca: "Mallerenga carbonera", es: "Carbonero común", sci: "Parus major", pista: "Panxa groga amb una corbata negra al mig." },
    { id: "blauet", ca: "Blauet", es: "Martín pescador común", sci: "Alcedo atthis", pista: "Blau brillant i taronja; es llança a l'aigua a pescar." }
  ],
  plantes: [
    { id: "aloc", ca: "Aloc", es: "Sauzgatillo", sci: "Vitex agnus-castus", pista: "Arbust de rieres amb fulles palmades i espigues de flors liles." },
    { id: "cap-dase", ca: "Cap d'ase", es: "Cantueso", sci: "Lavandula stoechas", pista: "Espígol de flors morades coronades per unes bràctees com orelles." },
    { id: "vern", ca: "Vern", es: "Aliso", sci: "Alnus glutinosa", pista: "Arbre de les vores de les rieres, amb pinyetes petites." },
    { id: "raim-de-pastor", ca: "Raïm de pastor", es: "Uva de pastor", sci: "Sedum sediforme", pista: "Planta de fulles carnoses com grans de raïm, que viu a les roques." },
    { id: "abellera-daranya", ca: "Abellera d'aranya", es: "Orquídea araña", sci: "Ophrys sphegodes", pista: "Orquídia amb una flor que sembla una aranya." },
    { id: "pi-blanc", ca: "Pi blanc", es: "Pino carrasco", sci: "Pinus halepensis", pista: "Pi d'escorça grisenca, molt resistent a la sequera." },
    { id: "roure", ca: "Roure", es: "Roble", sci: "Quercus robur", pista: "Arbre de fulles lobulades que fa glans." },
    { id: "alzina", ca: "Alzina", es: "Encina", sci: "Quercus ilex", pista: "Arbre de fulla perenne i dura que fa glans; forma alzinars." },
    { id: "estepa-negra", ca: "Estepa negra", es: "Jaguarzo negro", sci: "Cistus monspeliensis", pista: "Mata de fulles estretes i enganxoses i flors blanques." },
    { id: "lleteresa", ca: "Lleteresa", es: "Lechetrezna", sci: "Euphorbia characias", pista: "Si es trenca, treu un làtex blanc i tòxic." },
    { id: "arc-blanc", ca: "Arç blanc", es: "Majuelo", sci: "Crataegus monogyna", pista: "Arbust espinós de flors blanques i fruits vermells petits." },
    { id: "boix-grevol", ca: "Boix-grèvol", es: "Acebo", sci: "Ilex aquifolium", pista: "Fulles punxents i lluents i boles vermelles; planta protegida." },
    { id: "aladern", ca: "Aladern", es: "Labiérnago", sci: "Phillyrea latifolia", pista: "Arbust de fulla perenne, amb fruits negres i petits." },
    { id: "englantina", ca: "Englantina (rosa de bosc)", es: "Rosal silvestre", sci: "Rosa canina", pista: "Roser silvestre de flors rosades; els fruits són els gavarrons." },
    { id: "violeta-boscana", ca: "Violeta boscana", es: "Violeta silvestre", sci: "Viola reichenbachiana", pista: "Flor petita i morada del sotabosc, de fulles en forma de cor." },
    { id: "tarongina", ca: "Tarongina", es: "Toronjil", sci: "Melissa officinalis", pista: "Herba que fa olor de llimona; s'usa en infusions calmants." },
    { id: "bruc-boal", ca: "Bruc boal", es: "Brezo blanco", sci: "Erica arborea", pista: "Arbust de flors blanquinoses molt petites; de la soca se'n fan pipes." },
    { id: "argelaga-negra", ca: "Argelaga negra", es: "Aulaga negra", sci: "Calicotome spinosa", pista: "Mata molt punxosa de flors grogues." },
    { id: "arboc", ca: "Arboç", es: "Madroño", sci: "Arbutus unedo", pista: "Fruits rodons, vermells i granulats: les cireres d'arboç." },
    { id: "morro", ca: "Morró", es: "Pamplina", sci: "Stellaria media", pista: "Herba d'horts i marges, de flors blanques petites i tiges amb una filera de pèls; menjar d'ocells." }
  ]
};
