// Dictados autocorregibles en castellano, por cursos (1.º ESO - Bachillerato).
// Textos propios. Norma: Ortografía de la lengua española (RAE y ASALE, 2010).
// «u» enlaza cada dictado con las unidades del Taller de ortografía
// (jocs/ortografia), que se hicieron a partir de los errores reales de la clase.
// Los dictados de 4.º ESO usan las mismas palabras que la clase escribió mal.
window.DICTADOS = {
  niveles: [
    { id: "1eso", nom: "1.º ESO", largo: "Primero de ESO" },
    { id: "2eso", nom: "2.º ESO", largo: "Segundo de ESO" },
    { id: "3eso", nom: "3.º ESO", largo: "Tercero de ESO" },
    { id: "4eso", nom: "4.º ESO", largo: "Cuarto de ESO" },
    { id: "bach", nom: "Bach.", largo: "Bachillerato" }
  ],
  textos: [
    // ---------- 1.º ESO ----------
    { id: "e1-excursion", n: "1eso", titulo: "La excursión", tema: "Acentuación general", u: ["tilde"],
      text: "El jueves fuimos de excursión al castillo. Salimos a las nueve en autobús y llegamos enseguida. La profesora nos explicó la historia del edificio y nos enseñó la torre más antigua. Después comimos en el césped, junto al río. Mi amigo Martín había traído un balón y jugamos un rato hasta que empezó a llover. Volvimos al instituto cansados, pero muy contentos." },
    { id: "e1-abuela", n: "1eso", titulo: "Mi abuela", tema: "B y V", u: ["bv"],
      text: "Mi abuela vive en un pueblo pequeño, al lado de un bosque de robles. Cada verano voy a verla y pasamos tardes enteras en su huerto. Ella siembra habas, berenjenas y calabacines, y yo la ayudo a regar. Por la noche cenamos en el balcón mientras escuchamos a los grillos. Antes de dormir, me cuenta historias de cuando era joven y trabajaba en una fábrica de cerámica." },
    { id: "e1-huerto", n: "1eso", titulo: "El huerto del instituto", tema: "La h", u: ["h"],
      text: "En el patio del instituto hemos hecho un huerto. Hay que regarlo todos los días, sobre todo en verano, porque hace mucho calor. Hemos plantado hierbabuena, zanahorias y habas. Hace una semana vimos un erizo escondido entre las hojas. Nadie sabía de dónde había salido. Ahora le dejamos un poco de agua en un hueco junto a la valla." },
    { id: "e1-tren", n: "1eso", titulo: "Un viaje en tren", tema: "G y J", u: ["gj"],
      text: "Este julio viajaremos en tren hasta Gijón para visitar a mis tíos. Mi madre ya ha comprado los billetes y yo he preparado el equipaje: dos jerséis, unas gafas de sol y un libro de geografía que me regaló mi hermano. Dicen que el paisaje de Asturias es precioso y que la gente es muy generosa. Quiero sacar fotos de las playas y de los pueblos de la costa." },

    // ---------- 2.º ESO ----------
    { id: "e2-cumple", n: "2eso", titulo: "El día de mi cumpleaños", tema: "Diptongos e hiatos", u: ["ia", "tilde"],
      text: "El día de mi cumpleaños me desperté muy temprano. Mi tía había preparado una tarta de chocolate con frambuesas, y mi abuelo me regaló un reloj antiguo que había sido de su padre. Por la tarde vinieron mis amigos y estuvimos riendo hasta la noche. Raúl tocó la guitarra y María cantó una canción que habíamos aprendido en clase de música." },
    { id: "e2-mensaje", n: "2eso", titulo: "Un mensaje", tema: "Tilde diacrítica", u: ["diac"],
      text: "Él me dijo que tú también vendrías, pero no sé si es verdad. Si quieres, te espero en la estación y tomamos un té antes de ir al cine. Mi hermana dice que la película es mejor que el libro, aunque yo aún no la he visto. Dime qué prefieres y te guardo un sitio. Más vale llegar pronto, porque los sábados siempre hay mucha gente." },
    { id: "e2-concierto", n: "2eso", titulo: "El concierto", tema: "Mayúsculas", u: ["may"],
      text: "El sábado, la Orquesta de Cámara de Girona dio un concierto en la plaza Mayor. Tocaron obras de Mozart y de Pau Casals. Entre el público estaban el alcalde, varios concejales y muchos vecinos del barrio. Al terminar, el director dijo: «Gracias por venir. Volveremos en primavera». Todos aplaudimos durante varios minutos." },
    { id: "e2-examen", n: "2eso", titulo: "El examen", tema: "X y S", u: ["gj"],
      text: "Mañana tengo un examen de lengua y estoy un poco nervioso. El profesor nos ha explicado que habrá un texto expositivo, preguntas de comprensión y un ejercicio de sintaxis. Mi compañera dice que es fácil si se estudia con antelación. Esta tarde repasaré los esquemas y haré los ejercicios extra del libro. Espero sacar buena nota." },

    // ---------- 3.º ESO ----------
    { id: "e3-preguntas", n: "3eso", titulo: "Preguntas sin respuesta", tema: "Interrogativos y exclamativos", u: ["diac"],
      text: "¿Por qué el cielo es azul? ¿Cómo se forman las nubes? ¿Adónde van los pájaros en invierno? Cuando era pequeño, le hacía estas preguntas a mi padre, que siempre respondía con paciencia. No sé cuánto tiempo dedicaba a buscar las respuestas, pero recuerdo qué emocionado me ponía cuando lo entendía. ¡Qué suerte tuve de tener a alguien así a mi lado!" },
    { id: "e3-porque", n: "3eso", titulo: "Porque sí", tema: "Porque, por qué, porqué", u: ["junt"],
      text: "Nadie sabe por qué Lucía dejó el equipo de baloncesto. Ella dice que fue porque no tenía tiempo, pero sus amigas creen que hay otro porqué. El entrenador le preguntó: «¿Por qué no lo intentas una temporada más?». Lucía respondió que lo pensaría. Al final volvió, porque echaba de menos a sus compañeras y porque el baloncesto, en el fondo, era su pasión." },
    { id: "e3-aver", n: "3eso", titulo: "A ver si llueve", tema: "Haber, a ver, echar, hecho", u: ["hom", "h"],
      text: "Mi abuelo siempre dice: «A ver si llueve, que el campo lo necesita». Este año no ha habido casi lluvia y los agricultores están preocupados. Debería haber más ayudas para ellos. En casa hemos hecho todo lo posible para ahorrar agua y ya no echamos tanta al jardín. Ayer fuimos a ver el pantano y nos dio pena comprobar lo poco que quedaba." },
    { id: "e3-redaccion", n: "3eso", titulo: "La redacción", tema: "Palabras en -ción y -cción", u: ["tilde"],
      text: "La profesora nos ha pedido una redacción sobre la contaminación. Tenemos que hacer una introducción, explicar las causas y proponer soluciones. Yo hablaré de la reducción de residuos y de la protección de los ríos. También quiero mencionar la construcción de carriles bici y la educación ambiental en las escuelas. Creo que la acción de cada persona es importante." },
    { id: "e3-tormenta", n: "3eso", titulo: "La tormenta", tema: "LL e Y", u: [],
      text: "Ayer cayó una tormenta muy fuerte. Las calles se llenaron de agua y los coches apenas podían avanzar. Yo estaba en la playa con mi hermano y tuvimos que refugiarnos bajo una sombrilla. Un rayo iluminó el cielo y oímos un trueno enorme. Cuando por fin dejó de llover, la arena estaba llena de conchas y de algas, y el aire olía a sal." },

    // ---------- 4.º ESO (con las palabras de los errores reales de la clase) ----------
    { id: "e4-noticias", n: "4eso", titulo: "Sin noticias", tema: "Tilde en -ía, -ían", u: ["ia", "verb"],
      text: "Durante la guerra, muchos niños vivían lejos de sus familias. Sabían que sus padres los querían, pero no tenían noticias de ellos. Cada día esperaban una carta que casi nunca llegaba. Había quien escribía todas las semanas y quien ya no sabía qué decir. Todavía hoy, algunos de aquellos niños recuerdan que pensaban: «Si volviera a casa, lo contaría todo y nadie me creería»." },
    { id: "e4-rusia", n: "4eso", titulo: "Rumbo a Rusia", tema: "Tildes de más y mayúsculas", u: ["grave", "may"],
      text: "En mil novecientos treinta y siete, un barco salió del norte de España rumbo a Rusia. Llevaba a cientos de niños cuyas familias querían protegerlos de la guerra. Pero nadie imaginaba que la Segunda Guerra Mundial estallaría poco después. Muchos de ellos no volvieron hasta muchos años más tarde, cuando ya eran adultos y apenas recordaban la ciudad donde habían nacido." },
    { id: "e4-orfanato", n: "4eso", titulo: "El orfanato", tema: "Agudas, llanas y esdrújulas", u: ["tilde", "h"],
      text: "Cuando llegaron al orfanato, los huérfanos no entendían el idioma. Allí lloraron, se escondieron y algunos intentaron escapar. Con el tiempo, también aprendieron canciones, hicieron amigos y descubrieron que la vida, aunque difícil, seguía. Una educadora les dijo un día: «Lo hecho, hecho está; ahora hay que mirar adelante». Muchos lo recordarían durante el resto de su vida." },
    { id: "e4-volver", n: "4eso", titulo: "Sobre todo, volver", tema: "Porque, sino, si no, por qué", u: ["junt", "diac"],
      text: "Los niños no se quedaron porque quisieran, sino porque no podían volver. Si no hubiera estallado otra guerra, quizá habrían regresado antes. Sobre todo echaban de menos a sus madres. Uno de ellos preguntaba siempre por qué nadie venía a buscarlos. Él aún no sabía que, al fin y al cabo, su casa ya no existía." },
    { id: "e4-estraperlo", n: "4eso", titulo: "Estraperlo", tema: "B y V, X y S, palabras del catalán", u: ["bv", "gj", "cat"],
      text: "En la posguerra había escasez de casi todo. Muchas familias compraban en el mercado negro, que entonces se llamaba estraperlo. Algunos traficaban con harina, aceite o tabaco que llegaban del extranjero, y el gobierno encarcelaba a quienes descubría. Cuando alguien conseguía cualquier cosa, la intercambiaba con los vecinos. Era la única forma posible de sobrevivir." },
    { id: "e4-puerto", n: "4eso", titulo: "En el puerto", tema: "Pronombres pegados al verbo, y/e, o/u", u: ["encl", "ye", "verb"],
      text: "La madre los acompañó al puerto y estuvo allí hasta el final, diciéndoles adiós con la mano. Antes de subir al barco, el mayor se volvió, buscándola entre la gente, e intentó sonreír. Quería quedarse, pero tuvo que obedecer. Años después, ya adulto, consiguió reunirse con ella e incluso explicarle lo que había vivido. Le habló de siete u ocho amigos que lo habían ayudado y de las cartas que nunca llegó a enviar." },
    { id: "e4-bandos", n: "4eso", titulo: "Elegir bando", tema: "Homófonos y mayúsculas", u: ["hom", "may", "verb"],
      text: "Durante la Guerra Civil española, muchos jóvenes tuvieron que elegir bando. Hubo quien decidió rebelarse y quien prefirió callar. Otros huyeron a Francia o a México y no volvieron nunca. A ver quién se atreve hoy a juzgarlos: hicieron lo que pudieron en una época terrible. Lo que está claro es que aquel conflicto cambió para siempre la vida de miles de familias." },

    // ---------- Bachillerato ----------
    { id: "b-prefijos", n: "bach", titulo: "Exalumnos", tema: "Prefijos", u: ["junt"],
      text: "El acto de graduación contó con la presencia de varios exalumnos y de la ex primera ministra del país, que estudió en este centro. En su discurso, defendió una educación antiautoritaria, pero exigente, y criticó la sobreinformación que reciben los jóvenes. Recordó que había sido vicepresidenta del consejo escolar y que, ya entonces, se mostraba contraria a cualquier medida proteccionista." },
    { id: "b-guion", n: "bach", titulo: "Solo un momento", tema: "Solo, este, guion (Ortografía de 2010)", u: ["diac", "grave"],
      text: "Solo te pido un momento. Este fin de semana he estado revisando el guion de la obra y creo que hay escenas que sobran. Aquel monólogo del segundo acto, por ejemplo, ralentiza la acción. Los actores han ensayado mucho, pero el ritmo todavía no funciona. Si estás de acuerdo, mañana lo leemos juntos y decidimos qué cambiamos." },
    { id: "b-numerales", n: "bach", titulo: "Cincuenta años", tema: "Numerales", u: [],
      text: "El instituto celebró su quincuagésimo aniversario con una exposición de fotografías. En ella se podían ver los primeros cuarenta y seis alumnos que se matricularon en mil novecientos setenta y seis. El vigesimoprimer director, que se jubila este curso, pronunció un discurso emotivo. Según los datos del centro, por sus aulas han pasado más de veintidós mil estudiantes." },
    { id: "b-latinismos", n: "bach", titulo: "El tribunal", tema: "Latinismos adaptados", u: ["tilde"],
      text: "El tribunal valoró el currículum de cada candidato y concedió un accésit a la propuesta más innovadora. Sin embargo, el informe señalaba un déficit de recursos en el departamento y recomendaba elaborar un memorándum con las necesidades del próximo curso. El director aceptó la sugerencia y prometió revisar cada ítem del presupuesto antes del verano." },
    { id: "b-debate", n: "bach", titulo: "El debate", tema: "Puntuación y signos dobles", u: ["diac"],
      text: "¿Es posible un desarrollo sostenible sin renunciar al bienestar? Esa fue la pregunta del debate de ayer. Los participantes, todos alumnos de segundo de bachillerato, defendieron posturas muy distintas: unos apostaban por la tecnología; otros, por reducir el consumo. Al final, la moderadora concluyó: «No hay respuestas sencillas para problemas complejos». ¡Qué gran lección!" },
    // ---------- Más dictados (13.12.2026) ----------
    { id: "e1-toby", n: "1eso", titulo: "Mi perro Toby", tema: "Tilde en agudas", u: ["tilde", "ia"],
      text: "Toby es un perro marrón que vive con nosotros desde hace tres años. Le encanta correr por el jardín y perseguir a las palomas. Cuando llego del instituto, me espera detrás de la puerta y salta de alegría. Por la noche duerme en un sillón del salón, junto al sofá. Mi hermana dice que es el mejor compañero del mundo." },
    { id: "e1-mercado", n: "1eso", titulo: "En el mercado", tema: "Y / e, o / u", u: ["ye"],
      text: "Los sábados acompaño a mi madre al mercado. Compramos fruta, verdura e hilo para coser. La frutera nos regala siete u ocho cerezas y nos pregunta por mi abuela. Después pasamos por la panadería y compramos pan e higos secos. Volvemos a casa cargados, pero contentos, y preparamos la comida entre todos." },
    { id: "e1-fiestas", n: "1eso", titulo: "Las fiestas del pueblo", tema: "Mayúsculas", u: ["may"],
      text: "En agosto se celebran las fiestas de mi pueblo, en honor a San Roque. Viene gente de Girona, de Barcelona e incluso de Francia. Hay conciertos en la plaza de la Iglesia, una feria con atracciones y una cena popular el último sábado. Mi primo Andrés, que vive en Madrid, nunca se las pierde." },
    { id: "e2-mudanza", n: "2eso", titulo: "La mudanza", tema: "Pronombres pegados al verbo", u: ["encl"],
      text: "El mes pasado nos mudamos a un piso nuevo. Mi padre se pasó el día subiendo cajas y diciéndonos dónde dejarlas. Mi hermano y yo tuvimos que vaciar los armarios y ordenarlos otra vez. Cuando terminamos, mi madre nos miró y dijo: «Ahora toca descansar. Sentaos un rato y comeos un bocadillo». ¡Nunca me había sentado tan bien un descanso!" },
    { id: "e2-partido", n: "2eso", titulo: "El partido", tema: "Tilde en -ía, -ían", u: ["ia"],
      text: "El domingo había partido y todos sabían que sería difícil. El equipo rival tenía a los mejores jugadores de la liga. Durante la primera parte, los nuestros corrían sin parar, pero no conseguían marcar. En el descanso, el entrenador les dijo que todavía podían ganar. Al final, Lucía metió el gol de la victoria y el público no paraba de aplaudir." },
    { id: "e2-lluvia", n: "2eso", titulo: "Un día de lluvia", tema: "La h: hay, ahí, ay", u: ["h", "hom"],
      text: "Hoy ha llovido todo el día y no hemos podido salir al patio. Hemos hecho los deberes en la biblioteca y después hemos jugado al ajedrez. Ahí, en un rincón, había un libro de historia con ilustraciones de héroes antiguos. Mi amiga dice que hay que leerlo entero. ¡Ay, qué rápido ha pasado la tarde! A ver si mañana hace sol." },
    { id: "e3-equipo", n: "3eso", titulo: "No es ganar, sino disfrutar", tema: "Juntas o separadas", u: ["junt"],
      text: "Mi entrenadora siempre nos dice que lo importante no es ganar, sino disfrutar. Si no entrenamos, no mejoramos; por eso vamos al pabellón tres días a la semana, sobre todo antes de los partidos. A veces no entiendo por qué se enfada tanto, pero al fin y al cabo lo hace porque confía en nosotras. Tampoco hay que olvidar que somos un equipo." },
    { id: "e3-lenguas", n: "3eso", titulo: "Entre dos lenguas", tema: "Palabras del catalán", u: ["cat"],
      text: "Cuando escribo en castellano, a veces se me cuelan palabras y construcciones del catalán. Mi profesor me explicó que es normal en quien habla dos lenguas, pero que hay que estar atento. Por ejemplo, decimos «al llegar a casa» y escribimos cuatro, cuando y cualquier con cu. Desde entonces repaso cada texto antes de entregarlo." },
    { id: "b-carta", n: "bach", titulo: "Carta de presentación", tema: "Mayúsculas y cartas formales", u: ["may"],
      text: "Estimada señora directora: me dirijo a usted para presentar mi candidatura a la beca de investigación del Departamento de Historia. Actualmente curso segundo de bachillerato en el Instituto de la Bisbal y me interesa especialmente la historia contemporánea. Adjunto mi currículum y una carta de recomendación de mi tutora. Quedo a su disposición para cualquier aclaración. Atentamente, Laura Puig." },
    { id: "b-lectura", n: "bach", titulo: "El valor de la lectura", tema: "Puntuación y conectores", u: ["diac", "junt"],
      text: "Leer no es solo descifrar palabras; es, sobre todo, aprender a mirar el mundo con otros ojos. Sin embargo, muchos jóvenes aseguran que no tienen tiempo para hacerlo. ¿Por qué ocurre esto? Quizá porque la lectura exige silencio y paciencia, dos bienes escasos en nuestra época. Aun así, quien descubre un buen libro rara vez abandona el hábito." }
  ]
};
