// =============================================================================
// MERCATS, FIRES I FESTES MAJORS DEL BAIX EMPORDÀ, I MÉS SANTS — Bitàcola · 23.12.2026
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
  const FESTES = [
    [1, "7", "Verges"], [1, "22", "Regencós"], [1, "22", "Rupià"],
    [5, "dg2", "Cruïlles"],
    [6, "24", "Foixà"], [6, "24", "Palamós"], [6, "29", "Begur"], [6, "29", "Calella de Palafrugell"],
    [7, "17", "Fonteta"], [7, "20", "Palafrugell"], [7, "20", "Rupià"], [7, "22", "Ullà"], [7, "24", "Santa Cristina d'Aro"],
    [7, "26", "L'Estartit"], [7, "30", "Gualta"], [7, "ds1", "Fontanilles"], [7, "dg1", "Ultramort"], [7, "ds2", "Calonge"],
    [8, "1", "Parlavà"], [8, "1", "Sant Feliu de Guíxols"], [8, "6", "Peratallada"], [8, "10", "Ullastret"],
    [8, "15", "La Bisbal d'Empordà"], [8, "15", "Platja d'Aro"], [8, "15", "La Tallada d'Empordà"], [8, "15", "Tamariu"],
    [8, "20", "Vulpellac"], [8, "25", "Torroella de Montgrí"], [8, "dg1", "Pals"], [8, "~25", "Monells"], [8, "ult", "Llafranc"],
    [9, "1", "Sant Antoni de Calonge"], [9, "1", "Torrent"], [9, "8", "Castell d'Aro"], [9, "12", "Colomers"],
    [9, "dg2", "Verges"], [9, "dg3", "Begur"], [9, "dg3", "Palamós (barri de Sant Joan)"], [9, "~21", "Vall-llobrega"],
    [10, "dg1", "Corçà"],
    [11, "11", "Calonge"], [11, "~11", "Jafre"],
    [12, "10", "Ultramort"],
    [0, "P+7", "Castell d'Aro"], [0, "P+49", "Palafrugell (Festes de Primavera)"], [0, "P+56", "La Pera"]
  ];
  const FIRES = [[11, "30", "Torroella de Montgrí"]];

  // Sants del Calendari dels pagesos que no eran a sants.js (s'afegeixen al final del seu dia)
  const MES_SANTS = {
    1: `1 Sant Manuel · Sant Concordi · Santa Eufrosina
2 Santa Emma
3 Sant Anter
4 Sant Titus · Santa Àngela de Foligno
5 Sant Telesfor · Santa Emiliana · Santa Amèlia
6 Sants Melcior, Gaspar i Baltasar · Mare de Déu dels Reis
7 Sant Julià
8 Sant Apol·linar · Sants Eladi i Teòfil
9 Santa Marciana
10 Sant Agató · Beat Gregori X
11 Sant Salvi · Santa Hortènsia
12 Sant Arcadi · Sant Nazari · Sant Bernat de Corleone · Santa Tatiana
13 Sant Gumersind · Santa Verònica de Binasco
14 Sant Malaquies
15 Sant Habacuc · Santa Secundina
16 Sant Marcel I · Santa Priscil·la
17 Sant Alfred · Santa Leonil·la · Santa Rosalina de Vilanova
18 Santa Liberata · Santa Beatriu
19 Santa Pia
22 Sant Anastasi · Sant Víctor
23 Santa Emerenciana
26 Santa Paula
27 Sant Mer (Emeri)
28 Sant Julià · Sant Tirs
29 Sant Sulpici Sever · Sant Constanci
31 Sant Tarsici`,
    2: `2 Sant Corneli
3 Santa Celerina
4 Santa Joana de Valois
5 Santa Alícia (Adelaida)
6 Sants Pau Miki i companys
8 Santa Elisenda
9 Sant Sabí
10 Sants Ireneu i Jacint
11 Sant Llàtzer · Sant Desideri
12 Beata Humbelina
13 Sant Benigne · Santes Fusca i Maura
15 Santa Geòrgia
16 Sant Faustí
17 Sant Ròmul
18 Sant Eladi · Sants Silvà i Secundí
19 Beat Àlvar de Còrdova · Sant Mansuet · Sant Conrad
20 Sants Nemesi i Potami · Santa Amada
21 Sant Vèrul
22 Santa Elionor
23 Santa Marta d'Astorga
24 Sant Edilbert · Santa Primitiva
26 Sant Nèstor · Sant Fèlix · Sant Porfiri
27 Sant Baldomer · Santa Honorina
28 Sant Romà · Sant Teòfil`,
    3: `1 Santa Eudòcia
2 Sant Luci · Sant Absaló · Santa Genara
3 Sants Emeteri i Celoni
4 Sant Luci I · Sant Arcadi
5 Mare de Déu d'Àfrica · Sants Adrià i Focas · Sant Teòfil
6 Sant Víctor
7 Santa Teresa Margarida Redi
8 Sant Julià
9 Sant Càndid
10 Sant Melitó · Sant Macari · Sant Caius
11 Santa Àurea (Òria)
12 Sant Bernat · Sant Teòfanes
13 Sants Roderic i Salomó · Sants Macedoni i Patrícia
14 Santa Florentina · Sant Afrodisi · Sant Arnal
15 Santa Madrona · Sant Ramon de Fitero
16 Sant Agapit · Sant Hilari
17 Santa Gertrudis de Brabant
18 Sant Anselm
19 Santa Quintil·la
20 Sant Ambròs de Siena · Santes Eufèmia i Alexandra
21 Sant Filemó · Santa Fabiola
22 Sants Deogràcies i Benvingut · Sant Octavià · Santa Lea
23 Sant Toribi de Mogrovejo · Santa Àquila
24 Sants Agapit i Llatí · Sant Simeó
25 Sant Humbert · Santa Berta
26 Sant Brauli · Santa Màxima · Santa Lara
27 Sant Joan Ermità · Santa Lídia
28 Sant Guntram · Sants Càstor i Doroteu
29 Sant Eustasi · Sant Armogast · Sant Ciril
30 Sant Quirí · Sant Règul
31 Beat Amadeu de Savoia · Sant Amós · Santa Balbina`,
    4: `1 Sant Venanci · Santa Teodora
2 Santa Maria Egipcíaca
3 Sant Sixt I · Santa Àgape · Beata Guiomar
4 Sant Plató · Sant Benet el Negre · Beata Liduvina
5 Santa Emília · Santa Irene
6 Sant Guillem · Sants Marcel·lí i Platònides
7 Sant Epifani · Sant Sadurní
8 Sants Amanci i Dionís · Santes Màxima i Macària
9 Santa Maria Cleofàs · Sants Acaci i Marcel
10 Sant Ezequiel · Sants Terenci i Pompeu · Sant Dimes
11 Sant Isaac · Sant Antipas
12 Sant Damià · Sant Zenó · Santa Visia
13 Sant Martí I · Sant Carpus · Sant Ursus
14 Sants Tiburci, Valerià i Màxim · Sant Lambert
15 Santes Basilissa i Anastàsia · Sant Crescent
16 Sant Toribi de Liébana
17 Sant Anicet · Sant Robert
18 Sants Eleuteri i Antia
19 Sants Expedit, Vicenç i Sòcrates
20 Sants Sulpici i Servilià
21 Sant Silví · Sant Simeó
22 Sant Caius · Sant Leònides · Sant Apel·les
23 Sant Adalbert
24 Sant Fidel de Sigmaringen · Santa Maria Eufràsia Pelletier
25 Sant Anian · Santa Calixta
26 Mare de Déu del Bon Consell · Sant Anaclet (Clet)
27 Sants Tertulià i Teòfil · Santa Zita
28 Santa Valèria · Santa Teodora · Beat Luquesi
29 Sant Robert
30 Sant Josep Benet Cottolengo · Sant Amador · Sant Pomponi · Santa Sofia`,
    5: `1 Sant Aniol · Sant Jeremies · Sant Segimon · Santa Grata
2 Mare de Déu d'Araceli · Sants Fèlix i Vindemial · Santa Zoè · Santa Mafalda
3 Invenció de la Santa Creu · Sant Alexandre I · Santa Antonina · Santa Maura
4 Sant Silvà · Sant Veneri · Sants Paulí i Florià
5 Sant Teodor · Santes Irene i Crescenciana
6 Sant Joan davant la Porta Llatina · Sant Evodi · Sant Domènec Savio · Santa Beneta · Santa Judit
7 Sants Quadrat, Sixt i Eovald (Hou)
8 Maria Mitjancera · Mare de Déu de Pompeia · Mare de Déu del Toro
9 Sant Geronci · Sant Hermas · Beat Nicolau Albergati
10 Sant Job · Sant Antoní · Santa Beatriu
12 Sants Nereu i Aquileu · Sant Domènec de la Calzada
14 Sant Bonifaci · Santa Gemma Galgani
15 Sants Torquat i Indaleci
16 Sants Honorat i Ubald · Sant Joan Nepomucè · Sant Simó Stock
17 Sant Aquilí · Santa Restituta
18 Sant Joan I · Sant Fèlix de Cantalici
19 Sant Iu (Ivó) · Sant Francesc Coll
20 Sant Baldiri (Boi) · Santa Basila
21 Sant Secundí · Sant Valent · Santa Virgínia
22 Santa Júlia · Sants Marcià i Ató
23 Sant Joan Baptista de Rossi · Sant Mercurial
24 Mare de Déu de la Providència · Sant Vicenç de Lerins
25 Santa Maria Magdalena de Pazzi
26 Santa Maria Anna de Jesús Paredes
27 Sants Juli i Ranulf · Sant Eutropi
28 Sants Emili, Fèlix, Príam, Llucià i Eladi
30 Sants Basili i Emèlia · Beat Pere Tarrés
31 Sant Pascasi`,
    6: `1 Sant Ignasi (Íñigo) · Santa Laura
2 Sant Eugeni I · Sants Germà, Paulí, Just i Sici
3 Santa Clotilde · Santa Oliva
4 Santes Rut i Noemí
5 Sant Sanç · Santa Zenaida
6 Santes Càndida i Paulina
7 Sant Robert · Sants Pere i Licarió
8 Sants Guillem i Maximí · Santa Cal·líope
9 Sants Primus i Felicià · Santa Pelàgia
10 Sants Críspul i Restitut
11 Sant Parisi · Santa Alícia (Adelaida)
12 Sant Joan de Sahagún · Sant Onofre · Sant Nabor
13 Santa Aquilina
14 Sants Fèlix i Rufí · Santa Digna
15 Sant Bernat de Menthon
16 Sant Ferriol
17 Sants Manuel, Sabel i Ismael · Sant Raineri
18 Santa Marina · Santa Isabel
19 Sants Gervasi i Protasi · Santa Juliana de Falconieri · Santa Aurora
20 Santa Florentina · Santa Elia
21 Sant Ramon de Roda · Sant Rodolf · Santa Demètria
22 Sant Paulí de Nola · Sant Tomàs More
23 Sant Zenas · Sant Jacob · Santa Alícia
24 Sant Orenci i germans · Sants Simplici i Teodulf
25 Sant Guillem · Santa Eva
26 Sants Joan i Pau · Santa Perseveranda
27 Sant Ladislau · Sant Rodolf
28 Sant Pau I · Sant Argimir · Santa Marcel·la
29 Santa Beneta · Santa Beneïda · Santa Maria, mare de Joan Marc
30 Primers màrtirs de l'Església de Roma · Sant Marçal · Santa Lucina`,
    7: `1 Preciosíssima Sang de Crist · Santa Elionor
2 Santa Monegunda
3 Sant Anatoli · Sant Eulogi i companys
4 Santa Berta · Sant Laureà
5 Sant Antoni Maria Zaccaria · Santa Filomena
6 Santa Dominica · Sant Isaïes
7 Sant Fermí
8 Sants Adrià III i Eugeni III · Sants Àquila i Priscil·la
9 Mare de Déu Reina de la Pau · Sant Ciril · Santa Anatòlia
10 Santes Rufina i Secunda · Santa Amèlia
11 Sant Pius I
12 Santa Epifana
13 Sant Anaclet · Sants Joel i Esdras · Santa Sara
14 Sant Francesc Solano · Santa Adela
15 Sant Pompili Maria Pirrotti
16 Santa Maria Magdalena Postel
17 Sant Aleix · Sant Lleó IV · Santa Marcel·lina · Santa Generosa
18 Sant Frederic · Santa Simforosa i els seus set fills
19 Santa Macrina · Sant Símmac · Sant Pere de Cadireta
20 Santa Liberata · Santa Càssia
21 Sant Daniel · Santa Pràxedes
22 Sants Teòfil i Plató
23 Sant Apol·linar · Santa Primitiva
24 Santa Niceta · Sants Boris i Víctor
25 Sant Teodomir · Santa Valentina
26 Santa Exupèria
27 Sant Pantaleó · Sant Bertold · Sant Celestí I · Santes Juliana i Semproniana
28 Sants Nazari i Cels
29 Santa Serafina · Sant Olaf · Sant Pròsper · Sant Adam
31 Sant Fabi · Sant Germà`,
    8: `1 Sant Pere ad vincula · Santes Fe, Esperança i Caritat
2 Sant Eusebi de Vercelli · Sant Esteve I
3 Sant Gamaliel · Sant Gustau · Santa Cira
4 Sant Aristarc · Santa Perpètua
5 Sant Osvald · Santa Afra
6 Transfiguració del Senyor (el Salvador) · Sant Hormisdas
7 Sant Sixt II · Sant Albert de Sicília
8 Sants Ciríac i Llarg
9 Sant Romà · Sant Domicià · Sants Firmus i Rústic
10 Sant Deodat · Santa Astèria
11 Santa Susanna · Sant Tiburci
12 Sant Herculà · Sant Anicet · Santes Felicíssima i Hilària
13 Sant Poncià · Sant Hipòlit · Sant Cassià
14 Sant Eusebi · Sant Calixt · Santa Atanàsia
15 Sant Tarsici
16 Sant Esteve d'Hongria · Santa Serena
17 Sants Estrató i Mamet · Sant Isaac
18 Sants Agapit, Hermes i Serapió
19 Sant Joan Eudes · Sant Lluís de Tolosa · Sant Marià
20 Sant Samuel
21 Sant Privat · Santa Ciríaca
22 Sant Timoteu · Sant Hipòlit
23 Sant Felip Benici · Sant Zaqueu
24 Sant Patrici · Santa Àurea
25 Sant Lluís de França · Sant Genís
26 Sant Ceferí
27 Sant Cesari
28 Sants Hermetes i Pelai · Sant Moisès
30 Santa Joana Jugan · Sant Fiacre
31 Sant Arístides · Santes Rufina i Ammia`,
    9: `1 Sant Lleïr · Sant Llop · Sant Artur · Santa Anna, profetessa
2 Sant Antoní · Santa Raquel
3 Sant Sàndal · Santa Basilissa
4 Mare de Déu del Consol · Sant Bonifaci I · Santa Rosalia · Santa Rosa de Viterbo
5 Sant Llorenç Justinià · Sant Victorí · Santa Obdúlia
6 Sant Zacaries · Sant Petroni · Sant Onesífor · Sant Eleuteri
7 Santa Regina · Sants Evorci i Augustal
8 Mares de Déu Trobades · Mare de Déu de Núria · Sants Adrià i Nèstor · Sant Sergi I
10 Sant Nicolau de Tolentino
11 Sants Protus i Jacint · Sant Vicenç · Santa Teodora
12 Mare de Déu de Lluc · Sant Guiu
13 Sant Amat · Sants Ligori i Felip
14 Sant Crescenci · Santa Ròsula
15 Sant Nicomedes · Sant Albí
16 Santa Edita · Beata Imelda
17 Impressió de les llagues de sant Francesc · Santa Ariadna · Santa Coloma
18 Sant Ferriol · Santes Sofia i Irene
19 Sants Gener i Nil
20 Sants Eustaqui i Teopista · Santa Felipa · Santa Càndida
21 Santa Ifigènia
22 Sant Fèlix IV · Santa Digna
23 Santa Sira
24 Sant Gerard (Grau) · Sant Pacífic · Sants Andoqui i Tirs
25 Sant Cleofàs · Santes Aurèlia i Neomísia
26 Sant Nil · Santa Justina
27 Sants Adolf i Joan · Sant Caius
28 Sants Exuperi i Salomó · Sant Heliodor
29 Santa Gudèlia
30 Sants Gregori i Honori · Santa Sofia`,
    10: `1 Santa Júlia
2 Beat Berenguer de Peralta
3 Santa Maria Josepa Rosselló
4 Sants Marc i Marcià · Santa Àurea
5 Sant Plàcid · Santa Caritina · Santa Gala
6 Sants Emili, Cast, Marcel i Sadurní
7 Sants Sergi i Bacus · Sant Marc
8 Sant Nèstor · Santa Reparada
9 Santa Publia
10 Sant Eulampi · Sant Paulí
11 Santa Placídia · Sant Joan XXIII
12 Sant Serafí · Santa Domnina
13 Sants Gener, Marçal i Florenci · Santa Celedònia
14 Sant Evarist · Sant Just · Santa Fortunata
15 Sant Bru · Sant Antíoc
16 Sant Galderic · Sant Gal · Sant Florentí
17 Sant Víctor · Beat Rodolf
18 Sant Just · Santa Trifònia
19 Santa Laura
20 Sant Artemi · Sant Andreu de Creta
21 Santa Cèlia · Santa Grisel·la · Santa Cilínia
22 Sant Heracli
23 Sant Severí · Sants Servand i Germà
24 Sant Martirià · Sant Aretas i companys
25 Sants Crisant i Daria · Sants Crispí i Crispinià
26 Sant Rústic
27 Sant Gaudiós · Sant Florenci
28 Santa Ciril·la
29 Sant Maximilià · Santa Eusèbia
30 Sant Marcel i els seus fills Claudi, Luperc i Victori · Santa Eutròpia
31 Sant Wolfgang · Santa Lucil·la`,
    11: `1 Sants Vigor i Licini
2 Sant Victorí
3 Sant Hubert · Santa Sílvia
4 Sant Fèlix de Valois · Sants Vidal i Agrícola · Santa Modesta
5 Sant Fibici · Santa Bertila
7 Sants Herculà i Ernest · Sant Amarant · Sant Florenci
8 Sants Sever, Severià, Carpòfor i Victorí · Sant Godefrid
9 Sant Crist de Balaguer · Sant Orestes
10 Sant Andreu Avel·lí · Sant Tiberi
11 Sant Menna · Sant Veranus
12 Sant Emilià (Millán de la Cogolla) · Sant Nil
13 Sant Estanislau de Kostka
14 Sant Josep Pignatelli · Santa Veneranda
15 Sant Eugeni
16 Sant Edmond
17 Sant Gregori Taumaturg · Sants Alfeu i Zaqueu
18 Sant Aureli · Sant Ot (Odó)
19 Sant Faust (Fost) · Sant Crispí
20 Sant Benigne
21 Sant Honori · Sant Gelasi I
22 Sants Filemó i Àpfia
23 Santa Lucrècia
24 Sants Crisògon i Crescencià
25 Sant Gonçal
26 Sant Joan Berchmans · Sant Conrad
28 Sant Ruf · Sant Mansuet · Sant Jaume de la Marca
29 Sant Demetri · Santa Il·luminada
30 Sant Troià · Santes Justina i Maura`,
    12: `1 Sant Nahum · Santa Natàlia · Santa Càndida
2 Santa Elisa · Sant Silvà
3 Sant Sofonies · Sant Cassià
4 Santa Ada
5 Sant Dalmau
6 Sant Majòric · Santa Asel·la · Santa Carme Sallés
7 Sant Agató · Sant Eutiquià
8 Sant Eucari · Sant Romaric · Sant Macari
9 Sant Restitut · Santa Valèria
10 Sant Trobat
11 Sant Daniel Estilita · Sant Sabí
13 Santa Otília · Sant Autbert · Sant Antíoc
14 Sant Nicasi · Sant Abundi
15 Sant Maximí
16 Sants Ananies, Azaries i Misael · Santa Albina
17 Sant Franc de Sena · Santa Vivina · Beata Iolanda
18 Sant Gacià
19 Sant Anastasi I · Santa Tea · Beat Urbà V
20 Sant Benjamí · Sant Macari
21 Sant Severí · Sant Gliceri
22 Sants Zenó i Demetri
23 Sant Teòdul
24 Sants Teòtim i Drus · Santes Irmina i Tarsila
25 Santa Anastàsia
26 Sants Dionís i Zòsim · Sant Marí
27 Sant Teòfanes
28 Sant Abel · Santa Dòmina
29 Sant Víctor
30 Sant Mansuet · Sant Raineri · Santa Anísia
31 Santa Coloma · Santa Melània la Jove`
  };
  const EXTRA = {};
  Object.keys(MES_SANTS).forEach(m => MES_SANTS[m].split("\n").forEach(l => {
    const i = l.indexOf(" "); EXTRA[m + "-" + l.slice(0, i)] = l.slice(i + 1).split(" · ");
  }));
  const mesSants = iso => { const p = iso.split("-").map(Number); return EXTRA[p[1] + "-" + p[2]] || []; };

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
    return (memEf[y] = o);
  }
  const efemerides = iso => efAny(Number(iso.slice(0, 4)))[iso] || [];
  const BUIT = { festes: [], fires: [] };
  const actes = iso => any(Number(iso.slice(0, 4)))[iso] || BUIT;
  const mercats = iso => MERCATS[setm(Date.parse(iso + "T00:00:00Z"))];
  window.Pagesos = { mercats, actes, mesSants, efemerides };
})();
