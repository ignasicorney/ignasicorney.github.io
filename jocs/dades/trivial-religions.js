// =============================================================================
// Ampliació del Trivial (19.12.2026): història de les religions (cronologia i
// dades bàsiques, de manera descriptiva i neutral) i comunicació i mitjans
// (què ens ensenya una imatge i què ens amaga l'enquadrament).
//   [pregunta, resposta bona, falsa 1, falsa 2, falsa 3, nivell (1 fàcil · 2 mitjà · 3 difícil)]
// =============================================================================
(function () {
  const T = window.TRIVIAL;
  const afegeix = (cat, llista) => { const ja = new Set(T[cat].map((q) => q[0])); llista.forEach((q) => { if (!ja.has(q[0])) { T[cat].push(q); ja.add(q[0]); } }); };

  afegeix("his", [
    ["Quina d'aquestes grans religions és la més antiga que encara es practica?", "L'hinduisme", "El cristianisme", "L'islam", "El sikhisme", 2],
    ["Quina d'aquestes religions va néixer més tard?", "El sikhisme", "El budisme", "El judaisme", "El cristianisme", 3],
    ["Quina d'aquestes religions va sorgir abans?", "El budisme", "El cristianisme", "L'islam", "El sikhisme", 2],
    ["A quin país va néixer el budisme?", "A l'Índia (o al Nepal actual)", "Al Japó", "A la Xina", "A Tailàndia", 2],
    ["Com es diu el fundador del budisme, conegut com el Buda?", "Siddharta Gautama", "Confuci", "Lao-Tsé", "Zoroastre", 2],
    ["En quin segle va viure, aproximadament, Mahoma, el profeta de l'islam?", "Als segles VI i VII", "Al segle I", "Al segle X", "Al segle XV", 2],
    ["Quina ciutat és el lloc més sagrat de l'islam?", "La Meca", "Jerusalem", "Bagdad", "El Caire", 1],
    ["Com es diu el llibre sagrat de l'islam?", "L'Alcorà", "La Torà", "Els Vedes", "El Talmud", 1],
    ["Com s'anomenen els cinc primers llibres de la Bíblia hebrea, centrals per al judaisme?", "La Torà", "Els Evangelis", "Els Upanishads", "Els Salms", 2],
    ["Quina d'aquestes religions és monoteista (creu en un sol déu)?", "El judaisme", "L'hinduisme", "La religió de l'antiga Grècia", "La religió de l'antic Egipte", 1],
    ["Les tres religions anomenades abrahàmiques són el judaisme, el cristianisme i…", "L'islam", "El budisme", "L'hinduisme", "El sintoisme", 1],
    ["Quin filòsof xinès, del segle VI-V aC, va inspirar el confucianisme?", "Confuci", "Buda", "Mahoma", "Sòcrates", 1],
    ["Quina religió tradicional és pròpia del Japó?", "El sintoisme", "El sikhisme", "El zoroastrisme", "El jainisme", 2],
    ["A quina regió de l'Índia va néixer el sikhisme, al segle XV?", "Al Panjab", "A Bengala", "A Kerala", "Al Tibet", 3],
    ["Quina religió antiga de Pèrsia (l'Iran actual) va fundar Zoroastre?", "El zoroastrisme", "El maniqueisme", "El jainisme", "El taoisme", 3],
    ["Quin esdeveniment del 1054 va separar l'Església d'Orient (ortodoxa) i la d'Occident (catòlica)?", "El Gran Cisma", "La Reforma protestant", "El concili de Trento", "Les croades", 3],
    ["Qui va iniciar la Reforma protestant el 1517?", "Martí Luter", "Joan Calví", "Enric VIII", "Erasme de Rotterdam", 2],
    ["Com es diu el temple on es reuneixen els jueus?", "Sinagoga", "Mesquita", "Pagoda", "Gurdwara", 1],
    ["Com s'anomena el temple dels sikhs?", "Gurdwara", "Sinagoga", "Mesquita", "Basílica", 3],
    ["Quin és el dia sagrat de la setmana, respectivament, per a l'islam, el judaisme i el cristianisme?", "Divendres, dissabte i diumenge", "Dissabte, diumenge i divendres", "Diumenge, divendres i dissabte", "Tots tres, el diumenge", 2],
    ["Quin calendari compta els anys a partir de l'hègira, el 622?", "El calendari musulmà", "El calendari jueu", "El calendari xinès", "El calendari gregorià", 2],
    ["En la religió de l'antiga Grècia, qui era el rei dels déus?", "Zeus", "Apol·lo", "Posidó", "Hermes", 1],
    ["Quin d'aquests déus pertanyia a l'antic Egipte?", "Ra", "Odin", "Júpiter", "Quetzalcóatl", 1],
    ["Quin d'aquests déus era de la mitologia nòrdica?", "Odin", "Osiris", "Mart", "Vixnu", 1],
    ["Quin poble antic adorava Quetzalcóatl, la serp emplomada?", "Els pobles de Mesoamèrica, com els asteques", "Els ibers", "Els celtes", "Els fenicis", 2],
    ["Quin emperador romà va permetre el culte cristià amb l'edicte de Milà (313)?", "Constantí", "Neró", "August", "Juli Cèsar", 2]
  ]);

  // Comunicació i mitjans: llegir les imatges amb esperit crític
  afegeix("ent", [
    ["Mira la imatge: què passa en realitat i què veu qui mira la tele?", "La tele fa semblar agressor qui en realitat fuig de l'home del ganivet", "La tele mostra exactament el que passa", "Els dos homes es barallen igual", "L'home de la tele és qui porta el ganivet de veritat", 2, "enquadrament.jpg"],
    ["Segons la imatge del televisor, per què el que es veu a la pantalla enganya?", "Perquè l'enquadrament talla l'escena i en canvia el sentit", "Perquè la càmera està espatllada", "Perquè les imatges en blanc i negre no són fiables", "Perquè l'espectador no mira bé", 2, "enquadrament.jpg"],
    ["Com s'anomena la part de la realitat que una càmera decideix mostrar, i la que deixa fora?", "L'enquadrament", "El guió", "El rètol", "La sintonia", 1],
    ["Si una notícia talla una imatge perquè només es vegi una part de l'escena, què pot passar?", "Que l'espectador entengui una cosa diferent del que va passar", "Res: una imatge sempre diu la veritat", "Que la imatge sigui més completa", "Que la notícia sigui més objectiva", 1],
    ["Davant d'una imatge impactant a les xarxes, què és el primer que convé fer?", "Buscar-ne l'origen i el context abans de compartir-la", "Compartir-la de seguida", "Creure-la si té molts «m'agrada»", "Afegir-hi un comentari indignat", 1],
    ["Com es diu una imatge real presentada amb un context fals o d'un altre lloc o època?", "Una imatge descontextualitzada", "Una imatge en directe", "Un pla seqüència", "Una infografia", 2],
    ["Què vol dir que «una imatge val més que mil paraules» també pot ser un perill?", "Que una imatge convenç molt i, si està mal triada o tallada, enganya amb força", "Que les paraules no serveixen", "Que les imatges no s'han de fer servir mai", "Que les fotos sempre són neutrals", 2]
  ]);
})();
