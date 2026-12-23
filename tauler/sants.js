// =============================================================================
// SANTORAL I FASES DE LA LLUNA — Bitàcola · 23.12.2026
// El fa servir el calendari i agenda (també el que es veu a Notícies del guió de La TdG).
//
// Sants: Calendari dels pagesos 2027 (Publicacions Tomàs); el 29.02 no hi és i s'hi ha posat a part.
// Per canviar un dia, n'hi ha prou d'editar la línia: els sants van separats per « · » i el primer és el principal.
// Lluna: es calcula aquí mateix (Meeus, Astronomical Algorithms, cap. 49); no depèn de cap web.
// =============================================================================
(function () {
  const TAULA = {
    1: `Santa Maria, Mare de Déu · Santíssim Nom de Jesús (Manuel) · Sant Concordi · Santa Eufrosina
Sant Basili el Gran i sant Gregori Nazianzè · Santa Emma
Santa Genoveva · Sant Anter
Sant Rigobert de Reims · Sant Titus · Santa Àngela de Foligno
Sant Simeó Estilita · Sant Telesfor · Santa Emiliana · Santa Amèlia
Epifania del Senyor (Reis) · Sants Melcior, Gaspar i Baltasar · Mare de Déu dels Reis
Sant Ramon de Penyafort · Sant Julià
Santa Gúdula · Sant Apol·linar · Sants Eladi i Teòfil
Sant Julià i santa Basilissa · Sant Eulogi de Còrdova · Santa Marciana
Sant Pere Ursèol · Sant Agató · Beat Gregori X
Sant Higini · Sant Salvi · Santa Hortènsia
Sant Arcadi · Sant Nazari · Sant Bernat de Corleone · Santa Tatiana
Sant Hilari de Poitiers · Sant Gumersind · Santa Verònica de Binasco
Sant Fèlix · Sant Malaquies
Sant Pau Ermità · Sant Maur · Sants Habacuc i Miquees · Santa Secundina
Sant Fulgenci · Sant Marcel I · Santa Priscil·la
Sant Antoni Abat · Sant Alfred · Santa Leonil·la · Santa Rosalina de Vilanova
Santa Prisca · Santa Liberata · Santa Beatriu
Sant Canut · Sants Màrius i Marta · Santa Pia
Sant Sebastià · Sant Fabià
Sants Fructuós, Auguri i Eulogi · Santa Agnès
Sant Vicenç · Sant Anastasi · Sant Víctor
Sant Ildefons · Sant Francesc Gil de Frederic · Santa Emerenciana
Sant Francesc de Sales · Sant Felicià de Foligno
Conversió de sant Pau · Santa Elvira
Sant Timoteu i sant Titus · Santa Paula
Sant Enric d'Ossó · Santa Àngela de Mèrici · Sant Mer (Emeri)
Sant Tomàs d'Aquino · Sant Valeri · Sant Julià · Sant Tirs
Sant Pere Nolasc · Sant Sulpici Sever · Sant Constanci
Santa Martina · Santa Batilda · Santa Jacinta de Mariscotti
Sant Joan Bosco · Sant Tarsici`,
    2: `Santa Brígida d'Irlanda · Sant Cecili de Granada
Presentació del Senyor (la Candelera) · Sant Corneli
Sant Blai · Sant Anscari o Òscar · Santa Celerina
Sant Andreu Corsini · Santa Joana de Valois
Santa Àgata · Santa Calamanda · Santa Alícia (Adelaida)
Santa Dorotea · Sants Pau Miki i companys
Sant Ricard · Santa Juliana
Sant Jeroni Emilià · Santa Elisenda
Santa Apol·lònia · Sant Nicèfor · Sant Sabí
Santa Escolàstica · Sants Ireneu i Jacint
Mare de Déu de Lourdes · Sant Llàtzer · Sant Desideri
Santa Eulàlia de Barcelona · Sant Damià · Beata Humbelina
Sant Benigne · Santes Fusca i Maura
Sant Valentí · Sant Ciril i sant Metodi
Sants Faustí i Jovita · Santa Geòrgia
Santa Juliana · Sant Onèsim · Sant Faustí
Set sants fundadors dels servites · Sant Ròmul
Sant Simeó · Sant Eladi · Sants Silvà i Secundí
Sant Gabí · Beat Àlvar de Còrdova · Sant Mansuet · Sant Conrad
Sants Nemesi i Potami · Santa Amada
Sant Pere Damià · Sant Vèrul
Santa Elionor
Sant Policarp · Santa Marta d'Astorga
Sant Modest · Sant Sergi de Capadòcia · Sant Edilbert · Santa Primitiva
Sant Cesari Nazianzè · Sant Valeri
Sant Alexandre d'Alexandria · Sant Nèstor · Sant Fèlix · Sant Porfiri
Sant Gabriel de la Dolorosa · Sant Baldomer · Santa Honorina
Sant Rufí · Sant Romà · Sant Teòfil
Sant August Chapdelaine`,
    3: `Sant Rossend · Santa Antonina · Santa Eudòcia
Sant Luci · Sant Absaló · Santa Genara
Sant Medir · Sants Emeteri i Celoni
Sant Casimir · Sant Luci I · Sant Arcadi
Sant Joan Josep de la Creu · Mare de Déu d'Àfrica · Sants Adrià i Focas · Sant Teòfil
Sant Oleguer · Santa Coleta · Sant Víctor
Santes Perpètua i Felicitat · Santa Teresa Margarida Redi
Sant Joan de Déu · Sant Julià
Sant Pacià · Santa Francesca Romana · Sant Càndid
Sant Simplici · Sant Melitó · Sant Macari · Sant Caius
Sant Eulogi de Còrdova · Sant Sofroni · Santa Àurea (Òria)
Sant Innocenci I · Sant Bernat · Sant Teòfanes
Sants Roderic i Salomó · Sants Macedoni i Patrícia
Santa Matilde · Santa Florentina · Sant Afrodisi · Sant Arnal
Santa Lluïsa de Marillac · Santa Madrona · Sant Ramon de Fitero
Sant Heribert de Colònia · Sant Agapit · Sant Hilari
Sant Patrici · Sant Josep d'Arimatea · Santa Gertrudis de Brabant
Sant Salvador d'Horta · Sant Ciril de Jerusalem · Sant Anselm
Sant Josep · Santa Quintil·la
Sant Ambròs de Siena · Santes Eufèmia i Alexandra
Sant Filemó · Santa Fabiola
Sants Deogràcies i Benvingut · Sant Octavià · Santa Lea
Sant Josep Oriol · Sant Toribi de Mogrovejo · Santa Àquila
Santa Caterina de Suècia · Sants Agapit i Llatí · Sant Simeó
Anunciació del Senyor · Sant Humbert · Santa Berta
Sant Brauli · Santa Màxima · Santa Lara
Sant Rupert · Sant Joan Ermità · Santa Lídia
Sant Guntram · Sants Càstor i Doroteu
Sant Eustasi · Sant Armogast · Sant Ciril
Sant Joan Clímac · Sant Quirí · Sant Règul
Beat Amadeu de Savoia · Sant Amós · Santa Balbina`,
    4: `Sant Hug de Grenoble · Sant Venanci · Santa Teodora
Sant Francesc de Paula · Santa Maria Egipcíaca
Santa Fara · Sant Sixt I · Santa Àgape · Beata Guiomar
Sant Plató · Sant Benet el Negre · Beata Liduvina
Sant Vicent Ferrer · Santa Emília · Santa Irene
Sant Guillem · Sants Marcel·lí i Platònides
Sant Joan Baptista de La Salle · Sant Epifani · Sant Sadurní
Sants Amanci i Dionís · Santes Màxima i Macària
Santa Casilda de Toledo · Santa Maria Cleofàs · Sants Acaci i Marcel
Sant Ezequiel · Sants Terenci i Pompeu · Sant Dimes
Sant Estanislau · Sant Isaac · Sant Antipas
Sant Juli I · Sant Damià · Sant Zenó · Santa Visia
Sant Hermenegild · Sant Martí I · Sant Carpus · Sant Ursus
Sants Tiburci, Valerià i Màxim · Sant Lambert
Santes Basilissa i Anastàsia · Sant Crescent
Santa Engràcia i els divuit màrtirs de Saragossa · Santa Bernardeta Soubirous · Sant Toribi de Liébana
Sants Pau i Isidor · Sant Anicet · Sant Robert
Sant Perfecte · Sants Eleuteri i Antia
Sant Lleó IX · Sants Expedit, Vicenç i Sòcrates
Santa Agnès de Montepulciano · Sants Sulpici i Servilià
Sant Anselm · Sant Silví · Sant Simeó
Sant Soter · Sant Caius · Sant Leònides · Sant Apel·les
Sant Jordi · Sant Adalbert
Sant Pere Ermengol · Sant Fidel de Sigmaringen · Santa Maria Eufràsia Pelletier
Sant Marc · Sant Anian · Santa Calixta
Sant Isidor · Mare de Déu del Bon Consell · Sant Anaclet (Clet)
Mare de Déu de Montserrat · Sants Tertulià i Teòfil · Santa Zita
Sant Pere Chanel · Sant Lluís Maria Grignion de Montfort · Santa Valèria · Santa Teodora · Beat Luquesi
Santa Caterina de Siena · Sant Pere Màrtir · Sant Robert
Sant Pius V · Sant Josep Benet Cottolengo · Sant Amador · Sant Pomponi · Santa Sofia`,
    5: `Sant Josep Obrer · Sant Aniol · Sant Jeremies · Sant Segimon · Santa Grata
Sant Atanasi · Mare de Déu d'Araceli · Sants Fèlix i Vindemial · Santa Zoè · Santa Mafalda
Sant Felip i sant Jaume el Menor · Invenció de la Santa Creu · Sant Alexandre I · Santa Antonina · Santa Maura
Sant Silvà · Sant Veneri · Sants Paulí i Florià
Sant Teodor · Santes Irene i Crescenciana
Sant Joan davant la Porta Llatina · Sant Evodi · Sant Domènec Savio · Santa Beneta · Santa Judit
Santa Gisela · Sants Quadrat, Sixt i Eovald (Hou)
Sant Bonifaci IV · Sant Eladi · Maria Mitjancera · Mare de Déu de Pompeia · Mare de Déu del Toro
Sant Geronci · Sant Hermas · Beat Nicolau Albergati
Sant Joan d'Àvila · Sant Job · Sant Antoní · Santa Beatriu
Sant Anastasi · Sant Ponç · Sant Eudald
Sant Pancràs · Sants Nereu i Aquileu · Sant Domènec de la Calzada
Mare de Déu de Fàtima · Sant Pere Regalat
Sant Maties o Macià · Sant Bonifaci · Santa Gemma Galgani
Sant Isidre · Santa Joana de Lestonnac · Sants Torquat i Indaleci
Sants Honorat i Ubald · Sant Joan Nepomucè · Sant Simó Stock
Sant Pasqual Bailon · Sant Aquilí · Santa Restituta
Sant Pròsper · Sant Joan I · Sant Fèlix de Cantalici
Sant Pere Celestí · Sant Iu (Ivó) · Sant Francesc Coll
Sant Bernardí de Siena · Sant Baldiri (Boi) · Santa Basila
Sant Secundí · Sant Valent · Santa Virgínia
Santa Rita de Càssia · Santa Quitèria · Santa Joaquima de Vedruna · Santa Júlia · Sants Marcià i Ató
Sant Desideri · Sant Joan Baptista de Rossi · Sant Mercurial
Maria Auxiliadora · Mare de Déu de la Providència · Sant Vicenç de Lerins
Sant Gregori VII · Sant Beda el Venerable · Santa Magdalena Sofia Barat · Santa Maria Magdalena de Pazzi
Sant Felip Neri · Santa Maria Anna de Jesús Paredes
Sant Agustí de Canterbury · Sants Juli i Ranulf · Sant Eutropi
Sant Germà · Sants Emili, Fèlix, Príam, Llucià i Eladi
Sant Just · Sant Màxim · Beat Pere Sans
Sant Ferran · Santa Joana d'Arc · Sants Basili i Emèlia · Beat Pere Tarrés
Visitació de la Mare de Déu · Santa Petronel·la · Sant Pascasi`,
    6: `Sant Justí · Sant Ignasi (Íñigo) · Santa Laura
Sants Marcel·lí i Pere · Sant Erasme o Elm · Sant Eugeni I · Sants Germà, Paulí, Just i Sici
Sant Carles Lwanga i companys · Santa Clotilde · Santa Oliva
Sant Francesc Caracciolo · Santes Rut i Noemí
Sant Bonifaci · Sant Sanç · Santa Zenaida
Sant Norbert · Sant Artemi · Santes Càndida i Paulina
Sant Robert · Sants Pere i Licarió
Sants Guillem i Maximí · Santa Cal·líope
Sant Efrem · Sants Primus i Felicià · Santa Pelàgia
Sant Maurici · Sant Asteri · Sants Críspul i Restitut
Sant Bernabé · Santa Maria Rosa Molas · Sant Lleó III · Sant Parisi · Santa Alícia (Adelaida)
Sant Joan de Sahagún · Sant Onofre · Sant Nabor
Sant Antoni de Pàdua · Santa Aquilina
Sant Eliseu · Sants Fèlix i Rufí · Santa Digna
Santa Maria Micaela del Santíssim Sagrament · Sant Bernat de Menthon
Sant Quirze i santa Julita · Sant Ferriol
Sants Manuel, Sabel i Ismael · Sant Raineri
Sants Marc i Marcel·lià · Santa Marina · Santa Isabel
Sant Romuald · Sants Gervasi i Protasi · Santa Juliana de Falconieri · Santa Aurora
Sant Silveri · Santa Florentina · Santa Elia
Sant Lluís Gonzaga · Sant Ramon de Roda · Sant Rodolf · Santa Demètria
Sant Joan Fisher · Sant Paulí de Nola · Sant Tomàs More
Sant Zenó · Santa Agripina · Sant Zenas · Sant Jacob · Santa Alícia
Sant Joan Baptista · Sant Orenci i germans · Sants Simplici i Teodulf
Sant Pròsper d'Aquitània · Sant Guillem · Santa Eva
Sant Pelai o Pelagi · Sant Josepmaria Escrivà de Balaguer · Sants Joan i Pau · Santa Perseveranda
Mare de Déu del Perpetu Socors · Sant Ciril d'Alexandria · Sant Ladislau · Sant Rodolf
Sant Ireneu de Lió · Sant Pau I · Sant Argimir · Santa Marcel·la
Sant Pere i sant Pau · Santa Beneta · Santa Beneïda · Santa Maria, mare de Joan Marc
Santa Emiliana · Primers màrtirs de l'Església de Roma · Sant Marçal · Santa Lucina`,
    7: `Sant Aaró · Preciosíssima Sang de Crist · Santa Elionor
Sants Procés i Martinià · Santa Monegunda
Sant Tomàs · Sant Lleó II · Sant Anatoli · Sant Eulogi i companys
Santa Isabel de Portugal · Santa Berta · Sant Laureà
Sant Miquel dels Sants · Sant Antoni Maria Zaccaria · Santa Filomena
Santa Maria Goretti · Santa Dominica · Sant Isaïes
Sant Ot · Sant Fermí
Sants Adrià III i Eugeni III · Sants Àquila i Priscil·la
Mare de Déu Reina de la Pau · Sant Ciril · Santa Anatòlia
Sant Cristòfor o Cristòfol · Santes Rufina i Secunda · Santa Amèlia
Sant Benet · Santa Olga · Sant Pius I
Sant Joan Gualbert · Santa Marciana · Santa Epifana
Sant Enric · Sant Anaclet · Sants Joel i Esdras · Santa Sara
Sant Camil de Lel·lis · Sant Francesc Solano · Santa Adela
Sant Bonaventura · Sant Pompili Maria Pirrotti
Mare de Déu del Carme · Santa Maria Magdalena Postel
Sant Aleix · Sant Lleó IV · Santa Marcel·lina · Santa Generosa
Santa Marina · Sant Frederic · Santa Simforosa i els seus set fills
Sant Arseni · Santes Justa i Rufina · Santa Macrina · Sant Símmac · Sant Pere de Cadireta
Santa Margarida · Sant Elies · Santa Liberata · Santa Càssia
Sant Llorenç de Bríndisi · Sant Daniel · Santa Pràxedes
Santa Maria Magdalena · Sants Teòfil i Plató
Santa Brígida · Sant Apol·linar · Santa Primitiva
Santa Cristina · Santa Niceta · Sants Boris i Víctor
Sant Jaume · Sant Teodomir · Santa Valentina
Sant Joaquim i santa Anna · Santa Exupèria
Sant Cugat · Sant Pantaleó · Sant Bertold · Sant Celestí I · Santes Juliana i Semproniana
Santa Caterina Tomàs · Sants Nazari i Cels
Santa Marta · Santa Serafina · Sant Olaf · Sant Pròsper · Sant Adam
Sants Abdó i Senén · Sant Pere Crisòleg
Sant Ignasi de Loiola · Sant Fabi · Sant Germà`,
    8: `Sant Feliu · Sant Alfons Maria de Liguori · Sant Pere ad vincula · Santes Fe, Esperança i Caritat
Mare de Déu dels Àngels · Sant Eusebi de Vercelli · Sant Esteve I
Santa Lídia · Sants Gamaliel i Nicodem · Sant Gustau · Santa Cira
Sant Joan Maria Vianney · Sant Aristarc · Santa Perpètua
Mare de Déu de les Neus · Sant Osvald · Santa Afra
Sants Just i Pastor · Transfiguració del Senyor (el Salvador) · Sant Hormisdas
Sant Gaietà · Sant Sixt II · Sant Albert de Sicília
Sant Domènec de Guzmán · Sants Ciríac i Llarg
Sant Romà · Sant Domicià · Sants Firmus i Rústic
Sant Llorenç · Sant Deodat · Santa Astèria
Santa Clara · Santa Susanna · Sant Tiburci
Sant Herculà · Sant Anicet · Santes Felicíssima i Hilària
Sant Poncià · Sant Hipòlit · Sant Cassià
Sant Maximilià Kolbe · Sant Eusebi · Sant Calixt · Santa Atanàsia
Assumpció de la Mare de Déu · Sant Tarsici
Sant Roc · Sant Esteve d'Hongria · Santa Serena
Sant Jacint · Sants Estrató i Mamet · Sant Isaac
Santa Helena · Sants Agapit, Hermes i Serapió
Sant Magí · Sant Joan Eudes · Sant Lluís de Tolosa · Sant Marià
Sant Bernat de Claravall · Sant Samuel
Sant Pius X · Sant Privat · Santa Ciríaca
Mare de Déu Reina · Sant Timoteu · Sant Hipòlit
Santa Rosa de Lima · Sant Felip Benici · Sant Zaqueu
Sant Bartomeu · Sant Patrici · Santa Àurea
Sant Josep de Calassanç · Sant Lluís de França · Sant Genís
Santa Teresa de Jesús Jornet · Sant Ceferí
Santa Mònica · Sant Cesari
Sant Agustí · Sants Hermetes i Pelai · Sant Moisès
Martiri de sant Joan Baptista · Santa Sabina · Santa Verònica
Sant Fèlix · Santa Joana Jugan · Sant Fiacre
Sant Ramon Nonat · Sants Vicenç, Sabina i Cristeta · Sant Arístides · Santes Rufina i Ammia`,
    9: `Sant Gil o Egidi · Sant Lleïr · Sant Llop · Sant Artur · Santa Anna, profetessa
Santa Ingrid · Sant Antoní · Santa Raquel
Sant Gregori el Gran · Sant Sàndal · Santa Basilissa
Sant Moisès · Mare de Déu del Consol · Sant Bonifaci I · Santa Rosalia · Santa Rosa de Viterbo
Sant Llorenç Justinià · Sant Victorí · Santa Obdúlia
Sant Zacaries · Sant Petroni · Sant Onesífor · Sant Eleuteri
Santa Judit · Santa Regina · Sants Evorci i Augustal
Naixement de la Mare de Déu · Mares de Déu Trobades · Mare de Déu de Núria · Sants Adrià i Nèstor · Sant Sergi I
Sant Pere Claver · Mare de Déu del Claustre
Sant Jacint Orfanell i companys · Beats Domènec Castellet i Lluís Eixarc · Sant Nicolau de Tolentino
Beat Bonaventura Gran · Sants Protus i Jacint · Sant Vicenç · Santa Teodora
Santíssim Nom de Maria · Mare de Déu de Lluc · Sant Guiu
Sant Joan Crisòstom · Sant Amat · Sants Ligori i Felip
Exaltació de la Santa Creu · Sant Crescenci · Santa Ròsula
Mare de Déu dels Dolors · Sant Nicomedes · Sant Albí
Sants Corneli i Cebrià · Santa Edita · Beata Imelda
Sant Robert Bel·larmino · Impressió de les llagues de sant Francesc · Santa Ariadna · Santa Coloma
Sant Josep de Cupertino · Sant Ferriol · Santes Sofia i Irene
Santa Maria de Cervelló o del Socors · Sants Gener i Nil
Sants Eustaqui i Teopista · Santa Felipa · Santa Càndida
Sant Mateu · Sant Jonàs · Santa Ifigènia
Sants Maurici, Càndid i companys · Sant Fèlix IV · Santa Digna
Santa Tecla · Sant Lli · Santa Sira
Mare de Déu de la Mercè · Beat Josep M. Vidal Segú · Sant Gerard (Grau) · Sant Pacífic · Sants Andoqui i Tirs
Beat Dalmau Moner · Mare de Déu de Misericòrdia · Sant Cleofàs · Santes Aurèlia i Neomísia
Sants Cosme i Damià · Sant Nil · Santa Justina
Sant Vicenç de Paül · Sants Adolf i Joan · Sant Caius
Sant Venceslau · Sants Exuperi i Salomó · Sant Heliodor
Sants Miquel, Gabriel i Rafael · Santa Gudèlia
Sant Jeroni · Sants Gregori i Honori · Santa Sofia`,
    10: `Santa Teresa de l'Infant Jesús · Sant Remigi · Santa Júlia
Àngels de la Guarda · Mare de Déu de l'Acadèmia · Beat Berenguer de Peralta
Sant Francesc de Borja · Santa Maria Josepa Rosselló
Sant Francesc d'Assís · Sants Marc i Marcià · Santa Àurea
Sant Plàcid · Santa Caritina · Santa Gala
Sant Bru · Sants Emili, Cast, Marcel i Sadurní
Mare de Déu del Roser · Sants Sergi i Bacus · Sant Marc
Sant Simeó · Santa Taïs · Sant Nèstor · Santa Reparada
Sant Dionís i companys · Sant Joan Leonardi · Sant Lluís Bertran · Abraham · Santa Publia
Sant Tomàs de Villanueva · Sant Eulampi · Sant Paulí
Santa Soledat Torres Acosta · Santa Placídia · Sant Joan XXIII
Mare de Déu del Pilar · Sant Serafí · Santa Domnina
Sant Eduard · Sants Gener, Marçal i Florenci · Santa Celedònia
Sant Calixt I · Sant Evarist · Sant Just · Santa Fortunata
Santa Teresa de Jesús · Sant Bru · Sant Antíoc
Santa Margarida Maria Alacoque · Santa Hedvig · Sant Galderic · Sant Gal · Sant Florentí
Sant Ignasi d'Antioquia · Sant Víctor · Beat Rodolf
Sant Lluc · Sant Just · Santa Trifònia
Sant Pere d'Alcàntara · Sant Pau de la Creu · Sants Joan de Brébeuf, Isaac Jogues i companys · Santa Laura
Santa Irene · Sant Artemi · Sant Andreu de Creta
Santa Úrsula · Sant Hilarió · Santa Cèlia · Santa Grisel·la · Santa Cilínia
Santa Salomé · Santes Nunilona i Alòdia · Sant Heracli
Sant Joan de Capestrano · Sant Severí · Sants Servand i Germà
Sant Antoni Maria Claret · Sant Martirià · Sant Aretas i companys
Sant Bernat Calbó · Sants Crisant i Daria · Sants Crispí i Crispinià
Sants Llucià i Marcià · Sant Evarist · Sant Rústic
Sant Gaudiós · Sant Florenci
Sant Simó i sant Judes · Santa Ciril·la
Sant Narcís · Sant Maximilià · Santa Eusèbia
Sant Marcel i els seus fills Claudi, Luperc i Victori · Santa Eutròpia
Sant Quintí · Sant Alfons Rodríguez · Sant Wolfgang · Santa Lucil·la`,
    11: `Tots Sants · Sants Vigor i Licini
Commemoració dels Fidels Difunts · Sant Victorí
Sant Ermengol · Sant Pere Almató · Sant Martí de Porres · Sant Hubert · Santa Sílvia
Sant Carles Borromeu · Sant Fèlix de Valois · Sants Vidal i Agrícola · Santa Modesta
Sant Zacaries i santa Elisabet · Sant Fibici · Santa Bertila
Sant Sever · Sant Lleonard
Santa Carina · Sants Herculà i Ernest · Sant Amarant · Sant Florenci
Sants Sever, Severià, Carpòfor i Victorí · Sant Godefrid
Dedicació de Sant Joan del Laterà · Sant Teodor · Sant Crist de Balaguer · Sant Orestes
Sant Lleó el Gran · Sant Andreu Avel·lí · Sant Tiberi
Sant Martí de Tours · Sant Menna · Sant Veranus
Sant Josafat · Sant Emilià (Millán de la Cogolla) · Sant Nil
Sant Leandre · Sant Dídac d'Alcalà · Sant Estanislau de Kostka
Sant Serapi d'Alger · Sant Josep Pignatelli · Santa Veneranda
Sant Albert el Gran · Sant Leopold d'Àustria · Sant Eugeni
Santa Margarida d'Escòcia · Santa Gertrudis · Sant Edmond
Santa Isabel d'Hongria · Sants Iscle i Victòria · Sant Gregori Taumaturg · Sants Alfeu i Zaqueu
Sant Romà d'Antioquia · Dedicació de les basíliques de Sant Pere i Sant Pau · Sant Aureli · Sant Ot (Odó)
Sant Abdies · Sant Faust (Fost) · Sant Crispí
Sants Octavi, Adventor i Solutor · Sant Benigne
Presentació de la Mare de Déu · Sant Honori · Sant Gelasi I
Santa Cecília · Sants Filemó i Àpfia
Sant Climent I · Sant Columbà · Santa Lucrècia
Santes Flora i Maria · Sants Crisògon i Crescencià
Santa Caterina d'Alexandria · Sant Erasme · Sant Gonçal
Sant Silvestre Guzzolini · Sant Joan Berchmans · Sant Conrad
Beat Ramon Llull · Mare de Déu de la Medalla Miraculosa
Sant Ruf · Sant Mansuet · Sant Jaume de la Marca
Sant Sadurní · Sant Demetri · Santa Il·luminada
Sant Andreu · Sant Troià · Santes Justina i Maura`,
    12: `Sant Eloi · Sant Nahum · Santa Natàlia · Santa Càndida
Santa Bibiana · Sant Cromaci d'Aquileia · Santa Elisa · Sant Silvà
Sant Francesc Xavier · Sant Sofonies · Sant Cassià
Santa Bàrbara · Sant Joan Damascè · Santa Ada
Sant Sabes · Santa Crispina de Tebaste · Sant Dalmau
Sant Nicolau · Sant Majòric · Santa Asel·la · Santa Carme Sallés
Sant Ambròs · Sant Agató · Sant Eutiquià
Immaculada Concepció · Reina Ester · Sant Eucari · Sant Romaric · Sant Macari
Santa Leocàdia · Sant Restitut · Santa Valèria
Santa Eulàlia de Mèrida · Mare de Déu de Loreto · Sant Trobat
Sant Damas I · Santa Ida · Sant Daniel Estilita · Sant Sabí
Mare de Déu de Guadalupe de Mèxic · Santa Joana Francesca de Chantal
Santa Llúcia · Santa Otília · Sant Autbert · Sant Antíoc
Sant Joan de la Creu · Sant Nicasi · Sant Abundi
Sant Valerià · Santa Cristiana · Sant Maximí
Sant Josep Manyanet · Santa Adelaida o Alícia · Sants Ananies, Azaries i Misael · Santa Albina
Sant Llàtzer · Sant Joan de Mata · Sant Franc de Sena · Santa Vivina · Beata Iolanda
Mare de Déu de l'Esperança · Sant Gacià
Sant Nemesi · Santa Eva · Sant Anastasi I · Santa Tea · Beat Urbà V
Sant Domènec de Silos · Sant Benjamí · Sant Macari
Sant Pere Canisi · Sant Severí · Sant Gliceri
Santa Francesca Xavier Cabrini · Sants Zenó i Demetri
Sant Joan de Kety · Santa Victòria · Sant Teòdul
Sant Delfí · Sants Teòtim i Drus · Santes Irmina i Tarsila
Nadal · Santa Anastàsia
Sant Esteve · Sants Dionís i Zòsim · Sant Marí
Sant Joan Evangelista · Sant Teodor de Constantinoble · Sant Teòfanes
Sants Innocents · Sant Abel · Santa Dòmina
Sant Tomàs Becket · Rei David · Sant Víctor
Sant Mansuet · Sant Raineri · Santa Anísia
Sant Silvestre I · Santa Coloma · Santa Melània la Jove`
  };
  const SANTS = {};
  Object.keys(TAULA).forEach(m => { SANTS[m] = TAULA[m].split("\n").map(l => l.split(" · ")); });
  // iso: AAAA-MM-DD → llista de sants (el primer, el principal)
  const sants = iso => { const p = iso.split("-").map(Number); return (SANTS[p[1]] || [])[p[2] - 1] || []; };

  // ---------------- Lluna ----------------
  const FASES = [
    { i: "🌑", n: "Lluna nova" }, { i: "🌓", n: "Quart creixent" },
    { i: "🌕", n: "Lluna plena" }, { i: "🌗", n: "Quart minvant" }
  ];
  const sin = g => Math.sin(g * Math.PI / 180), cos = g => Math.cos(g * Math.PI / 180);
  // Instant (ms UTC) de la fase f (0 nova, 1 creixent, 2 plena, 3 minvant) de la llunació n (0 = 06.01.2000)
  function instant(n, f) {
    const k = n + f / 4, T = k / 1236.85, T2 = T * T, T3 = T2 * T, T4 = T3 * T;
    let j = 2451550.09766 + 29.530588861 * k + 0.00015437 * T2 - 0.00000015 * T3 + 0.00000000073 * T4;
    const E = 1 - 0.002516 * T - 0.0000074 * T2;
    const M = 2.5534 + 29.1053567 * k - 0.0000014 * T2 - 0.00000011 * T3;
    const L = 201.5643 + 385.81693528 * k + 0.0107582 * T2 + 0.00001238 * T3 - 0.000000058 * T4;
    const F = 160.7108 + 390.67050284 * k - 0.0016118 * T2 - 0.00000227 * T3 + 0.000000011 * T4;
    const O = 124.7746 - 1.56375588 * k + 0.0020672 * T2 + 0.00000215 * T3;
    if (f % 2 === 0) {
      const c = f === 0 ? [-0.4072, 0.17241, 0.01608, 0.01039, 0.00739, -0.00514, 0.00208] : [-0.40614, 0.17302, 0.01614, 0.01043, 0.00734, -0.00515, 0.00209];
      j += c[0] * sin(L) + c[1] * E * sin(M) + c[2] * sin(2 * L) + c[3] * sin(2 * F) + c[4] * E * sin(L - M) + c[5] * E * sin(L + M) + c[6] * E * E * sin(2 * M)
        - 0.00111 * sin(L - 2 * F) - 0.00057 * sin(L + 2 * F) + 0.00056 * E * sin(2 * L + M) - 0.00042 * sin(3 * L) + 0.00042 * E * sin(M + 2 * F)
        + 0.00038 * E * sin(M - 2 * F) - 0.00024 * E * sin(2 * L - M) - 0.00017 * sin(O);
    } else {
      j += -0.62801 * sin(L) + 0.17172 * E * sin(M) - 0.01183 * E * sin(L + M) + 0.00862 * sin(2 * L) + 0.00804 * sin(2 * F) + 0.00454 * E * sin(L - M)
        + 0.00204 * E * E * sin(2 * M) - 0.0018 * sin(L - 2 * F) - 0.0007 * sin(L + 2 * F) - 0.0004 * sin(3 * L) - 0.00034 * E * sin(2 * L - M)
        + 0.00032 * E * sin(M + 2 * F) + 0.00032 * E * sin(M - 2 * F) - 0.00028 * E * E * sin(L + 2 * M) + 0.00027 * E * sin(2 * L + M) - 0.00017 * sin(O);
      const W = 0.00306 - 0.00038 * E * cos(M) + 0.00026 * cos(L) - 0.00002 * cos(L - M) + 0.00002 * cos(L + M) + 0.00002 * cos(2 * F);
      j += f === 1 ? W : -W;
    }
    [[299.77, 0.107408, 325], [251.88, 0.016321, 165], [251.83, 26.651886, 164], [349.42, 36.412478, 126], [84.66, 18.206239, 110], [141.74, 53.303771, 62], [207.14, 2.453732, 60],
     [154.84, 7.30686, 56], [34.52, 27.261239, 47], [207.19, 0.121824, 42], [291.34, 1.844379, 40], [161.72, 24.198154, 37], [239.56, 25.513099, 35], [331.55, 3.592518, 23]]
      .forEach(([a, b, c]) => { j += c * 1e-6 * sin(a + b * k); });
    return (j - 2440587.5) * 86400000 - 69000;   // temps dinàmic → UTC
  }
  const local = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const aLocal = t => { const p = {}; local.formatToParts(new Date(t)).forEach(x => { p[x.type] = x.value; }); return { iso: p.year + "-" + p.month + "-" + p.day, hora: p.hour + ":" + p.minute }; };
  const memoria = {};
  // Totes les fases d'un any (amb marge): [{ iso, hora, t, f, i, n }] per ordre
  function fasesAny(y) {
    if (memoria[y]) return memoria[y];
    const l = [], n0 = Math.floor((y - 2000) * 12.3685) - 2;
    for (let n = n0; n < n0 + 17; n++) for (let f = 0; f < 4; f++) {
      const t = instant(n, f);
      l.push(Object.assign({ t, f, i: FASES[f].i, n: FASES[f].n }, aLocal(t + 30000)));
    }
    return (memoria[y] = l);
  }
  // La fase principal que cau aquell dia, o null
  const fase = iso => fasesAny(Number(iso.slice(0, 4))).find(x => x.iso === iso) || null;
  // Com està la lluna qualsevol dia: la fase del dia o l'estat entremig, i la pròxima fase
  function lluna(iso) {
    const l = fasesAny(Number(iso.slice(0, 4))), avui = fase(iso), seg = l.find(x => x.iso > iso);
    if (avui) return { i: avui.i, n: avui.n, hora: avui.hora, seg };
    const ant = l.filter(x => x.iso < iso).pop();
    return { i: ["🌒", "🌔", "🌖", "🌘"][ant.f], n: ant.f < 2 ? "Lluna creixent" : "Lluna minvant", hora: "", seg };
  }
  window.SantsLluna = { sants, fase, lluna, fasesAny };
})();
