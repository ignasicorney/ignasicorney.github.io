// Dictats autocorrectius per cursos (acollida, ESO i batxillerat), amb el nivell
// del MECR de cada text (A1-C2), textos propis amb el format dels
// «Dictats en línia» de la Generalitat (llengua.gencat.cat): lectura seguida,
// lectura pausada amb la puntuació dictada i correcció paraula per paraula.
// Normativa de l'IEC (2017).
window.DICTATS = {
  nivells: [
    { id: "a1", nom: "A1", llarg: "Inicial (A1)" },
    { id: "a2", nom: "A2", llarg: "Bàsic (A2)" },
    { id: "b1", nom: "B1", llarg: "Elemental (B1)" },
    { id: "b2", nom: "B2", llarg: "Intermedi (B2)" },
    { id: "c1", nom: "C1", llarg: "Suficiència (C1)" },
    { id: "c2", nom: "C2", llarg: "Superior (C2)" }
  ],
  // Cursos (els botons de la pàgina); cada text en du un a «c»
  cursos: [
    { id: "acoll", nom: "Acollida", llarg: "Aula d'acollida" },
    { id: "1eso", nom: "1r ESO", llarg: "Primer d'ESO" },
    { id: "2eso", nom: "2n ESO", llarg: "Segon d'ESO" },
    { id: "3eso", nom: "3r ESO", llarg: "Tercer d'ESO" },
    { id: "4eso", nom: "4t ESO", llarg: "Quart d'ESO" },
    { id: "batx", nom: "Batx.", llarg: "Batxillerat" }
  ],
  // Dictats de la Generalitat (s'obren al seu web)
  oficials: [
    { nom: "Tots els nivells", url: "https://llengua.gencat.cat/ca/serveis/aprendre_catala/recursos-per-al-professorat/dictats-en-linia/index.html" },
    { nom: "Elemental (B1)", url: "https://llengua.gencat.cat/ca/serveis/aprendre_catala/recursos-per-al-professorat/dictats-en-linia/b1/" },
    { nom: "Intermedi (B2)", url: "https://llengua.gencat.cat/ca/serveis/aprendre_catala/recursos-per-al-professorat/dictats-en-linia/b2/" },
    { nom: "Suficiència (C1)", url: "https://llengua.gencat.cat/ca/serveis/aprendre_catala/recursos-per-al-professorat/dictats-en-linia/c1/" },
    { nom: "Novetats ortogràfiques", url: "https://llengua.gencat.cat/ca/serveis/aprendre_catala/recursos-per-al-professorat/dictats-en-linia/novetats-ortografiques/" }
  ],
  textos: [
    // A1 (aula d'acollida): vocabulari de les unitats de «Primeres passes»
    { id: "a1-casa", n: "a1", c: "acoll", titol: "Casa meva", tema: "La casa i la família",
      text: "Em dic Aïda i visc a la Bisbal. El meu pis és petit, però té molta llum. Té dues habitacions, una cuina, un bany i un balcó. Visc amb la meva mare i el meu germà. El gat dorm al sofà del menjador." },
    { id: "a1-classe", n: "a1", c: "acoll", titol: "La meva classe", tema: "L'escola",
      text: "A la meva classe som quinze alumnes. Tenim una pissarra, vuit taules i moltes cadires. A la motxilla porto una llibreta, un llapis i un bolígraf. La professora es diu Marta i parla molt a poc a poc. Estudio català cada dia." },
    { id: "a1-biblioteca", n: "a1", c: "acoll", titol: "A la biblioteca", tema: "La biblioteca",
      text: "Avui vaig a la biblioteca. Vull fer-me el carnet per endur-me llibres a casa. Necessito el document d'identitat. A la biblioteca hi ha ordinadors, diaris i pel·lícules. S'ha de parlar fluix. Obre de dilluns a divendres." },
    { id: "a1-lleure", n: "a1", c: "acoll", titol: "El cap de setmana", tema: "El temps lliure",
      text: "Els dissabtes jugo a futbol amb els meus amics. Els diumenges vaig a la piscina i nedo una hora. M'agrada molt escoltar música i ballar. No m'agrada gens mirar la tele. I a tu, què t'agrada fer?" },
    { id: "a2-familia", n: "a2", c: "acoll", titol: "La meva família", tema: "Accents",
      text: "Em dic Marta i tinc tretze anys. Visc a la Bisbal amb els meus pares i el meu germà petit, que es diu Pau. El meu pare és fuster i la meva mare treballa en una botiga de ceràmica. Els dissabtes anem a veure els avis, que viuen en un mas a prop del riu. L'àvia sempre fa coca i el meu avi ens explica històries de quan era jove." },
    { id: "a2-mercat", n: "a2", c: "acoll", titol: "Al mercat", tema: "ny, ll i ç",
      text: "Cada dijous hi ha mercat a la plaça. La Núria hi va amb el seu fill a comprar fruita i verdura: pomes, taronges, enciams, cebes i unes quantes castanyes. També compren formatge, ous i una mica de pernil. Al costat de la font hi ha una parada de flors molt bonica. El venedor és molt simpàtic i sempre els regala una llimona. Quan acaben, prenen una xocolata calenta al bar de la cantonada." },
    { id: "a2-estiu", n: "a2", c: "acoll", titol: "L'estiu", tema: "Apostrofació",
      text: "A l'estiu fa molta calor i l'escola tanca les portes. L'Anna i l'Oriol van a la platja cada matí. S'hi banyen, juguen a pilota i fan castells de sorra. A la tarda, l'avi els porta a la gelateria del port. L'Oriol sempre demana un gelat d'avellana i l'Anna, un de llimona. A la nit, s'asseuen a la terrassa i miren les estrelles." },
    { id: "a2-setmana", n: "a2", c: "acoll", titol: "La setmana del Jan", tema: "Majúscules i dies de la setmana",
      text: "El Jan té una setmana molt plena. El dilluns i el dimecres va a classe d'anglès. El dimarts juga a bàsquet amb l'equip del poble. El dijous a la tarda ajuda la seva tieta a la llibreria. El divendres, per fi, queda amb els amics al parc. El cap de setmana, si fa bon temps, va amb bicicleta fins a Corçà amb el seu pare." },

    { id: "b1-vacances", n: "b1", c: "1eso", titol: "Les vacances de la Berta", tema: "b i v",
      text: "La Berta va viatjar a Bellver de Cerdanya durant les vacances d'hivern. Hi va anar amb autobús amb la seva veïna, la Bibiana. Cada dia s'aixecaven aviat i caminaven pels boscos nevats. Una tarda van veure un voltor que volava sobre la vall. A la nit, bevien una tassa de brou ben calent i es divertien jugant a cartes. Abans de tornar, van comprar un cabàs ple de bolets i una ampolla de vi per als avis." },
    { id: "b1-girona", n: "b1", c: "1eso", titol: "Una visita a Girona", tema: "s, ss, c, ç i z",
      text: "Dissabte passat vam fer una excursió a Girona amb els companys de classe. Vam arribar a les onze i vam deixar les motxilles a la zona de l'estació. Després vam passejar pel barri vell i vam pujar les escales de la catedral. La guia ens va explicar que la ciutat ha patit molts setges al llarg de la història. A l'hora de dinar, vam seure a la plaça de la Independència i vam tastar els famosos xuixos. A la tornada, tothom estava cansat, però molt content: havia estat una jornada fantàstica." },
    { id: "b1-pastis", n: "b1", c: "1eso", titol: "El pastís de l'àvia", tema: "g, j, tg i tj",
      text: "L'àvia Josefina prepara el millor pastís de formatge del món. Primer barreja els ous amb el sucre i la mantega. Després hi afegeix el formatge i una mica de ratlladura de llimona. Diu que el secret és la paciència i que no hi ha res pitjor que tenir pressa. El pastís es cou a foc lent durant una hora. Quan és fet, el deixa refredar a la taula del jardí i l'endemà el mengem a la platja, amb la família, després de nedar." },
    { id: "b1-pluja", n: "b1", c: "2eso", titol: "Una tarda de pluja", tema: "Accent obert i tancat",
      text: "Quan plou, a casa ningú no sap què fer. El meu germà mira pel·lícules al sofà i la meva germana llegeix còmics a la seva habitació. Jo prefereixo escoltar música i escriure poemes a la llibreta. La mare diu que és el millor moment per endreçar els armaris, però ningú no li fa cas. Al vespre, quan para de ploure, sortim a passejar i l'aire fa olor de terra molla. És un plaer que només coneix qui viu en un poble." },

    { id: "b2-festival", n: "b2", c: "2eso", titol: "El festival de música", tema: "l·l i guionet",
      text: "Cada estiu, la vila celebra un festival de música que atreu milers de visitants. Enguany, la programació inclou vint-i-dos concerts, des de grups de rock fins a orquestres de cambra. La col·laboració dels veïns és imprescindible: hi ha voluntaris que munten l'escenari, d'altres que s'encarreguen de la il·luminació i n'hi ha que acullen els músics a casa seva. L'ajuntament ha instal·lat pantalles a la plaça perquè ningú no es perdi l'actuació final, que tindrà lloc el vint-i-vuit de juliol." },
    { id: "b2-biblioteca", n: "b2", c: "2eso", titol: "La biblioteca del barri", tema: "La h",
      text: "La biblioteca del barri ha fet cent anys i ho celebra amb una exposició d'història local. Hi ha fotografies antigues, mapes i un herbari que va recollir un mestre del poble. Els bibliotecaris han habilitat una sala on els infants poden escoltar contes i els adults, participar en tallers d'escriptura. Hom diu que és l'equipament més estimat de la ciutat, i no és estrany: cada dia hi entren centenars d'usuaris que hi troben un espai de silenci, d'harmonia i de coneixement." },
    { id: "b2-clima", n: "b2", c: "3eso", titol: "El canvi climàtic", tema: "Dièresi",
      text: "Els científics adverteixen que el canvi climàtic ja és una realitat que afecta la nostra vida quotidiana. Les conseqüències ja es noten en molts països. Les onades de calor són cada vegada més freqüents i la sequera obliga a reduir el consum d'aigua. A la Mediterrània, l'augment de la temperatura del mar perjudica la pesca i els ecosistemes. Per fer-hi front, cal una veritable reflexió col·lectiva i un compromís que vagi més enllà de les bones intencions. Els joves, que ho entenen perfectament, reclamen als governs mesures ambicioses i coherents." },
    { id: "b2-tren", n: "b2", c: "3eso", titol: "Un viatge en tren", tema: "Pronoms febles i guionet",
      text: "Vam agafar el tren a primera hora per anar a Portbou. En pujar-hi, ens vam asseure al costat de la finestra per veure-hi el mar. El revisor ens va demanar els bitllets i, després de mirar-se'ls una estona, ens els va tornar amb un somriure. A mig camí, una senyora ens va oferir galetes: no les volíem, però va insistir tant que en vam acabar menjant tres. Quan vam arribar, ens vam adonar que havíem oblidat el paraigua al seient. Ja no el tornarem a veure!" },

    { id: "c1-arxius", n: "c1", c: "4eso", titol: "La memòria dels pobles", tema: "Ortografia general",
      text: "Els arxius municipals guarden la memòria col·lectiva dels pobles. Entre els lligalls hi ha actes de plens, padrons d'habitants, plànols d'edificis desapareguts i, de tant en tant, alguna sorpresa: la carta d'un emigrant que escrivia des de l'Argentina o el programa d'una festa major de principis del segle passat. Consultar-los exigeix paciència i una certa intuïció, però la recompensa és immensa. Cada document és una peça del trencaclosques que ens permet reconstruir com vivien, què pensaven i què somiaven els nostres avantpassats." },
    { id: "c1-xarxes", n: "c1", c: "4eso", titol: "Les xarxes socials", tema: "x, ix, tx i ig",
      text: "Les xarxes socials han transformat la manera com ens informem i ens relacionem. En pocs segons, una notícia es difon arreu i genera milers de reaccions, sovint sense que ningú n'hagi comprovat la veracitat. Els experts adverteixen que aquesta immediatesa afavoreix la desinformació i la polarització. Tanmateix, també han permès que col·lectius tradicionalment exclosos facin sentir la seva veu. El repte, doncs, no és prescindir-ne, sinó aprendre a fer-ne un ús crític: contrastar les fonts, desconfiar dels titulars exagerats i no deixar-se arrossegar per l'eufòria del moment." },
    { id: "c1-ciencia", n: "c1", c: "4eso", titol: "La ciència ciutadana", tema: "-ció, -sió i -ssió",
      text: "La ciència ciutadana convida qualsevol persona a participar en projectes d'investigació. Els voluntaris observen ocells, compten papallones, registren la presència de mosquits o fotografien les meduses que arriben a les platges. Aquestes observacions, recollides amb rigor i transmeses per mitjà d'aplicacions mòbils, permeten als investigadors disposar d'una quantitat de dades que mai no podrien obtenir pel seu compte. A més de la utilitat científica, aquests projectes tenen una dimensió educativa evident: fomenten la curiositat, l'esperit crític i el respecte per l'entorn." },
    { id: "c1-tramuntana", n: "c1", c: "3eso", titol: "La tramuntana", tema: "Vocabulari i accents",
      text: "Els empordanesos diuen que la tramuntana els torna una mica bojos. Aquest vent del nord, fred i sec, pot bufar durant dies sencers amb una violència que doblega els xiprers i escombra els núvols del cel. Quan para, el paisatge apareix nítid, gairebé irreal: les Gavarres semblen més a prop, el Canigó s'albira nevat a l'horitzó i els camps llueixen una claredat enlluernadora. Molts escriptors n'han parlat, i no és estrany que hagi esdevingut un símbol d'aquesta terra, alhora aspra i generosa." },

    { id: "c2-escriure", n: "c2", c: "batx", titol: "L'ofici d'escriure", tema: "Ortografia i puntuació",
      text: "Escriure és, sobretot, un exercici de paciència. L'escriptor tria cada paraula, la sospesa, la descarta i hi torna, com un orfebre que poleix una joia que ningú no veurà mai del tot. Els esborranys s'acumulen al calaix; els dubtes, a la consciència. Hi ha dies que el text flueix amb una facilitat sorprenent i d'altres en què una sola frase esdevé una muralla infranquejable. Potser per això els bons llibres ens commouen tant: hi intuïm l'esforç que s'amaga rere cada línia aparentment espontània." },
    { id: "c2-traduccio", n: "c2", c: "batx", titol: "La traducció", tema: "Dièresi i formes verbals",
      text: "Traduir no consisteix a substituir mecànicament els mots d'una llengua pels d'una altra. El traductor ha de copsar el to, el ritme i les connotacions de l'original, i trobar-hi equivalències que no en traeixin l'esperit. Els jocs de paraules, els refranys i les al·lusions culturals són, sovint, autèntics maldecaps. Hi ha qui sosté que tota traducció és una traïció inevitable; d'altres, en canvi, la consideren una recreació que enriqueix la llengua d'arribada. Sigui com sigui, sense traductors la literatura universal ens seria, en bona part, inaccessible." },
    { id: "c2-aiguats", n: "c2", c: "batx", titol: "Els aiguats de tardor", tema: "Ortografia general",
      text: "A la tardor, quan l'aire fred xoca amb l'aigua encara tèbia de la Mediterrània, es formen tempestes d'una intensitat extraordinària. En poques hores pot ploure tant com en mesos sencers, i les rieres, seques la major part de l'any, es converteixen en torrents que arrosseguen fang, branques i, de vegades, cotxes. Els meteoròlegs fan servir models cada vegada més precisos, però l'orografia del país dificulta les previsions. La memòria dels aiguats històrics ens recorda que la prudència, en aquests casos, no és mai excessiva." },
    { id: "c2-paraula", n: "c2", c: "batx", titol: "La paraula dita", tema: "Subjuntiu i l·l",
      text: "Abans que existís l'escriptura, el coneixement es transmetia de boca a orella. Les rondalles, les cançons de bressol i els refranys eren el dipòsit de la saviesa col·lectiva, i els avis n'eren els custodis. Avui, en una societat saturada d'imatges i de textos efímers, la paraula dita conserva un poder singular: el d'una veu que ens interpel·la directament. Potser per això els pòdcasts i els contacontes han viscut un renaixement inesperat, com si necessitéssim, de tant en tant, tornar a seure al voltant del foc a escoltar." },
    // Més textos per curs (13.12.2026)
    { id: "b1-gavarres", n: "b1", c: "1eso", titol: "Excursió a les Gavarres", tema: "Apostrofació i contraccions",
      text: "Dijous passat vam fer una excursió a les Gavarres amb els companys de l'institut. Vam sortir de la Bisbal a les nou i vam pujar fins al santuari dels Àngels. Pel camí, el professor ens va ensenyar l'alzina més vella del bosc i ens va explicar com s'obté el suro. A dalt, vam menjar l'entrepà i vam mirar el paisatge de l'Empordà. Va ser un dia fantàstic." },
    { id: "b1-gos", n: "b1", c: "1eso", titol: "El meu gos", tema: "Vocals neutres: a o e, o o u",
      text: "El meu gos es diu Tro i té quatre anys. És petit, de pèl negre i orelles llargues. Cada tarda, quan torno de l'escola, el porto a passejar pel parc. Li agrada córrer darrere els coloms i jugar amb una pilota vella. A la nit dorm als peus del meu llit i, quan sent un soroll, borda fort." },
    { id: "b1-cuina", n: "b1", c: "2eso", titol: "Cuinem plegats", tema: "Accents i diftongs",
      text: "Els diumenges cuino amb el meu pare. Primer rentem les verdures i tallem la ceba, l'all i el pebrot. Després els posem a la paella amb una mica d'oli. Mentre es couen, preparem l'arròs i l'aigua. El meu pare diu que el secret és tenir paciència i no remenar gaire. Quan acabem, tota la família seu a taula i diu que és boníssim." },
    { id: "b2-assaig", n: "b2", c: "2eso", titol: "L'assaig general", tema: "Pronoms febles",
      text: "Demà fem el concert de Nadal i avui hem assajat tota la tarda. La directora ens ha dit que cantem massa fluix i que ens ho hem de creure més. En Pau s'havia descuidat la partitura i n'hi hem hagut de deixar una. Al final, quan ja ens n'anàvem, ens ha felicitat: «Si demà ho feu així, us aplaudiran molt»." },
    { id: "b2-temporal", n: "b2", c: "3eso", titol: "El temporal", tema: "b i v, s sonora i sorda",
      text: "Dimarts, un temporal de llevant va colpejar la costa. Les onades van arribar fins al passeig i van arrossegar la sorra de la platja. Els pescadors no van poder sortir a la mar i van haver d'amarrar les barques al port. Ara, els veïns es pregunten si cal construir un espigó o si és millor deixar que la natura segueixi el seu curs." },
    { id: "b2-mobil", n: "b2", c: "3eso", titol: "El primer mòbil", tema: "Accentuació",
      text: "Quan vaig tenir el primer mòbil, tenia dotze anys i em semblava un tresor. Hi passava hores, mirant vídeos i enviant missatges. Els meus pares, preocupats, van decidir que l'havia de deixar al menjador abans de sopar. Al principi m'enfadava, però ara agraeixo aquella norma: llegeixo més, dormo millor i continuo veient els amics, però cara a cara." },
    { id: "c1-cartes", n: "c1", c: "4eso", titol: "Les cartes de l'àvia", tema: "Ortografia general",
      text: "Fa uns mesos vam trobar a les golfes una capsa plena de cartes que la meva àvia havia escrit durant la postguerra. Hi explicava la seva vida a la fàbrica, les cues per aconseguir pa i la por que li feia el silenci de les nits. Algunes línies són gairebé il·legibles, però totes desprenen una tendresa que ens ha commogut. Ara les estem transcrivint perquè no es perdin." },
    { id: "c1-debat", n: "c1", c: "4eso", titol: "El debat", tema: "Puntuació i connectors",
      text: "Durant el debat, els dos grups van defensar postures oposades. D'una banda, uns sostenien que les pantalles afavoreixen l'aprenentatge; de l'altra, els contraris insistien que dificulten la concentració. Tanmateix, tots van coincidir en una idea: cal aprendre a fer-ne un ús crític. Al final, el moderador va concloure que, més que prohibir, cal educar." },
    { id: "c2-suro", n: "c2", c: "batx", titol: "El suro", tema: "Lèxic i ortografia",
      text: "La indústria surera va marcar durant més d'un segle la vida de molts pobles de les Gavarres. Els peladors, amb destresa i paciència, despullaven les alzines sureres cada deu anys, aproximadament, i les panes de suro viatjaven fins als tallers, on es convertien en taps. Avui aquell ofici gairebé ha desaparegut, però el paisatge en conserva l'empremta i la memòria." }
  ]
};
