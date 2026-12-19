// =============================================================================
// Taller de ortografía (4.º ESO) · Banco de ejercicios, parte 1 (unidades 1-7)
// Hecho a partir de los errores reales de las preguntas de reflexión de
// «Tristes armas» (Marina Mayoral), 1.er trimestre del curso 2026-2027.
//
// Cada unidad:
//   id, t (título), ic (icono), teoria (HTML), reales ([mal, bien] tal como lo escribieron),
//   items: "correcta|incorrecta1/incorrecta2|frase que contiene la forma correcta"
//   reglas: [pregunta, respuesta correcta, [respuestas incorrectas], explicación]
// =============================================================================
window.ORTO = window.ORTO || { unidades: [], textos: [] };
ORTO.unidades.push(
// ---------------------------------------------------------------------------
{
  id: "ia", ic: "🎯", t: "La tilde en -ía, -ían (imperfecto y condicional)",
  teoria: `
<p>Es el error que más se repite en la clase: <b>tenian, sabian, habia, terminaria, sabrian…</b></p>
<h4>La regla</h4>
<p>Cuando una <b>i</b> o una <b>u</b> tónica (la sílaba fuerte) va junto a una <b>a, e, o</b>, no forman diptongo sino <b>hiato</b>, y la <b>í</b> lleva tilde <b>siempre</b>, aunque las reglas generales digan lo contrario:</p>
<p class="ej">te-<b>ní</b>-an · ha-<b>bí</b>-a · ter-mi-na-<b>rí</b>-a · dí-a · Ma-<b>rí</b>-a · to-da-<b>ví</b>-a</p>
<h4>Dónde aparece sin parar</h4>
<ul>
<li><b>Pretérito imperfecto</b> de los verbos en -er, -ir: <i>tenía, tenías, tenía, teníamos, teníais, tenían</i> (comía, vivía, decía, podían, querían, sabían, hacían, traían, seguían…).</li>
<li><b>Condicional</b> de todos los verbos: <i>terminaría, sabrían, tendrían, irían, habría, podría, volverían…</i></li>
<li>Palabras como <i>día, días, todavía, María, ideología, economía, policía</i>.</li>
</ul>
<h4>Truco</h4>
<p>Si al final oyes <b>-í-a</b> separado (vi-ví-a, no vi-via), lleva tilde. Las formas en <b>-aba</b> (llegaban, estaba) <b>no</b> llevan tilde: son llanas acabadas en vocal o en -n.</p>
<p class="ojo">⚠️ No confundas: <b>Rusia, familia, Francia, Galicia</b> no llevan tilde, porque ahí la i no es tónica (Ru-sia, fa-mi-lia).</p>`,
  reales: [["tenian","tenían"],["savian","sabían"],["sabian","sabían"],["habia","había"],["havia","había"],["terminaria","terminaría"],["sabrian","sabrían"],["tendrian","tendrían"],["consistia","consistía"],["leian","leían"],["habian","habían"],["prometian","prometían"],["querian","querían"],["vivia","vivía"],["vivian","vivían"],["decia","decía"],["comia","comía"],["moria","moría"],["retransmitia","retransmitía"],["hacian","hacían"],["podian","podían"],["traian","traían"],["satisfacian","satisfacían"],["contenian","contenían"],["seguian","seguían"],["pretenian","pretendían"],["podria","podría"],["habrian","habrían"],["habria","habría"],["todavia","todavía"],["dia","día"],["dias","días"],["ideologia","ideología"],["Maria","María"],["seria","sería"],["iran","irán"]],
  items: [
    "tenían|tenian|Los niños no tenían noticias de sus padres.",
    "sabían|sabian/savian|Los niños no sabían cuándo volverían a España.",
    "vivían|vivian/vívian|En la casa de niños vivían más de cien chicos.",
    "había|habia/havia|En el barco había niños de toda España.",
    "habían|habian|Los padres habían decidido enviarlos a Rusia.",
    "decía|decia|La carta decía que todos estaban bien.",
    "comía|comia|En el orfanato se comía poco durante la guerra.",
    "moría|moria|Mucha gente moría de hambre en Leningrado.",
    "podían|podian|Los niños no podían volver a España.",
    "hacían|hacian|Los maestros hacían todo lo posible por ellos.",
    "querían|querian|Los niños querían regresar con sus familias.",
    "traían|traian|Los soldados traían malas noticias del frente.",
    "consistía|consistia|El plan consistía en sacar a los niños del país.",
    "retransmitía|retransmitia|La radio retransmitía las noticias de la guerra.",
    "satisfacían|satisfacian|Las cartas no satisfacían la curiosidad de las madres.",
    "contenían|contenian|Las maletas contenían poca ropa.",
    "seguían|seguian|Los niños seguían esperando una carta.",
    "pretendían|pretenian/pretendian|Los padres pretendían salvar a sus hijos.",
    "prometían|prometian|Las cartas prometían un regreso rápido.",
    "leían|leian|Por la noche leían las cartas de casa.",
    "vivía|vivia|Su abuela vivía en un pueblo de Asturias.",
    "quería|queria|Nadie quería hablar de la guerra.",
    "tenía|tenia|Cada niño tenía una maleta pequeña.",
    "salía|salia|El barco salía del puerto de Santurce.",
    "dormían|dormian|Los niños dormían en grandes habitaciones.",
    "escribían|escribian|Los hermanos se escribían cada mes.",
    "recibían|recibian|Pocas familias recibían noticias.",
    "debían|debian|Los mayores debían cuidar de los pequeños.",
    "parecía|parecia|Al principio todo parecía un juego.",
    "sentían|sentian|Los niños se sentían solos y perdidos.",
    "conocían|conocian|No conocían a nadie en aquel país.",
    "entendían|entendian|Al principio no entendían el ruso.",
    "aprendían|aprendian|En la escuela aprendían ruso y español.",
    "sufrían|sufrian|Las familias sufrían por la falta de noticias.",
    "corrían|corrian|Cuando sonaban las sirenas, todos corrían al refugio.",
    "Todavía|Todavia|Todavía recuerdan el viaje en barco.",
    "terminaría|terminaria|Nadie sabía cuándo terminaría la guerra.",
    "sabrían|sabrian|Los padres nunca sabrían toda la verdad.",
    "tendrían|tendrian|Pensaban que tendrían que esperar unos meses.",
    "irían|irian|Les dijeron que irían a Rusia por poco tiempo.",
    "habría|habria|Creían que habría paz muy pronto.",
    "habrían|habrian|Sin ayuda, muchos habrían muerto de hambre.",
    "podría|podria|Ninguno podría olvidar aquella despedida.",
    "volverían|volverian|Los niños creían que volverían pronto a casa.",
    "estarían|estarian|Pensaban que estarían a salvo en Rusia.",
    "sería|seria|Pensaban que sería fácil volver.",
    "llegarían|llegarian|No sabían cuándo llegarían a puerto.",
    "gustaría|gustaria|Me gustaría conocer su historia completa.",
    "harían|harian|Prometieron que harían todo lo posible.",
    "vendrían|vendrian|Esperaban que sus padres vendrían a buscarlos.",
    "día|dia|Aquel día salieron del puerto de Bilbao.",
    "días|dias|Los primeros días fueron muy duros.",
    "ideología|ideologia|La ideología de los padres marcó su destino.",
    "María|Maria|María escribía cartas a su hermana.",
    "economía|economia|La economía del país quedó destruida.",
    "policía|policia|La policía vigilaba el puerto."
  ],
  reglas: [
    ["¿Por qué lleva tilde «tenían»?", "Porque la í tónica va en hiato con la a (te-ní-an)", ["Porque es esdrújula", "Porque es aguda acabada en -n", "Porque todos los verbos en pasado llevan tilde"], "La i tónica junto a a, e, o forma hiato y lleva tilde siempre."],
    ["¿Qué tiempo verbal es «terminaría»?", "Condicional simple", ["Pretérito imperfecto", "Futuro simple", "Presente de subjuntivo"], "El condicional acaba en -ría, -rías, -ría, -ríamos, -ríais, -rían: todas con tilde."],
    ["¿Cómo acaba el pretérito imperfecto de los verbos en -er e -ir?", "-ía, -ías, -ía, -íamos, -íais, -ían", ["-ia, -ias, -ia, -iamos, -iais, -ian", "-aba, -abas, -aba, -ábamos, -abais, -aban", "-iba, -ibas, -iba, -íbamos, -ibais, -iban"], "Siempre con tilde en la í: comía, vivíamos, tenían."],
    ["¿Cuántas sílabas tiene «vivían»?", "Tres: vi-ví-an", ["Dos: vi-vían", "Cuatro: vi-v-í-an", "Una"], "La í tónica y la a van en sílabas distintas (hiato)."],
    ["¿Cuál de estas palabras NO lleva tilde?", "Rusia", ["día", "había", "María"], "Ru-sia: la i no es tónica, forma diptongo con la a. Es llana acabada en vocal."],
    ["¿Cuál de estas palabras lleva tilde?", "ideología", ["familia", "Francia", "Galicia"], "i-de-o-lo-gí-a: la í tónica va en hiato."],
    ["¿Qué pasa con «llegaban», «estaba», «compraban»?", "No llevan tilde: son llanas acabadas en vocal o en -n", ["Llevan tilde en la primera a", "Llevan tilde como todos los imperfectos", "Llevan tilde en la última a"], "Solo llevan tilde los imperfectos en -ía (tenía), no los de -aba."],
    ["¿Cuál está bien escrita?", "Nadie sabía cuándo terminaría la guerra.", ["Nadie sabia cuándo terminaria la guerra.", "Nadie sabía cuándo terminaria la guerra.", "Nadie sabia cuando terminaría la guerra."], "sabía (imperfecto) y terminaría (condicional) llevan tilde; cuándo, también (interrogativo)."],
    ["«Seria» sin tilde es…", "el femenino de «serio» (una persona seria)", ["el condicional de «ser»", "un error siempre", "el imperfecto de «ser»"], "El condicional del verbo ser es «sería»: Pensaban que sería fácil."],
    ["La regla del hiato con í o ú tónica…", "obliga a poner tilde aunque las reglas generales no la pidan", ["solo se aplica a las palabras agudas", "solo se aplica a los verbos", "no existe en castellano"], "Por eso «día» lleva tilde aunque es llana acabada en vocal."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "grave", ic: "🚫", t: "Tildes de más y tildes catalanas",
  teoria: `
<p>En la clase han aparecido tildes que en castellano <b>no existen</b>: <b>Però, és, detràs, humanitària, precària, econòmicamente, Àmerica, Rússia, família, Fráncia, Cívil, hicierón…</b></p>
<h4>1. En castellano solo hay una tilde: ´</h4>
<p>El acento grave (<b>&#96;</b>, el de <i>però</i> o <i>és</i>) <b>no existe</b> en castellano. Si lo escribes, es falta. La tilde castellana siempre «sube» de izquierda a derecha: <b>á é í ó ú</b>.</p>
<h4>2. Palabras que en catalán llevan accent y en castellano no</h4>
<p class="ej">però → <b>pero</b> · és → <b>es</b> · humanitària → <b>humanitaria</b> · precària → <b>precaria</b> · família → <b>familia</b> · Rússia → <b>Rusia</b> · història → <b>historia</b> · República (sí: re-pú-bli-ca)</p>
<p>Las palabras acabadas en <b>-ia, -io, -ua</b> sin hiato (fa-mi-lia, Ru-sia, his-to-ria, fo-lio) son <b>llanas acabadas en vocal</b>: no llevan tilde.</p>
<h4>3. Monosílabos: casi nunca llevan tilde</h4>
<p><b>fue, fui, dio, vio, es, fe, pie</b> no llevan tilde. Solo la llevan los de la tilde diacrítica (él, más, sé, sí, tú…).</p>
<h4>4. Tildes en la sílaba equivocada</h4>
<p class="ej">hicierón → <b>hicieron</b> · mandarón → <b>mandaron</b> · dondé → <b>donde</b> · Rusía → <b>Rusia</b> · prohíbiciones → <b>prohibiciones</b></p>
<p>Antes de poner una tilde, di la palabra en voz alta y busca la sílaba fuerte: <i>hi-<b>cie</b>-ron</i> es llana acabada en -n → sin tilde.</p>
<h4>5. Adverbios en -mente</h4>
<p>Conservan la tilde del adjetivo, y solo esa: <b>económico → económicamente</b>, <b>ideológico → ideológicamente</b>, <b>fácil → fácilmente</b>.</p>
<p class="ojo">⚠️ <b>huida, destruida, construido</b> no llevan tilde: la combinación <b>ui</b> cuenta siempre como diptongo.</p>`,
  reales: [["Però","Pero"],["és","es"],["detràs","detrás"],["intentarà","intentará"],["humanitària","humanitaria"],["precària","precaria"],["econòmicamente","económicamente"],["Àmerica","América"],["Sud Amèrica","Sudamérica"],["Norte Amèrica","Norteamérica"],["Rússia","Rusia"],["Rúsia","Rusia"],["Rusía","Rusia"],["família","familia"],["familía","familia"],["familías","familias"],["Fráncia","Francia"],["Cívil","Civil"],["Múndial","Mundial"],["repúblicanos","republicanos"],["prohíbiciones","prohibiciones"],["folío","folio"],["dondé","donde"],["hicierón","hicieron"],["mandarón","mandaron"],["fué","fue"],["dió","dio"],["quiénes","quienes"]],
  items: [
    "Pero|Però|Pero nadie les explicó la verdad.",
    "pero|però|Querían volver, pero la guerra no terminaba.",
    "es|és|La guerra es la causa de su exilio.",
    "detrás|detràs|Dejaron detrás a toda su familia.",
    "intentará|intentarà|Mañana intentará escribir otra carta.",
    "humanitaria|humanitària|Fue una evacuación humanitaria.",
    "precaria|precària|La situación en el orfanato era precaria.",
    "económicamente|econòmicamente/economicamente|El país estaba arruinado económicamente.",
    "ideológicamente|ideologicamente/ideològicamente|Las familias estaban divididas ideológicamente.",
    "América|Àmerica/Amèrica/America|Algunos exiliados viajaron a América.",
    "Sudamérica|Sud Amèrica/Sudamerica|Otros se marcharon a Sudamérica.",
    "Norteamérica|Norte Amèrica/Norteamerica|Tenía parientes en Norteamérica.",
    "Rusia|Rússia/Rúsia/Rusía|Los niños llegaron a Rusia en barco.",
    "familia|família/familía|Cada niño echaba de menos a su familia.",
    "familias|famílias/familías|Las familias se despidieron en el puerto.",
    "Francia|Fráncia/França|Muchos republicanos huyeron a Francia.",
    "historia|història/hístoria|Su historia nos emocionó a todos.",
    "memoria|memòria|Guardaban aquel día en la memoria.",
    "Civil|Cívil|La Guerra Civil separó a muchas familias.",
    "Mundial|Múndial|Después estalló la Segunda Guerra Mundial.",
    "republicanos|repúblicanos|Los padres de muchos niños eran republicanos.",
    "prohibiciones|prohíbiciones|El régimen impuso muchas prohibiciones.",
    "folio|folío|Escribió la carta en un folio.",
    "donde|dondé|Volvieron al pueblo donde habían nacido.",
    "hicieron|hicierón|Los niños hicieron amigos en el orfanato.",
    "mandaron|mandarón|Los mandaron lejos para protegerlos.",
    "Llegaron|Llegarón|Llegaron a Leningrado en pleno verano.",
    "volvieron|volvierón|Muy pocos volvieron a España.",
    "dio|dió|Su madre le dio un abrazo antes de partir.",
    "fue|fué|Aquel viaje fue muy largo.",
    "vio|vió|Nunca más vio a su padre.",
    "fui|fuí|Yo también fui al puerto a despedirlos.",
    "huida|huída|La huida fue de noche.",
    "destruida|destruída|La ciudad quedó destruida por las bombas.",
    "construido|construído|El orfanato estaba construido junto a un río.",
    "examen|exámen|Mañana tenemos examen de Tristes armas.",
    "joven|jóven|Era demasiado joven para entenderlo.",
    "imagen|imágen|Guardaba una imagen de su madre.",
    "ti|tí|Esta carta es para ti.",
    "precario|precàrio/precário|Tenían un trabajo precario.",
    "Asturias|Astúrias|Muchos niños venían de Asturias.",
    "colegio|col·legio/colégio|Iban al colegio por la mañana."
  ],
  reglas: [
    ["¿Qué acento gráfico existe en castellano?", "Solo la tilde ´ (á, é, í, ó, ú)", ["La tilde ´ y el acento grave &#96;", "Solo el acento grave &#96;", "Depende de la vocal"], "El acento grave (&#96;) es catalán: en castellano es siempre falta."],
    ["¿Lleva tilde «es» (del verbo ser)?", "No, nunca", ["Sí, siempre: és", "Solo a principio de frase", "Solo en preguntas"], "Es un monosílabo sin tilde diacrítica."],
    ["¿Por qué «Rusia» no lleva tilde?", "Es llana acabada en vocal (Ru-sia)", ["Es aguda acabada en vocal", "Porque es nombre propio", "Porque es esdrújula"], "La i no es tónica: forma diptongo con la a."],
    ["¿Por qué «hicieron» no lleva tilde en la o?", "Es llana acabada en -n: la sílaba fuerte es -cie-", ["Porque es aguda", "Porque los pretéritos nunca llevan tilde", "Sí que la lleva: hicierón"], "hi-cie-ron: llana acabada en -n → sin tilde."],
    ["«dio», «fue», «vio», «fui»…", "No llevan tilde: son monosílabos", ["Llevan tilde porque son pretéritos", "Llevan tilde solo «dió» y «fué»", "Llevan tilde si van al final"], "Desde 1959 se escriben sin tilde."],
    ["Los adverbios en -mente…", "conservan la tilde del adjetivo, si la tiene", ["llevan siempre tilde en la e", "no llevan nunca tilde", "llevan dos tildes"], "económico → económicamente; rápido → rápidamente; lento → lentamente."],
    ["¿Cuál es la forma correcta?", "humanitaria", ["humanitària", "humanitária", "humanitaría"], "Llana acabada en vocal: sin tilde."],
    ["¿Llevan tilde «huida» y «destruida»?", "No: ui cuenta como diptongo", ["Sí: huída, destruída", "Solo «huída»", "Solo «destruída»"], "Igual que construido, incluido, jesuita."],
    ["¿Cuál de estas palabras lleva tilde en castellano?", "América", ["familia", "Francia", "historia"], "A-mé-ri-ca: esdrújula, con tilde aguda en la e."],
    ["¿Lleva tilde «examen»?", "No: es llana acabada en -n", ["Sí: exámen", "Sí: examén", "Solo en plural no"], "En plural sí: exámenes (esdrújula)."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "tilde", ic: "✍️", t: "Agudas, llanas y esdrújulas",
  teoria: `
<p>Muchas faltas de la clase son tildes que faltan en palabras de cada día: <b>lagrimas, politicos, huerfanos, periodicos, peliculas, facil, dificil, razon, tambien, alli, asi, algun, paises…</b></p>
<h4>Paso 1: busca la sílaba fuerte</h4>
<p>Dila en voz alta, como si llamaras a alguien: <i>la-GRI-mas? LA-gri-mas!</i></p>
<h4>Paso 2: aplica la regla</h4>
<table class="tt">
<tr><th>Tipo</th><th>Sílaba fuerte</th><th>Lleva tilde…</th><th>Ejemplos</th></tr>
<tr><td><b>Aguda</b></td><td>última</td><td>si acaba en <b>vocal, -n o -s</b></td><td>razón, también, allí, así, algún, detrás, país</td></tr>
<tr><td><b>Llana</b></td><td>penúltima</td><td>si <b>NO</b> acaba en vocal, -n o -s</td><td>fácil, difícil, túnel, lápiz, árbol, cárcel</td></tr>
<tr><td><b>Esdrújula</b></td><td>antepenúltima</td><td><b>siempre</b></td><td>lágrimas, políticos, huérfanos, periódicos, películas, código, épocas, ejército, México, régimen</td></tr>
</table>
<h4>Pretéritos agudos</h4>
<p>La 3.ª persona del pretérito indefinido de muchos verbos es aguda acabada en vocal: <b>lloró, volvió, quedó, sufrió, llegó, salió, murió</b>. Sin tilde cambia el tiempo verbal: <i>lloro</i> (presente) ≠ <i>lloró</i> (pasado).</p>
<h4>Plurales que ganan o pierden tilde</h4>
<p class="ej">país → <b>países</b> · joven → <b>jóvenes</b> · examen → <b>exámenes</b> · razón → <b>razones</b> · imagen → <b>imágenes</b></p>
<p class="ojo">⚠️ <b>España</b> no lleva tilde (Es-PA-ña, llana acabada en vocal). <b>papá</b> sí (aguda en vocal); <b>papa</b> sin tilde es el Papa o la patata.</p>`,
  reales: [["lagrimas","lágrimas"],["politicos","políticos"],["huerfanos","huérfanos"],["periodicos","periódicos"],["peliculas","películas"],["codigo","código"],["epocas","épocas"],["regimen","régimen"],["seria facil","sería fácil"],["dificil","difícil"],["tunel","túnel"],["razon","razón"],["ejercito","ejército"],["Mexico","México"],["paises","países"],["tambien","también"],["Alli","Allí"],["asi","así"],["algun","algún"],["quiza","quizá"],["muchisimos","muchísimos"],["lloro","lloró"],["volvio","volvió"],["quedo","quedó"],["sufrio","sufrió"],["papa","papá"]],
  items: [
    "lágrimas|lagrimas|Las madres despedían a sus hijos con lágrimas en los ojos.",
    "políticos|politicos|Los políticos discutían sobre la evacuación.",
    "huérfanos|huerfanos|Muchos niños se quedaron huérfanos.",
    "periódicos|periodicos|Los periódicos hablaban de los niños de la guerra.",
    "películas|peliculas|En Rusia veían películas soviéticas.",
    "código|codigo|Las cartas usaban un código secreto.",
    "épocas|epocas|Fueron épocas muy difíciles.",
    "régimen|regimen|El régimen de Franco duró casi cuarenta años.",
    "fácil|facil|No fue fácil adaptarse a otro país.",
    "difícil|dificil|Fue una decisión muy difícil para los padres.",
    "túnel|tunel|Se escondieron en un túnel durante el bombardeo.",
    "razón|razon|Nadie les explicó la razón del viaje.",
    "ejército|ejercito|El ejército alemán rodeó Leningrado.",
    "México|Mexico|Muchos exiliados se instalaron en México.",
    "países|paises|Los niños fueron enviados a varios países.",
    "país|pais|Cada país acogió a un grupo de niños.",
    "también|tambien|Sus hermanos también viajaron en el barco.",
    "Allí|Alli|Allí vivieron durante muchos años.",
    "Así|Asi|Así comenzó su nueva vida.",
    "algún|algun|Esperaban recibir noticias algún día.",
    "Quizá|Quiza|Quizá nunca vuelvan a verse.",
    "Muchísimos|Muchisimos|Muchísimos niños nunca regresaron.",
    "lloró|lloro|La niña lloró durante todo el viaje.",
    "volvió|volvio|Su hermano volvió a España en 1956.",
    "quedó|quedo|La casa quedó vacía después de la guerra.",
    "sufrió|sufrio|La ciudad sufrió un largo asedio.",
    "llegó|llego|El barco llegó a Leningrado en verano.",
    "salió|salio|El tren salió de madrugada.",
    "murió|murio|Su padre murió en el frente.",
    "papá|papa|El niño escribió una carta a su papá.",
    "Después|Despues|Después de la guerra, algunos volvieron.",
    "además|ademas|Pasaban frío y, además, hambre.",
    "Según|Segun|Según la carta, todos estaban bien.",
    "jóvenes|jovenes|Los jóvenes trabajaban en las fábricas.",
    "fábricas|fabricas|Muchos acabaron trabajando en fábricas.",
    "música|musica|La música les recordaba su tierra.",
    "último|ultimo|Fue el último barco que salió de Bilbao.",
    "número|numero|Cada niño llevaba un número en la ropa.",
    "lápiz|lapiz|Escribía las cartas con un lápiz.",
    "árboles|arboles|Jugaban entre los árboles del parque.",
    "teléfono|telefono|No había teléfono en el orfanato.",
    "rápidamente|rapidamente|Los niños aprendieron ruso rápidamente.",
    "médico|medico|Un médico revisaba a los niños cada semana.",
    "corazón|corazon|Se le encogió el corazón al ver el barco.",
    "canción|cancion|Cantaban una canción de su pueblo.",
    "estación|estacion|Esperaron el tren en la estación.",
    "despedirán|despediran|Mañana se despedirán en el puerto.",
    "estarán|estaran|¿Dónde estarán ahora sus padres?",
    "francés|frances|Uno de los maestros era francés.",
    "inglés|ingles|No sabían ni una palabra de inglés.",
    "Málaga|Malaga|Su familia era de Málaga.",
    "Bélgica|Belgica|Otros niños fueron a Bélgica.",
    "sábado|sabado|El sábado llegó una carta de España.",
    "miércoles|miercoles|El barco salió un miércoles.",
    "exámenes|examenes|Los exámenes del trimestre fueron difíciles.",
    "imágenes|imagenes|Las imágenes del bombardeo eran terribles.",
    "España|Espàña/Españá|Los niños salieron de España en barco.",
    "Leningrado|Leningrádo|El barco llegó a Leningrado."
  ],
  reglas: [
    ["¿Cómo se clasifica «huérfanos»?", "Esdrújula", ["Llana", "Aguda", "Monosílaba"], "huér-fa-nos: la sílaba fuerte es la antepenúltima. Las esdrújulas llevan siempre tilde."],
    ["¿Cómo se clasifica «difícil»?", "Llana acabada en -l", ["Aguda acabada en -l", "Esdrújula", "Llana acabada en vocal"], "di-FÍ-cil: llana que no acaba en vocal, -n ni -s → tilde."],
    ["¿Por qué lleva tilde «razón»?", "Es aguda acabada en -n", ["Es llana acabada en -n", "Es esdrújula", "Por la z"], "ra-ZÓN: aguda acabada en -n → tilde."],
    ["¿Cuándo llevan tilde las palabras agudas?", "Cuando acaban en vocal, -n o -s", ["Cuando acaban en consonante", "Siempre", "Nunca"], "café, razón, compás. Pero: reloj, papel, verdad (sin tilde)."],
    ["¿Cuándo llevan tilde las palabras llanas?", "Cuando NO acaban en vocal, -n o -s", ["Cuando acaban en vocal, -n o -s", "Siempre", "Nunca"], "fácil, lápiz, túnel, árbol. Pero: casa, examen, lunes (sin tilde)."],
    ["¿Cuándo llevan tilde las esdrújulas?", "Siempre", ["Nunca", "Solo si acaban en -s", "Solo en plural"], "lágrimas, políticos, código, épocas, ejército."],
    ["¿Qué diferencia hay entre «lloro» y «lloró»?", "lloro es presente (yo); lloró es pasado (él)", ["Ninguna, las dos son correctas", "lloró es más formal", "lloro es pasado; lloró, presente"], "La tilde cambia el tiempo verbal."],
    ["¿Lleva tilde «España»?", "No: es llana acabada en vocal", ["Sí, en la a final", "Sí, en la primera a", "Solo cuando va en mayúscula"], "Es-PA-ña: llana acabada en vocal."],
    ["«país» y «países»…", "llevan tilde los dos (hiato con í tónica)", ["solo lleva tilde «país»", "solo lleva tilde «países»", "no llevan tilde"], "pa-ís, pa-í-ses: la í tónica en hiato lleva tilde."],
    ["¿Cómo se clasifica «régimen»?", "Esdrújula", ["Llana acabada en -n", "Aguda acabada en -n", "Sobresdrújula"], "RÉ-gi-men: esdrújula, con tilde. En plural: regímenes (cambia la sílaba fuerte)."],
    ["¿Cuál de estas palabras está bien escrita?", "también", ["tambien", "tàmbien", "támbien"], "tam-BIÉN: aguda acabada en -n."],
    ["¿Por qué «joven» no lleva tilde y «jóvenes» sí?", "joven es llana en -n; jóvenes es esdrújula", ["Es un error de la RAE", "Los plurales siempre llevan tilde", "jóvenes es aguda"], "Al añadir una sílaba cambia el tipo de palabra."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "diac", ic: "❓", t: "Tilde diacrítica e interrogativos",
  teoria: `
<p>Hay palabras que se escriben igual pero significan cosas distintas: la tilde las distingue. En la clase: <b>el/él, mas/más, aun/aún, esta/está, como/cómo, quien/quién, donde/dónde…</b></p>
<table class="tt">
<tr><th>Con tilde</th><th>Sin tilde</th></tr>
<tr><td><b>él</b> (pronombre): <i>él viajó solo</i></td><td><b>el</b> (artículo): <i>el barco</i></td></tr>
<tr><td><b>más</b> (cantidad): <i>más de mil niños</i></td><td><b>mas</b> (= pero, muy raro): <i>quiso volver, mas no pudo</i></td></tr>
<tr><td><b>aún</b> (= todavía): <i>aún no ha llegado</i></td><td><b>aun</b> (= incluso): <i>aun así, siguió</i></td></tr>
<tr><td><b>sé</b> (saber, ser): <i>no sé nada</i></td><td><b>se</b> (pronombre): <i>se fue</i></td></tr>
<tr><td><b>sí</b> (afirmación, pronombre): <i>sí quiero · de por sí</i></td><td><b>si</b> (condición): <i>si vuelves…</i></td></tr>
<tr><td><b>tú</b> (pronombre): <i>tú lo sabes</i></td><td><b>tu</b> (posesivo): <i>tu madre</i></td></tr>
<tr><td><b>mí</b> (pronombre): <i>para mí</i></td><td><b>mi</b> (posesivo): <i>mi casa</i></td></tr>
<tr><td><b>dé</b> (dar), <b>té</b> (bebida)</td><td><b>de</b> (preposición), <b>te</b> (pronombre)</td></tr>
</table>
<h4>Interrogativos y exclamativos</h4>
<p><b>qué, quién, quiénes, cómo, dónde, cuándo, cuánto, cuál</b> llevan tilde cuando preguntan o exclaman, <b>también en preguntas indirectas</b> (sin signos):</p>
<p class="ej">¿Dónde están? · No sabían <b>dónde</b> estaban · Nadie les explicó <b>cómo</b> sería la vida allí · No sabemos <b>quién</b> dio la orden</p>
<p>Sin pregunta, van sin tilde: <i>el pueblo <b>donde</b> nacieron · trabajaba <b>como</b> maestra · fue su madre <b>quien</b> decidió · sabían <b>que</b> iban a sufrir</i>.</p>
<h4>Y «esta» / «está»</h4>
<p><b>está</b> es el verbo estar (aguda acabada en vocal): <i>la carta está aquí</i>. <b>esta</b> es demostrativo: <i>esta carta</i>.</p>
<p class="ojo">⚠️ Según la norma actual, <b>solo</b>, <b>este, ese, aquel</b> y <b>ti</b> no llevan tilde.</p>`,
  reales: [["el","él"],["Mas","Más"],["mas","más"],["aun","aún"],["esta","está"],["como","cómo"],["quien","quién"],["dónde","donde"],["dondé","donde"],["qué iban a morir","que iban a morir"],["quiénes","quienes"],["de por si","de por sí"]],
  items: [
    "Aún|Aun|Aún no ha llegado el autobús.",
    "Aun|Aún|Aun así, no me convence.",
    "aun|aún|Ni aun estudiando consiguió aprobar.",

    "él|el|Su hermano se quedó en España, pero él viajó a Rusia.",
    "Él|El|Él nunca olvidó aquel puerto.",
    "el|él|Perdió el billete antes de subir.",
    "más|mas|Los niños pasaron más de diez años en Rusia.",
    "Más|Mas|Más tarde llegó la Segunda Guerra Mundial.",
    "más|mas|Cada día había más niños en el orfanato.",
    "Aún|Aun|Aún no han recibido ninguna carta.",
    "Aun|Aún|Aun así, siguieron escribiendo a sus padres.",
    "sé|se|No sé cuándo volveremos a casa.",
    "se|sé|El barco se alejó del puerto.",
    "sí|si|Ella sí quería volver a España.",
    "sí|si|La situación ya era difícil de por sí.",
    "Si|Sí|Si termina la guerra, volveremos.",
    "Tú|Tu|Tú también viajaste en aquel barco, ¿verdad?",
    "tu|tú|Escribe a tu madre todas las semanas.",
    "mí|mi|Esa carta era para mí.",
    "Mi|Mí|Mi hermano se quedó en Bilbao.",
    "está|esta|La carta está encima de la mesa.",
    "Esta|Está|Esta carta llegó con dos meses de retraso.",
    "están|estan|Los niños están en una casa cerca de Moscú.",
    "qué|que|No sabían qué iba a pasar con ellos.",
    "que|qué|Sabían que iban a sufrir mucho.",
    "cómo|como|Nadie les explicó cómo sería la vida en Rusia.",
    "como|cómo|Trabajaba como maestra en la casa de niños.",
    "quién|quien|Nadie sabía quién había dado la orden.",
    "quien|quién|Fue su madre quien decidió enviarlo.",
    "quiénes|quienes|No sabemos quiénes eran sus padres.",
    "quienes|quiénes|Los maestros eran quienes cuidaban de los niños.",
    "dónde|donde|No sabían dónde estaban sus padres.",
    "donde|dónde|Volvieron al pueblo donde nacieron.",
    "Cuándo|Cuando|¿Cuándo terminará la guerra?",
    "cuándo|cuando|Nadie sabía cuándo volverían.",
    "cuánto|cuanto|No sé cuánto tiempo estuvieron allí.",
    "Qué|Que|¡Qué frío hacía en Leningrado!",
    "cuál|cual|Nadie les dijo cuál era su destino.",
    "té|te|Por la tarde les daban té con pan.",
    "te|té|Mañana te escribiré otra carta.",
    "dé|de|Espero que el director nos dé permiso.",
    "solo|sólo|Tenía solo siete años.",
    "este|éste|Nunca olvidaré este día.",
    "ti|tí|Siempre pienso en ti."
  ],
  reglas: [
    ["«Aún» lleva tilde cuando…", "equivale a «todavía»", ["equivale a «incluso»", "va al principio de la frase", "siempre"], "Aun (sin tilde) = incluso, hasta, aunque."],

    ["¿Cuándo lleva tilde «aun»?", "Cuando equivale a «todavía»", ["Cuando equivale a «incluso»", "Siempre", "Nunca"], "Aún no ha llegado (todavía). Aun así, siguió (incluso así)."],
    ["«mas» sin tilde significa…", "pero", ["más cantidad", "además", "nada: es siempre un error"], "Es una conjunción muy literaria. Lo normal es «más», con tilde."],
    ["«él» con tilde es…", "un pronombre personal", ["un artículo", "un adverbio", "una preposición"], "él viajó solo. El barco (artículo, sin tilde)."],
    ["En «No sabían dónde estaban», ¿por qué lleva tilde «dónde»?", "Es una pregunta indirecta", ["Porque va después de un verbo", "Porque es aguda", "No debería llevarla"], "Los interrogativos llevan tilde aunque no haya signos de interrogación."],
    ["En «el pueblo donde nacieron», «donde»…", "no lleva tilde: no pregunta nada", ["lleva tilde: dónde", "lleva tilde: dondé", "se escribe «adonde»"], "Es un adverbio relativo."],
    ["¿Qué diferencia hay entre «esta» y «está»?", "está es el verbo estar; esta es un demostrativo", ["Ninguna", "esta es el verbo; está, el demostrativo", "está solo se usa en preguntas"], "La carta está aquí. Esta carta es mía."],
    ["¿Lleva tilde «ti»?", "No, nunca", ["Sí, siempre", "Solo detrás de «para»", "Solo en preguntas"], "mí lleva tilde (para distinguirlo de mi), pero ti no tiene con qué confundirse."],
    ["«Sabían qué iban a morir» está…", "mal: «que» no pregunta nada", ["bien", "bien solo si es una pregunta", "mal: se escribe «qe»"], "Sabían que iban a morir: «que» es una conjunción."],
    ["¿Cuál es correcta?", "Fue su madre quien decidió enviarlo.", ["Fue su madre quién decidió enviarlo.", "Fue su madre quíen decidió enviarlo.", "Fue su madre qien decidió enviarlo."], "Aquí «quien» es relativo, no interrogativo."],
    ["En «de por sí», «sí»…", "lleva tilde: es un pronombre", ["no lleva tilde: es condicional", "se escribe «si» o «sí» indistintamente", "lleva tilde porque es afirmación"], "de por sí = en sí mismo. El pronombre sí lleva tilde (lo dijo para sí)."],
    ["¿Lleva tilde «solo» según la norma actual?", "No, aunque signifique «solamente»", ["Sí, cuando significa «solamente»", "Sí, siempre", "Solo a final de frase"], "La RAE (2010) recomienda escribirlo siempre sin tilde."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "junt", ic: "🔗", t: "Juntas o separadas: porque, sino, sobre todo…",
  teoria: `
<p>Errores de la clase: <b>porqué</b> por <i>porque</i>, <b>sinó</b> por <i>si no</i>, <b>sobretodo</b> por <i>sobre todo</i>, <b>a el</b> por <i>al</i>, <b>des de</b> por <i>desde</i>, <b>el fin y al cabo</b>…</p>
<h4>Los cuatro «porque»</h4>
<table class="tt">
<tr><td><b>porque</b></td><td>da la causa, responde</td><td><i>Lloraban <b>porque</b> echaban de menos a sus padres.</i></td></tr>
<tr><td><b>por qué</b></td><td>pregunta (directa o indirecta)</td><td><i>¿<b>Por qué</b> nos envían? · No sé <b>por qué</b> se fueron.</i></td></tr>
<tr><td><b>porqué</b></td><td>sustantivo = «el motivo», va con artículo</td><td><i>Nunca entendieron <b>el porqué</b> de aquello.</i></td></tr>
<tr><td><b>por que</b></td><td>preposición + que (= por el cual)</td><td><i>Esa es la razón <b>por que</b> lo hizo.</i> (poco frecuente)</td></tr>
</table>
<h4>sino / si no</h4>
<p><b>sino</b> (junto) contrapone después de una negación: <i>No fueron a Francia, <b>sino</b> a Rusia.</i><br><b>si no</b> (separado) = condición + negación: <i><b>Si no</b> hubiera estallado la guerra…</i> Truco: si puedes meter algo en medio (<i>si tú no</i>), va separado.</p>
<h4>Otras</h4>
<ul>
<li><b>sobre todo</b> (= especialmente). <i>sobretodo</i> junto es un abrigo.</li>
<li><b>a + el = al</b>; <b>de + el = del</b>: <i>se acercaron <b>al</b> barco, salieron <b>del</b> puerto</i>. (Excepto con nombres propios: <i>a El Salvador</i>.)</li>
<li><b>desde</b> (junto). <i>des de</i> es catalán.</li>
<li><b>a ver</b> (mirar): <i>fueron a ver el barco</i> ≠ <b>haber</b> (verbo): <i>debió de haber mil niños</i>.</li>
<li><b>al fin y al cabo</b>, <b>a pesar de</b>, <b>de repente</b>, <b>en serio</b>, <b>a menudo</b>: separados. <b>tampoco, también, enseguida</b>: juntos.</li>
</ul>`,
  reales: [["porqué","porque"],["porquè","porque"],["porqué","por qué"],["sinó","si no"],["sobretodo","sobre todo"],["a el","al"],["des de","desde"],["el fin y al cabo","al fin y al cabo"]],
  items: [
    "superbién|súper bien/super bien|Lo pasamos superbién en la excursión.",
    "anteayer|antesdeayer|Llegaron anteayer de Madrid.",
    "a sí mismo|asimismo/a si mismo|Se miró a sí mismo en el espejo.",
    "asimismo|a sí mismo/a si mismo|El director recordó asimismo las normas del centro.",

    "porque|porqué/por qué/porquè|Lloraban porque echaban de menos a sus padres.",
    "porque|porqué/por qué|Se fueron porque la ciudad era peligrosa.",
    "porque|porqué/por qué|No pudieron volver porque la frontera estaba cerrada.",
    "por qué|porque/porqué|Nadie les explicó por qué tenían que marcharse.",
    "Por qué|Porqué/Porque|¿Por qué nos envían tan lejos?",
    "por qué|porque/porqué|Todavía no entiendo por qué lo hicieron.",
    "porqué|por qué/porque|Nunca entendieron el porqué de aquella decisión.",
    "sino|si no/sinó|No viajaron a Francia, sino a Rusia.",
    "sino|si no/sinó|No era un viaje de vacaciones, sino una huida.",
    "Si no|Sino/Sinó|Si no hubiera estallado la guerra, se habrían quedado en casa.",
    "si no|sino/sinó|Los padres temían que, si no se iban, morirían en los bombardeos.",
    "sobre todo|sobretodo|Echaban de menos, sobre todo, a sus madres.",
    "sobre todo|sobretodo|Recordaban sobre todo el olor del mar.",
    "a ver|haber/aver|Fueron al puerto a ver salir el barco.",
    "haber|a ver/aver/haver|Debió de haber más de mil niños en el barco.",
    "A ver|Haber|A ver si este año llegan noticias.",
    "al|a el|Los niños se acercaron al barco con miedo.",
    "al|a el|Llegaron al puerto de madrugada.",
    "del|de el|Salieron del puerto de Santurce.",
    "del|de el/de l'|Volvieron del extranjero muchos años después.",
    "Desde|Des de|Desde Rusia escribían cartas a sus familias.",
    "desde|des de|Estuvieron allí desde 1937 hasta 1956.",
    "Al fin y al cabo|El fin y al cabo/Al fin i al cabo|Al fin y al cabo, eran solo niños.",
    "A pesar|Apesar|A pesar del frío, salían a jugar.",
    "de repente|derepente|Sonaron las sirenas de repente.",
    "en serio|enserio|Al principio nadie se tomó en serio la guerra.",
    "a menudo|amenudo|Escribían a sus padres a menudo.",
    "Tampoco|Tan poco|Tampoco sabían hablar ruso.",
    "también|tan bien|Ella también lloraba.",
    "enseguida|en seguida/ensegida|Los niños hicieron amigos enseguida.",
    "o sea|osea|Eran niños de la guerra, o sea, refugiados.",
    "a veces|aveces|Por la noche, a veces, soñaban con su casa.",
    "De pronto|Depronto|De pronto, el barco empezó a moverse."
  ],
  reglas: [
    ["«Superbién» se escribe…", "junto y con tilde: superbién", ["separado: súper bien", "separado: super bien", "junto y sin tilde: superbien"], "El prefijo super- va unido; superbién es aguda acabada en -n."],
    ["¿Qué forma es incorrecta?", "antesdeayer", ["anteayer", "antes de ayer", "antier"], "Anteayer, antes de ayer y antier son correctas."],

    ["«porque» (junto y sin tilde) sirve para…", "dar una causa o responder", ["preguntar", "nombrar el motivo con artículo", "nada: es siempre un error"], "Lloraban porque echaban de menos a sus padres."],
    ["«por qué» (separado y con tilde) sirve para…", "preguntar, también de forma indirecta", ["dar una causa", "nombrar el motivo", "unir dos oraciones"], "¿Por qué nos envían? No sé por qué se fueron."],
    ["«el porqué» es…", "un sustantivo que significa «el motivo»", ["una pregunta", "un error", "una conjunción causal"], "Va con artículo: el porqué de la guerra."],
    ["¿Cuál es correcta?", "No fueron a Francia, sino a Rusia.", ["No fueron a Francia, si no a Rusia.", "No fueron a Francia, sinó a Rusia.", "No fueron a Francia, sino que a Rusia."], "Tras una negación, para contraponer: sino."],
    ["¿Cuál es correcta?", "Si no hubiera guerra, se quedarían.", ["Sino hubiera guerra, se quedarían.", "Sinó hubiera guerra, se quedarían.", "Si nó hubiera guerra, se quedarían."], "Condición + negación: si no (se puede decir «si tú no…»)."],
    ["«sobretodo» (junto) es…", "un abrigo que se pone encima de la ropa", ["la forma correcta de «especialmente»", "un adverbio de tiempo", "una forma catalana"], "Para decir «especialmente», sobre todo (separado)."],
    ["¿Cómo se escribe «a + el»?", "al", ["a el", "a l'", "a'l"], "Se contrae siempre, salvo con nombres propios que llevan El (a El Salvador)."],
    ["«des de» en castellano…", "es incorrecto: se escribe «desde»", ["es correcto", "se usa con fechas", "se usa con lugares"], "«Des de» es la forma catalana."],
    ["¿Cuál es correcta?", "Fueron al puerto a ver el barco.", ["Fueron al puerto haber el barco.", "Fueron al puerto aver el barco.", "Fueron al puerto a haber el barco."], "a ver = ir a mirar. Haber es un verbo (puede haber, va a haber)."],
    ["¿Cuál es la expresión correcta?", "al fin y al cabo", ["el fin y al cabo", "al fin y el cabo", "a fin y al cabo"], "Significa «en definitiva»."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "bv", ic: "🅱️", t: "B y V",
  teoria: `
<p>Muchísimos errores de la clase vienen del catalán: <b>llegavan, compravan, traficavan, estava, enviava, cobravan, sonavan, dejavan…</b> y también <b>tubo, tubieron, estubiera, ivan, havia, govierno, devido, volber, sobrebibir</b>.</p>
<h4>1. El imperfecto en -aba va con B (siempre)</h4>
<p>En catalán es <i>arribaven</i>, <i>estava</i>; en castellano, <b>-aba, -abas, -aba, -ábamos, -abais, -aban</b>:</p>
<p class="ej">llegaban · compraban · estaba · enviaba · cobraban · sonaban · quedaban · dejaban · ayudaba · revisaban</p>
<p>Y el verbo <b>ir</b>: <b>iba, ibas, iba, íbamos, ibais, iban</b> (con b y sin h).</p>
<h4>2. Tuve, estuve, anduve: con V</h4>
<p>Los pretéritos en <b>-uve</b> y sus derivados llevan v: <b>tuvo, tuvieron, estuvo, estuviera, anduvo, anduviese</b>. (<i>tubo</i> con b es un objeto: un tubo de pasta.)</p>
<h4>3. Más reglas útiles</h4>
<ul>
<li><b>haber</b> y todas sus formas, con b: <i>había, habría, hubo, hubiera</i> (en catalán, <i>haver</i>).</li>
<li>Después de <b>m</b>, siempre <b>b</b>: <i>cambiar, cambio, también, hombre</i> (nunca <i>canviar</i>).</li>
<li>Después de <b>n</b>, <b>v</b>: <i>enviar, invierno, convencer</i>.</li>
<li>Verbos en <b>-bir</b>, con b (<i>escribir, recibir, prohibir</i>), menos <b>hervir, servir, vivir</b> (y <i>sobrevivir</i>).</li>
<li>Palabras con <b>bu-, bur-, bus-</b>: <i>buscar, burla</i>.</li>
</ul>
<h4>4. Palabras que cambian respecto al catalán</h4>
<p class="ej">govern → <b>gobierno</b> · deure → <b>deber, debido</b> · tornar → <b>volver</b> · haver → <b>haber</b> · bàndol → <b>bando</b> · ballet → <b>ballet</b> (dos l)</p>
<p class="ojo">⚠️ <b>rebelarse</b> (sublevarse, de «rebelde») ≠ <b>revelar</b> (descubrir un secreto, una foto).</p>`,
  reales: [["llegavan","llegaban"],["traficavan","traficaban"],["compravan","compraban"],["passavan","pasaban"],["encarcelavan","encarcelaban"],["enviava","enviaba"],["quedavan","quedaban"],["estava","estaba"],["quedava","quedaba"],["revisavan","revisaban"],["sonavan","sonaban"],["ayudava","ayudaba"],["imitava","imitaba"],["cobravan","cobraban"],["dejavan","dejaban"],["ensenyava","enseñaba"],["llebaban","llevaban"],["tubo","tuvo"],["tubieron","tuvieron"],["estubiera","estuviera"],["ivan","iban"],["Hiban","Iban"],["havia","había"],["haver","haber"],["devido","debido"],["sobrebibir","sobrevivir"],["volber","volver"],["govierno","gobierno"],["vandos","bandos"],["contravado","contrabando"],["debastadora","devastadora"],["balet","ballet"],["obtaban","optaban"],["revelarse","rebelarse"]],
  items: [
    "llegaban|llegavan|Los niños llegaban a Leningrado agotados.",
    "compraban|compravan|En el mercado negro compraban pan muy caro.",
    "traficaban|traficavan|Algunos traficaban con comida y tabaco.",
    "cobraban|cobravan|Los obreros cobraban muy poco.",
    "Encarcelaban|Encarcelavan|Encarcelaban a quienes criticaban al régimen.",
    "dejaban|dejavan|No les dejaban salir del recinto.",
    "Quedaban|Quedavan|Quedaban pocos días para la partida.",
    "sonaban|sonavan|Por la noche sonaban las sirenas.",
    "revisaban|revisavan|Los censores revisaban todas las cartas.",
    "ayudaba|ayudava|La maestra ayudaba a los más pequeños.",
    "imitaba|imitava|El niño imitaba el acento ruso.",
    "enviaba|enviava|La madre enviaba paquetes cada mes.",
    "estaba|estava|Todo el país estaba en guerra.",
    "quedaba|quedava|No quedaba nadie en el pueblo.",
    "Pasaban|Passavan/Pasavan|Pasaban el invierno junto a la estufa.",
    "esperaban|esperavan|Los padres esperaban noticias cada día.",
    "jugaban|jugavan|En el patio jugaban a la pelota.",
    "cantaban|cantavan|Por las noches cantaban canciones de su tierra.",
    "lloraban|lloravan|Los más pequeños lloraban por las noches.",
    "trabajaban|trabajavan|Sus padres trabajaban en una fábrica.",
    "hablaban|hablavan|Entre ellos hablaban en español.",
    "contaban|contavan|Los mayores contaban historias de miedo.",
    "Pensaban|Pensavan|Pensaban en sus familias a todas horas.",
    "optaban|obtaban/optavan|Muchos optaban por el exilio.",
    "enseñaba|ensenyava/enseñava|La maestra les enseñaba a leer en ruso.",
    "tuvo|tubo|Su hermana tuvo que quedarse en Bilbao.",
    "Tuvieron|Tubieron|Tuvieron que aprender un idioma nuevo.",
    "estuviera|estubiera|Su madre deseaba que estuviera a salvo.",
    "Estuvieron|Estubieron|Estuvieron en Rusia casi veinte años.",
    "Anduvo|Andubo/Andó|Anduvo kilómetros por la nieve.",
    "iban|ivan/hiban|Los niños iban a la escuela cada mañana.",
    "Iban|Ivan/Hiban|Iban vestidos con ropa de abrigo.",
    "íbamos|ívamos/ibamos|Cada domingo íbamos al río.",
    "había|havia|Allí había niños de toda España.",
    "haber|haver|Podría haber sido mucho peor.",
    "hubiera|huviera/hubiéra|Si hubiera paz, volverían enseguida.",
    "Debido|Devido|Debido a la guerra, tuvieron que huir.",
    "debían|devían|Los mayores debían cuidar de los pequeños.",
    "sobrevivir|sobrebibir/sobrevibir|Tuvieron que luchar para sobrevivir.",
    "volver|volber/bolver|Todos soñaban con volver a casa.",
    "gobierno|govierno|El gobierno de la República organizó la evacuación.",
    "bandos|vandos|Los dos bandos se enfrentaron durante tres años.",
    "contrabando|contravando/contravado|Había mucho contrabando de tabaco.",
    "Llevaban|Llebaban/Llevavan|Llevaban una maleta y una etiqueta con su nombre.",
    "devastadora|debastadora|Fue una guerra devastadora.",
    "ballet|balet/vallet|Vieron un espectáculo de ballet en Moscú.",
    "escribir|escrivir|Les costaba escribir en ruso.",
    "recibir|recivir|Esperaban recibir carta de sus padres.",
    "prohibido|proivido/prohivido|Estaba prohibido hablar de política.",
    "vivir|bibir|Tuvieron que vivir lejos de casa.",
    "invierno|imvierno/inbierno|El invierno en Rusia era muy duro.",
    "enviar|embiar/enbiar|Decidieron enviar a los niños al extranjero.",
    "cambio|canvio|Nada volvió a ser igual después de aquel cambio.",
    "también|tanbién/tamvién|Su prima también viajó con ellos.",
    "buscar|vuscar|Salieron a buscar comida.",
    "rebelarse|revelarse|Los presos decidieron rebelarse contra los guardias.",
    "revelar|rebelar|Nunca quiso revelar su secreto.",
    "nerviosos|nerbiosos|Todos estaban nerviosos antes de subir al barco."
  ],
  reglas: [
    ["¿Cómo se escribe el pretérito imperfecto de «llegar» (ellos)?", "llegaban", ["llegavan", "llegában", "llegaban´"], "Los imperfectos en -aba se escriben siempre con b."],
    ["¿Por qué en catalán se escribe «arribaven» y en castellano «llegaban»?", "Porque en castellano la terminación del imperfecto es -aba", ["Porque en castellano no existe la v", "Es una excepción de este verbo", "No es así: en castellano también es -ava"], "La v catalana del imperfecto es una de las interferencias más frecuentes."],
    ["¿Qué diferencia hay entre «tubo» y «tuvo»?", "tuvo es del verbo tener; tubo es un objeto", ["Ninguna, son lo mismo", "tubo es del verbo tener", "tuvo es un objeto"], "Su hermana tuvo que quedarse. Un tubo de pasta de dientes."],
    ["¿Cómo se escribe el pasado de «ir» (ellos)?", "iban", ["ivan", "hiban", "íban"], "iba, ibas, iba, íbamos, ibais, iban: con b, sin h y sin tilde (salvo íbamos)."],
    ["Después de la letra m…", "siempre se escribe b", ["siempre se escribe v", "puede ir b o v", "nunca va ninguna de las dos"], "cambiar, también, hombre. Por eso «canviar» es doble falta."],
    ["Después de la letra n…", "se escribe v", ["se escribe b", "se escribe m", "se dobla la n"], "enviar, invierno, convencer, invitar."],
    ["Los verbos acabados en -bir se escriben con b, excepto…", "hervir, servir y vivir", ["escribir, recibir y prohibir", "subir, sobrevivir y percibir", "ninguno"], "Sobrevivir sigue a vivir: con v."],
    ["¿Cómo se escribe el equivalente de «govern»?", "gobierno", ["govierno", "goviérno", "gobiérno"], "En castellano, con b."],
    ["¿Qué significa «rebelarse»?", "Sublevarse, enfrentarse a una autoridad", ["Descubrir un secreto", "Revelar una foto", "Volver a ver"], "rebelarse (de rebelde) ≠ revelar (descubrir)."],
    ["¿Cuál es correcta?", "Debido a la guerra, tuvieron que huir.", ["Devido a la guerra, tubieron que huir.", "Debido a la guerra, tubieron que huir.", "Devido a la guerra, tuvieron que huir."], "deber/debido con b; tuvieron con v."],
    ["«haber» y «había»…", "se escriben con b, como todas las formas del verbo", ["se escriben con v, como en catalán", "llevan b o v según la persona", "se escriben sin h"], "haber, había, hubo, habrá, hubiera: siempre h y b."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "h", ic: "🔇", t: "La H",
  teoria: `
<p>En la clase: <b>echo</b> por <i>hecho</i>, <b>hechaban</b> por <i>echaban</i>, <b>hiban</b> por <i>iban</i>, <b>horfanato</b> por <i>orfanato</i>, <b>vida echa</b> por <i>vida hecha</i>.</p>
<h4>hacer / echar: la pareja más traicionera</h4>
<table class="tt">
<tr><td><b>hecho, hecha</b> (de <b>hacer</b>, con h)</td><td><i>Ya han <b>hecho</b> las maletas. · Tenían su vida <b>hecha</b>. · Es un <b>hecho</b> histórico.</i></td></tr>
<tr><td><b>echo, echa, echaban</b> (de <b>echar</b>, sin h)</td><td><i>Siempre <b>echo</b> de menos mi pueblo. · <b>Echaban</b> de menos a sus padres. · Su madre <b>echa</b> la carta al buzón.</i></td></tr>
</table>
<p>Truco: si puedes cambiarlo por <i>hacer</i> (he hecho → he hacido ✗ pero suena a «hacer»), va con h. «Echar de menos» es siempre <b>sin h</b>.</p>
<h4>Más reglas</h4>
<ul>
<li>Todas las formas de <b>haber, hacer, hablar, hallar, habitar</b> llevan h: <i>hubo, hicieron, hablaba</i>.</li>
<li>Las palabras que empiezan por <b>hie-, hue-, hui-</b> llevan h: <i>hielo, huevo, huérfano, huida, hueso</i>. Pero sus familiares sin <i>ue</i> la pierden: <b>orfanato, orfandad</b>, óvalo, oquedad.</li>
<li><b>ir</b> no tiene h en ninguna forma: <i>iba, iban, íbamos</i>.</li>
</ul>
<h4>hay / ahí / ay · ha / a</h4>
<p><b>hay</b> (haber): <i>hay una foto</i> · <b>ahí</b> (lugar): <i>ahí está</i> · <b>ay</b> (queja): <i>¡ay, qué frío!</i><br>
<b>ha</b> (haber + participio): <i>ha llegado</i> · <b>a</b> (preposición): <i>fueron a Rusia</i>.</p>`,
  reales: [["echo","hecho"],["vida echa","vida hecha"],["hechaban","echaban"],["Hiban","Iban"],["hiban","iban"],["horfanato","orfanato"],["hi ha que","ya que"]],
  items: [
    "hecho|echo|Ya han hecho las maletas.",
    "hecho|echo|Fue un hecho histórico que nadie olvidará.",
    "hecho|echo|¿Qué habéis hecho con las cartas?",
    "hecha|echa|Tenían su vida hecha en Rusia.",
    "hechos|echos|Los hechos ocurrieron en 1937.",
    "Echaban|Hechaban|Echaban de menos a sus padres.",
    "echo|hecho|Siempre echo de menos mi pueblo.",
    "echa|hecha|Su madre echa la carta al buzón.",
    "echaron|hecharon|Los echaron de su casa durante la guerra.",
    "echar|hechar|Tuvieron que echar una mano en la cocina.",
    "iban|hiban|Los niños iban en silencio.",
    "orfanato|horfanato|Vivieron en un orfanato cerca de Moscú.",
    "huérfano|uérfano/huerfano|Se quedó huérfano a los diez años.",
    "Hubo|Ubo|Hubo un bombardeo esa noche.",
    "ha|a|Su hermano ha llegado esta mañana.",
    "a|ha|Los niños fueron a Rusia en barco.",
    "hay|ay/ahí|En la carta hay una foto de su madre.",
    "Ahí|Hay/Ay|Ahí estaba su hermano, esperándolo.",
    "Ay|Hay/Ahí|«¡Ay, qué frío!», gritó la niña.",
    "Hacían|Acían|Hacían cola para conseguir pan.",
    "hablar|ablar|Les prohibieron hablar en catalán.",
    "hielo|yelo/ielo|El río estaba cubierto de hielo.",
    "huida|uida|La huida duró tres días.",
    "huellas|uellas/hüellas|Se veían sus huellas en la nieve.",
    "ahora|aora|¿Dónde están ahora?",
    "hermanos|ermanos|Separaron a los hermanos en distintas casas.",
    "hambre|ambre|Pasaron mucha hambre durante el asedio.",
    "historia|istoria|Es una historia muy triste.",
    "hospital|ospital|Llevaron a los heridos al hospital.",
    "hasta|asta|Viajaron hasta Leningrado.",
    "habitación|abitación|Compartían habitación con otros diez niños.",
    "Hoy|Oy|Hoy sabemos mucho más de aquella evacuación.",
    "había|abía|No había comida para todos.",
    "hijos|ijos|Los padres querían proteger a sus hijos.",
    "hombres|ombres|Los hombres se fueron al frente.",
    "humo|umo|El humo de las bombas cubría la ciudad.",
    "deshecho|desecho|Tenía el corazón deshecho.",
    "prohibido|proibido|Estaba prohibido salir de noche.",
    "ya que|hi ha que/hay que|No podían volver, ya que la guerra continuaba."
  ],
  reglas: [
    ["¿Qué verbo es «hecho» (con h)?", "hacer", ["echar", "haber", "ir"], "He hecho, ha hecho, hecho histórico."],
    ["¿Cómo se escribe «echar de menos»?", "Sin h: echo, echaba, echaban de menos", ["Con h: hecho de menos", "Con h solo en pasado", "Depende de la persona"], "Echar no tiene h en ninguna forma."],
    ["¿Cuál es correcta?", "Tenían su vida hecha en Rusia.", ["Tenían su vida echa en Rusia.", "Tenían su vida hechá en Rusia.", "Tenían su vida echá en Rusia."], "hecha = participio de hacer."],
    ["¿Por qué «huérfano» lleva h y «orfanato» no?", "Las palabras que empiezan por hue- llevan h; sin el diptongo ue, no", ["Es un error de la RAE", "orfanato también lleva h", "huérfano no lleva h"], "huérfano / orfanato, orfandad. Igual: hueso / óseo, huevo / óvalo."],
    ["¿Lleva h alguna forma del verbo «ir»?", "No, ninguna", ["Sí, iban se escribe hiban", "Solo el pasado", "Solo el subjuntivo"], "iba, iban, íbamos, fueron: sin h."],
    ["En «Su hermano ___ llegado», ¿qué va?", "ha", ["a", "ah", "há"], "Es el verbo haber: ha llegado."],
    ["En «Fueron ___ Rusia», ¿qué va?", "a", ["ha", "ah", "há"], "Es la preposición a."],
    ["¿Cuál indica lugar?", "ahí", ["hay", "ay", "ahy"], "ahí = en ese lugar. hay = verbo haber. ay = exclamación."],
    ["«Hi ha que» en un texto en castellano…", "es un catalanismo: se escribe «ya que» (causa) o «hay que» (obligación)", ["es correcto", "solo se usa en preguntas", "significa «ahí»"], "No podían volver, ya que la guerra continuaba. Hay que estudiar."],
    ["¿Cuál es correcta?", "Echaban de menos a sus padres.", ["Hechaban de menos a sus padres.", "Echavan de menos a sus padres.", "Hechavan de menos a sus padres."], "echar: sin h; imperfecto en -aba: con b."]
  ]
}
);
