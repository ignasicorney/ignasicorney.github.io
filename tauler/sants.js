// =============================================================================
// SANTORAL I FASES DE LA LLUNA — Bitàcola · 23.12.2026
// El fa servir el calendari i agenda (també el que es veu a Notícies del guió de La TdG).
//
// Sants: santoral de l'Arquebisbat de Tarragona (santoral.arquebisbattarragona.cat), només les
// festes de data fixa, completat amb festes molt populars que no hi sortien. Per canviar un dia,
// n'hi ha prou d'editar la línia: els sants van separats per « · » i el primer és el principal.
// Lluna: es calcula aquí mateix (Meeus, Astronomical Algorithms, cap. 49); no depèn de cap web.
// =============================================================================
(function () {
  const TAULA = {
    1: `Santa Maria, Mare de Déu · Sant Fulgenci
Sant Basili el Gran i sant Gregori Nazianzè · Sant Macari d'Alexandria
Santíssim Nom de Jesús · Santa Genoveva
Santa Elisabet Seton · Sant Rigobert de Reims
Sant Simeó Estilita · Sant Eduard
Epifania del Senyor (Reis) · Sant Andreu Corsini
Sant Ramon de Penyafort
Santa Gúdula
Sant Julià i santa Basilissa · Sant Eulogi de Còrdova
Sant Gregori de Nissa · Sant Pere Ursèol
Sant Higini · Sant Teodosi el Cenobiarca
Sant Benet Biscop
Sant Hilari de Poitiers
Sant Joan de Ribera · Sant Fèlix · Santa Macrina
Sant Pau Ermità · Sants Maur i Plàcid
Sant Honorat d'Arle · Sant Miquees
Sant Antoni Abat
Santa Prisca · Sant Jaume Hilari Barbal · Santa Margarida d'Hongria
Sant Canut · Sants Màrius, Marta, Audifàs i Abacuc
Sant Sebastià · Sant Fabià
Sants Fructuós, Auguri i Eulogi · Santa Agnès
Sant Vicenç
Sant Ildefons · Sant Francesc Gil de Frederic
Sant Francesc de Sales · Sant Felicià de Foligno
Conversió de sant Pau · Santa Elvira
Sant Timoteu i sant Titus · Sants abats fundadors del Cister
Sant Enric d'Ossó · Santa Àngela de Mèrici
Sant Tomàs d'Aquino · Sant Valeri · Sant Amadeu de Lausana
Sant Pere Nolasc · Beat Manuel Domingo i Sol
Santa Martina · Sant Adelelm (Lesmes) · Santa Batilda · Santa Jacinta de Mariscotti
Sant Joan Bosco · Santa Marcel·la de Roma`,
    2: `Santa Brígida d'Irlanda · Sant Cecili de Granada
Presentació del Senyor (la Candelera)
Sant Blai · Sant Anscari o Òscar · Santa Claudina Thévenet
Sant Gilbert · Sant Rembert
Santa Àgata · Santa Calamanda · Sant Isidre d'Alexandria
Sants monjos del desert de Gaza · Santa Dorotea
Sant Ricard · Sant Tobies · Sant Moisès Egipci · Santa Juliana · Santa Coleta
Sant Jeroni Emilià · Sant Joan de Mata · Santa Josefina Bakhita
Santa Apol·lònia · Sant Ciril d'Alexandria · Sant Nicèfor
Santa Escolàstica · Santa Sotera de Roma
Mare de Déu de Lourdes · Sant Benet d'Aniana
Santa Eulàlia de Barcelona · Sant Damià · Sant Meleci d'Antioquia
Sant Càstor d'Aquitània · Beat Jordà de Saxònia
Sant Valentí · Sant Ciril i sant Metodi · Sant Maró
Sants Faustí i Jovita · Sant Claudi la Colombière · Sant Crató de Roma
Santa Juliana · Sants Elies, Jeremies i companys · Sant Onèsim
Set sants fundadors dels servites
Sant Simeó
Sant Gabí · Sant Quodvultdeus
Santa Jacinta Marto · Sant Eleuteri de Tournai · Beat Maurici Proeta
Sant Pere Damià · Sant Fèlix de Metz · Sant Maximià de Ravenna
Càtedra de sant Pere
Sant Policarp
Sant Modest · Sant Sergi de Capadòcia · Sants Montà, Luci i companys
Sant Cesari Nazianzè · Sant Valeri
Santa Paula Montal · Sant Alexandre d'Alexandria
Sant Gabriel de la Dolorosa · Sants Julià i Eune d'Alexandria · Sant Leandre de Sevilla
Sant Hilari · Sant Osvald de Worcester · Sants Macari, Rufí i Just
Sant August Chapdelaine`,
    3: `Sant Albí d'Angers · Sant Rossend · Santa Antonina
Santa Àngela de la Creu
Sant Medir · Santa Cunegunda · Sants Marí i Asteri
Sant Casimir
Sant Geràsim · Sant Joan Josep de la Creu
Sant Oleguer
Santes Perpètua i Felicitat
Sant Joan de Déu
Sant Pacià · Santa Francesca Romana
Sant Simplici
Sant Eulogi de Còrdova · Sant Sofroni
Sant Innocenci I · Sant Lluís Orione · Beata Fina de San Gimignano
Beata Francesca Tréhet
Santa Matilde
Santa Lluïsa de Marillac
Sant Heribert de Colònia · Sant Joan de Brébeuf
Sant Patrici
Sant Salvador d'Horta · Sant Ciril de Jerusalem
Sant Josep
Sant Martí de Braga
Sant Nicolau de Flüe
Sant Nicolau Owen
Sant Josep Oriol
Santa Caterina de Suècia
Anunciació del Senyor · Santa Margarida Clitherow
Sant Pere de Sebaste
Sant Rupert
Sant Josep Sebastià Pelczar
Sant Bertold
Sant Joan Clímac · Sant Pere Regalat
Sant Benjamí · Beata Natàlia Tulasiewicz`,
    4: `Sant Hug de Grenoble
Sant Francesc de Paula
Sant Ricard de Chichester
Sant Francesc Marto
Sant Vicent Ferrer
Sant Pere Màrtir (de Verona)
Sant Joan Baptista de La Salle
Santa Júlia Billiart
Santa Casilda de Toledo
Santa Magdalena de Canossa
Sant Estanislau
Sant Juli I · Santa Teresa dels Andes
Sant Hermenegild
Sant Telm · Beata Isabel Calduch Rovira
Sant Damià de Veuster · Beat Cèsar de Bus
Santa Engràcia i els divuit màrtirs de Saragossa · Santa Bernardeta Soubirous · Sant Benet Josep Labre
Sants Elies, Pau i Isidor · Sant Simeó i els màrtirs de Pèrsia
Sant Perfecte · Beata Maria de l'Encarnació
Sant Lleó IX
Santa Agnès de Montepulciano
Sant Anselm
Sant Soter
Sant Jordi
Sant Pere Ermengol
Sant Marc
Sant Isidor
Mare de Déu de Montserrat
Sant Prudenci · Sant Pere Chanel · Sant Lluís Maria Grignion de Montfort
Santa Caterina de Siena
Sant Pius V`,
    5: `Sant Josep Obrer
Sant Atanasi
Sant Felip i sant Jaume el Menor
Sant Gotard
Sant Hilari
Sant Petronax
Santa Flàvia Domitil·la · Santa Gisela · Sant Joan de Beverley
Sant Bonifaci IV · Sant Eladi
Santa Casilda
Sant Joan d'Àvila
Sant Anastasi · Sant Ponç · Sant Eudald
Sant Pancràs
Mare de Déu de Fàtima · Sant Pere Regalat
Sant Maties o Macià
Sant Isidre · Santa Joana de Lestonnac
Santa Margarida de Cortona
Sant Pasqual Bailon
Sant Pròsper
Sant Pere Celestí
Sant Bernardí de Siena
Sant Cristòfor Magallanes i companys
Santa Rita de Càssia · Santa Quitèria · Santa Joaquima de Vedruna
Sant Desideri
Maria Auxiliadora
Sant Gregori VII · Sant Beda el Venerable · Santa Magdalena Sofia Barat
Sant Felip Neri
Sant Agustí de Canterbury
Sant Germà
Sant Just · Sant Maximí · Beat Pere Sans
Sant Ferran · Santa Joana d'Arc
Visitació de la Mare de Déu · Santa Petronel·la`,
    6: `Sant Justí
Sants Marcel·lí i Pere
Sant Carles Lwanga i companys
Sant Francesc Caracciolo
Sant Bonifaci · Sant Lluís d'Anjou
Sant Norbert · Sant Marcel·lí Champagnat · Sant Artemi
Sant Isaac i companys · Beata Maria Teresa de Soubiran
Sant Medard · Sant Eutropi · Sant Nicolau de Gésturi
Sant Efrem
Sant Maurici · Sant Asteri
Sant Bernabé · Santa Maria Rosa Molas · Sant Lleó III
Santa Iolanda o Violant
Sant Antoni de Pàdua
Sant Eliseu
Santa Maria Micaela del Santíssim Sagrament
Sant Quirze i santa Julita
Sant Gregori Barbarigo
Sants Marc i Marcel·lià
Sant Romuald
Sant Silveri
Sant Lluís Gonzaga
Sant Joan Fisher
Sant Zenó · Santa Agripina · Sant Josep Cafasso
Sant Joan Baptista
Sant Pròsper d'Aquitània
Sant Pelai o Pelagi · Sant Josepmaria Escrivà de Balaguer
Mare de Déu del Perpetu Socors
Sant Ireneu de Lió
Sant Pere i sant Pau
Santa Emiliana`,
    7: `Sant Aaró
Sants Procés i Martinià
Sant Tomàs · Sant Lleó II
Santa Isabel de Portugal
Sant Miquel dels Sants
Santa Maria Goretti
Sant Ot
Sant Procopi
Sants Agustí Zhao Rong i companys · Sant Nicolau Pieck i companys
Sant Cristòfor o Cristòfol
Sant Benet · Santa Olga
Sant Joan Gualbert · Santa Marciana
Sant Enric
Sant Camil de Lel·lis
Sant Bonaventura
Mare de Déu del Carme
Santes Justa i Rufina
Santa Marina
Sant Arseni
Santa Margarida · Sant Elies · Santa Rosa de Wang-Hoei
Sant Llorenç de Bríndisi
Santa Maria Magdalena
Santa Brígida · Sant Bernat d'Alzira · Beat Recared Centelles · Beat Isidor Bover · Beat Josep Pasqual Carda
Santa Cristina
Sant Jaume
Sant Joaquim i santa Anna
Sant Cugat
Santa Caterina Tomàs
Santa Marta
Sants Abdó i Senén · Sant Pere Crisòleg · Beat Brauli M. Corres i companys
Sant Ignasi de Loiola`,
    8: `Sant Feliu · Sant Alfons Maria de Liguori
Mare de Déu dels Àngels · Beat Ceferí Giménez Malla, el Pelé
Santa Lídia
Sant Joan Maria Vianney
Mare de Déu de les Neus
Sants Just i Pastor
Sant Gaietà
Sant Domènec de Guzmán
Santa Edith Stein
Sant Llorenç
Santa Clara
Santa Joana Francesca de Chantal · Beat Antoni Perulles
Beat Felip de Jesús Munárriz i companys
Sant Maximilià Kolbe
Assumpció de la Mare de Déu · Beat Tomàs Capdevila i companys
Sant Roc · Beat Joan de Santa Marta
Sant Jacint
Santa Helena
Sant Magí · Beata Maria Calaf i companyes
Sant Bernat de Claravall
Sant Pius X
Mare de Déu Reina
Santa Rosa de Lima
Sant Bartomeu
Sant Josep de Calassanç
Santa Teresa de Jesús Jornet
Santa Mònica
Sant Agustí
Martiri de sant Joan Baptista · Santa Sabina · Santa Verònica
Sants Fèlix i Adaucte
Sant Ramon Nonat · Sants Josep d'Arimatea i Nicodem`,
    9: `Sant Gil o Egidi
Santa Ingrid
Sant Gregori el Gran
Sant Moisès
Santa Teresa de Calcuta
Mare de Déu de Guadalupe
Santa Judit
Naixement de la Mare de Déu
Sant Pere Claver · Mare de Déu del Claustre
Sant Jacint Orfanell i companys · Beats Domènec Castellet i Lluís Eixarc
Beat Bonaventura Gran
Santíssim Nom de Maria
Sant Joan Crisòstom
Exaltació de la Santa Creu
Mare de Déu dels Dolors
Sants Corneli i Cebrià
Sant Robert Bel·larmino
Sant Josep de Cupertino
Santa Maria de Cervelló o del Socors
Sants Andreu Kim, Pau Chong i companys
Sant Mateu · Sant Jonàs
Sants Maurici, Càndid i companys
Santa Tecla · Sant Lli · Beata Purificació Ximénez i companyes
Mare de Déu de la Mercè · Beat Josep M. Vidal Segú
Beat Dalmau Moner · Mare de Déu de Misericòrdia · Sant Sergi
Sants Cosme i Damià
Sant Vicenç de Paül
Sant Venceslau
Sants Miquel, Gabriel i Rafael · Beat Francesc Castelló Aleu · Beat Pau Bori Puig
Sant Jeroni`,
    10: `Santa Teresa de l'Infant Jesús · Sant Remigi
Àngels de la Guarda · Mare de Déu de l'Acadèmia · Beat Antoni Chevrier
Sant Francesc de Borja · Sant Gerard
Sant Francesc d'Assís
Sants Froilà i Atilà
Sant Bru
Mare de Déu del Roser · Sant Ernest
Sant Simeó · Sant Demetri · Santa Taïs
Sant Dionís i companys · Sant Joan Leonardi · Sant Lluís Bertran · Abraham
Sant Tomàs de Villanueva
Santa Soledat Torres Acosta
Mare de Déu del Pilar · Sant Teodor Estudita
Sant Teòfil
Sant Calixt I
Santa Teresa de Jesús
Santa Margarida Maria Alacoque · Santa Hedvig
Sant Ignasi d'Antioquia
Sant Lluc
Sant Pere d'Alcàntara · Sant Pau de la Creu · Sants Joan de Brébeuf, Isaac Jogues i companys
Santa Irene · Sant Acca
Santa Úrsula · Sant Hilarió
Santa Salomé · Santes Nunilona i Alòdia
Sant Joan de Capestrano
Sant Antoni Maria Claret
Sant Bernat Calbó
Sants Llucià i Marcià
Sant Evarist · Sant Frumenci · Sants Vicenç, Sabina i Cristeta
Sant Simó i sant Judes
Sant Narcís
Sant Germà · Beata Benvinguda Boiani
Sant Quintí · Sant Alfons Rodríguez`,
    11: `Tots Sants
Commemoració dels Fidels Difunts
Sant Ermengol · Sant Pere Almató · Sant Martí de Porres
Sant Carles Borromeu
Sant Zacaries i santa Elisabet
Sant Sever · Sant Lleonard
Beat Francesc Palau i Quer · Santa Fara · Sant Wilibrord · Santa Carina
Sant Willehad
Dedicació de Sant Joan del Laterà · Sant Teodor
Sant Lleó el Gran
Sant Martí de Tours
Sant Josafat
Sant Leandre · Sant Eugeni · Sant Dídac d'Alcalà
Sant Serapi d'Alger · Sant Llorenç O'Toole
Sant Albert el Gran · Sant Leopold d'Àustria
Santa Margarida d'Escòcia · Santa Gertrudis
Santa Isabel d'Hongria · Sants Iscle i Victòria
Sant Romà d'Antioquia · Dedicació de les basíliques de Sant Pere i Sant Pau
Santa Matilde de Hackeborn · Sant Abdies
Sants Octavi, Adventor i Solutor · Sant Dasi
Presentació de la Mare de Déu
Santa Cecília
Sant Climent I · Sant Columbà
Sant Andreu Dung-Lac i companys · Santes Flora i Maria
Santa Caterina d'Alexandria · Sant Erasme
Sant Silvestre Guzzolini · Sant Lleonard de Porto Maurizio
Beat Ramon Llull · Mare de Déu de la Medalla Miraculosa
Santa Caterina Labouré · Sant Esteve el Jove
Sant Sadurní
Sant Andreu`,
    12: `Sant Eloi
Santa Bibiana · Sant Cromaci d'Aquileia
Sant Francesc Xavier
Santa Bàrbara · Sant Joan Damascè
Sant Sabes · Santa Crispina de Tebaste
Sant Nicolau
Sant Ambròs
Immaculada Concepció · Reina Ester
Santa Leocàdia · Sant Juan Diego Cuauhtlatoatzin · Santa Gorgònia
Santa Eulàlia de Mèrida · Mare de Déu de Loreto · Santa Júlia
Sant Damas I · Santa Ida
Mare de Déu de Guadalupe de Mèxic · Sant Espiridó
Santa Llúcia
Sant Joan de la Creu · Beat Nicolau Factor
Sant Valerià · Santa Cristiana · Santa Sílvia
Sant Josep Manyanet · Santa Adelaida o Alícia
Sant Llàtzer
Mare de Déu de l'Esperança · Sants Rufus i Zòsim
Sant Nemesi · Santa Eva · Sant Francesc Xavier Mau i companys
Sant Domènec de Silos
Sant Pere Canisi · Sant Honorat
Santa Francesca Xavier Cabrini
Sant Joan de Kety · Santa Victòria
Sant Delfí
Nadal
Sant Esteve
Sant Joan Evangelista · Sant Teodor de Constantinoble
Sants Innocents
Sant Tomàs Becket · Rei David
Sant Roger
Sant Silvestre I`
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
