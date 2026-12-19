// =============================================================================
// Taller de ortografía (4.º ESO) · Banco de ejercicios, parte 2 (unidades 8-14 y textos)
// =============================================================================
window.ORTO = window.ORTO || { unidades: [], textos: [] };
ORTO.unidades.push(
// ---------------------------------------------------------------------------
{
  id: "gj", ic: "🔠", t: "G/J y X/S",
  teoria: `
<p>En la clase: <b>extranjero</b> escrito como <i>estranjero, extrangera</i>; <b>mensage</b>, <b>acojían</b>, <b>estrapelo</b>…</p>
<h4>G o J</h4>
<ul>
<li>Las palabras acabadas en <b>-aje</b> se escriben con <b>j</b>: <i>mensaje, viaje, equipaje, personaje, aprendizaje, homenaje</i>. (En catalán: <i>missatge, viatge</i>.)</li>
<li><b>extranjero, extranjera</b> van con <b>j</b> (en catalán, <i>estranger</i>, con g).</li>
<li>Los verbos en <b>-ger, -gir</b> se escriben con <b>g</b> ante e, i: <i>acoger → acogían, elegir → elegiría, recoger, proteger, dirigir</i>. Ante a, o cambian a <b>j</b> para mantener el sonido: <i>acojo, acoja, elijo, protejo</i>.</li>
<li>Los verbos que no tienen g ni j en el infinitivo y la toman en el pasado, con <b>j</b>: <i>decir → dijeron, traer → trajeron, conducir → condujeron</i>.</li>
</ul>
<h4>X o S</h4>
<ul>
<li>El prefijo <b>ex-</b> (fuera de, que fue) va con x: <i>extranjero, exiliado, exilio, extraño, explicar, expulsar, extremo, excursión</i>.</li>
<li><b>estraperlo</b> (el mercado negro de la posguerra) va con <b>s</b> y con <b>r</b> en «-per-»: es-tra-per-lo.</li>
<li>Delante de consonante, cuidado: <i>escasez, espalda, estación, esperar</i> van con s; <i>explicar, exterior, extremo</i>, con x.</li>
</ul>
<p class="ojo">⚠️ El grupo <b>xtr</b> de <i>extranjero</i> no tiene nada que ver con el catalán <i>estranger</i>: <b>ex-tran-je-ro</b>, con x y con j.</p>`,
  reales: [["estranjero","extranjero"],["de l'extranjero","del extranjero"],["extrangera","extranjera"],["mensage","mensaje"],["acojían","acogían"],["estrapelo","estraperlo"],["eligiría","elegiría"]],
  items: [
    "extranjero|estranjero/extrangero/estrangero|Vivieron muchos años en el extranjero.",
    "extranjera|extrangera/estranjera|Aprendieron una lengua extranjera.",
    "extranjeros|extrangeros/estranjeros|Los extranjeros necesitaban un permiso especial.",
    "mensaje|mensage/missatge|Recibieron un mensaje de la Cruz Roja.",
    "viaje|viage|El viaje en barco duró varios días.",
    "equipaje|equipage|Su único equipaje era una maleta.",
    "personaje|personage|La protagonista es un personaje inolvidable.",
    "aprendizaje|aprendizage|El aprendizaje del ruso fue muy rápido.",
    "homenaje|homenage|Hicieron un homenaje a los niños de la guerra.",
    "paisaje|paisage|El paisaje nevado les parecía de cuento.",
    "acogían|acojían/acogian|Las familias rusas acogían a los niños.",
    "acogida|acojida|La acogida en Leningrado fue muy calurosa.",
    "recogían|recojían|Los voluntarios recogían ropa para los niños.",
    "protegía|protejía|La maestra protegía a los más pequeños.",
    "elegir|elejir|No pudieron elegir su destino.",
    "elegiría|eligiría/elejiría|Nadie elegiría vivir lejos de su familia.",
    "dirigía|dirijía|Un médico dirigía la casa de niños.",
    "acojo|acogo|Yo acojo a mi prima en casa.",
    "dijeron|digeron/dijieron|Les dijeron que sería un viaje corto.",
    "trajeron|trageron/trajieron|Les trajeron ropa de abrigo.",
    "condujeron|condugeron/conducieron|Los condujeron hasta la estación.",
    "exilio|esilio|Muchos republicanos marcharon al exilio.",
    "exiliados|esiliados|Los exiliados formaron una comunidad en México.",
    "estraperlo|estrapelo/extraperlo|El estraperlo era el mercado negro de la posguerra.",
    "explicar|esplicar|Nadie supo explicar aquella decisión.",
    "extraño|estraño|Todo les parecía extraño.",
    "expulsados|espulsados|Algunos fueron expulsados del país.",
    "extremo|estremo|El frío era extremo.",
    "excursión|escursión/excursion|Un día hicieron una excursión al bosque.",
    "experiencia|esperiencia|Fue una experiencia que les marcó para siempre.",
    "exterior|esterior|Las cartas no llegaban del exterior.",
    "escasez|excasez|Había escasez de comida y de ropa.",
    "espalda|expalda|Cargaban la maleta a la espalda.",
    "Esperaban|Experaban|Esperaban el barco en el muelle.",
    "gente|jente|La gente salía a la calle a recibirlos.",
    "jefe|gefe|El jefe de la expedición era un maestro.",
    "Generalmente|Jeneralmente|Generalmente comían sopa y pan.",
    "mujeres|mugeres|Las mujeres trabajaban en las fábricas.",
    "ejército|egército|El ejército avanzaba hacia la ciudad.",
    "lejos|legos|Sus padres estaban muy lejos.",
    "ojos|ogos|Tenía los ojos llenos de lágrimas.",
    "imagen|imajen|Guardaba una imagen de su pueblo.",
    "religión|relijión|En la URSS no se enseñaba religión.",
    "geografía|jeografía/geografia|En clase estudiaban geografía rusa."
  ],
  reglas: [
    ["Las palabras acabadas en -aje se escriben…", "con j: mensaje, viaje", ["con g: mensage, viage", "con tg: missatge", "con g o j indistintamente"], "En catalán acaban en -atge; en castellano, en -aje."],
    ["¿Cómo se escribe correctamente?", "extranjero", ["estranjero", "extrangero", "estrangero"], "Con x (prefijo ex-) y con j."],
    ["«acoger» en imperfecto (ellos) es…", "acogían", ["acojían", "acogian", "acoxían"], "Ante e, i se mantiene la g del infinitivo; ante a, o, j (acojo)."],
    ["¿Por qué «acojo» se escribe con j?", "Porque ante o la g sonaría como en «gato»", ["Es una excepción sin explicación", "Es incorrecto: se escribe acogo", "Por influencia del catalán"], "Para mantener el sonido /j/ ante a, o, u se usa j: acojo, protejo, elijo."],
    ["¿Cómo se escribe el pasado de «decir» (ellos)?", "dijeron", ["dijieron", "digeron", "decieron"], "Los verbos que toman j en el pasado no añaden i: dijeron, trajeron, condujeron."],
    ["¿Cuál es la forma correcta?", "estraperlo", ["estrapelo", "extraperlo", "estrapelo´"], "es-tra-per-lo: con s y con «per»."],
    ["El prefijo ex- de «exiliado» significa…", "fuera de", ["sin", "muy", "contra"], "ex- se escribe con x: exilio, exterior, expulsar, extranjero."],
    ["¿Cuál está bien escrita?", "escasez", ["excasez", "escassez", "escaced"], "es-ca-sez: con s, una sola s y z final."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "cat", ic: "🧭", t: "Letras y palabras del catalán",
  teoria: `
<p>Cuando pensamos en catalán y escribimos en castellano se cuelan letras y palabras que no existen: <b>quando, qual, qualquier, quantas, quatro, quinze, feliçes, ensenyava, passar, possible, canviado, intercanviar, l'idioma, de l'extranjero, Catalunya, majoria, i, esclatan, afusilados…</b></p>
<h4>1. Letras que el castellano no tiene (o usa distinto)</h4>
<table class="tt">
<tr><th>Catalán</th><th>Castellano</th><th>Ejemplos</th></tr>
<tr><td><b>qua, quo</b></td><td><b>cua, cuo</b></td><td>quando → <b>cuando</b> · qual → <b>cual</b> · quatre → <b>cuatro</b> · qualsevol → <b>cualquier</b></td></tr>
<tr><td><b>ç</b></td><td><b>z / c</b></td><td>feliços → <b>felices</b> · raó → <b>razón</b></td></tr>
<tr><td><b>ny</b></td><td><b>ñ</b></td><td>ensenyar → <b>enseñar</b> · Espanya → <b>España</b> · any → <b>año</b></td></tr>
<tr><td><b>ss</b></td><td><b>s</b> (nunca doble)</td><td>passar → <b>pasar</b> · possible → <b>posible</b> · escassetat → <b>escasez</b></td></tr>
<tr><td><b>nv</b></td><td><b>mb</b></td><td>canviar → <b>cambiar</b> · intercanviar → <b>intercambiar</b></td></tr>
<tr><td><b>z</b> en quinze</td><td><b>c</b> ante e, i</td><td>quinze → <b>quince</b> · doce, trece, catorce, quince</td></tr>
<tr><td><b>l'</b> (apóstrofo)</td><td>no existe</td><td>l'idioma → <b>el idioma</b> · de l'extranjero → <b>del extranjero</b></td></tr>
<tr><td><b>i</b></td><td><b>y</b></td><td>niños <b>y</b> niñas</td></tr>
<tr><td><b>j</b> en majoria</td><td><b>y</b></td><td>majoria → <b>mayoría</b></td></tr>
</table>
<h4>2. Palabras catalanas disfrazadas</h4>
<p class="ej">esclatar → <b>estallar</b> · afusellar → <b>fusilar</b> · en arribar → <b>al llegar</b> · hi haurà → <b>habrá</b> · ja que → <b>ya que</b> · Catalunya → <b>Cataluña</b> (en un texto en castellano) · retrobar-se → <b>reencontrarse</b></p>
<p class="ojo">⚠️ La <b>ç</b>, la <b>l·l</b>, la <b>ny</b> y la <b>ss</b> no existen en castellano. Si las escribes, es falta seguro.</p>`,
  reales: [["Quando","Cuando"],["quando","cuando"],["qual","cual"],["qualquier","cualquier"],["quantas","cuántas"],["quatro","cuatro"],["quinze","quince"],["feliçes","felices"],["passar","pasar"],["passaba","pasaba"],["possible","posible"],["ensenyava","enseñaba"],["canviado","cambiado"],["canvio","cambio"],["intercanviar","intercambiar"],["escassedad","escasez"],["escacedaz","escasez"],["l'idioma","el idioma"],["de l'extranjero","del extranjero"],["Catalunya","Cataluña"],["majoria","mayoría"],["i","y"],["esclatan","estallan"],["afusilados","fusilados"],["al llegar","al llegar (en vez de «en llegar»)"],["hi habria","habría"],["rencontrarse","reencontrarse"],["deruido","derruido"],["infilitrarse","infiltrarse"],["entretenimient","entretenimiento"],["imnigraciones","inmigraciones"],["atepongan","antepongan"],["pusiece","pusiese"]],
  items: [
    "Cuando|Quando|Cuando llegaron, hacía mucho frío.",
    "cuando|quando|Lloraban cuando recibían una carta.",
    "cual|qual|Cada cual tenía su propia historia.",
    "cuál|qual|No sabían cuál era su destino.",
    "Cualquier|Qualquier|Cualquier noticia les alegraba.",
    "cuántas|quantas/quántas|No sé cuántas cartas escribió.",
    "cuatro|quatro|Tenía cuatro hermanos.",
    "cuarenta|quaranta/quarenta|La dictadura duró casi cuarenta años.",
    "cuestión|qüestión/questión|Volver era solo una cuestión de tiempo.",
    "quince|quinze|Tenía quince años cuando volvió.",
    "catorce|catorze|Su hermano tenía catorce años.",
    "felices|feliçes/felizes|Fueron felices en la casa de niños.",
    "razón|raó/rasón|Nadie les dio una razón.",
    "pasar|passar|Tuvieron que pasar la frontera de noche.",
    "pasaba|passaba|El tiempo pasaba muy despacio.",
    "posible|possible|Hicieron todo lo posible por volver.",
    "imposible|impossible|Era imposible comunicarse con España.",
    "necesario|necessario|Era necesario sacar a los niños del país.",
    "escasez|escassedad/escacedaz/escasedad|Había escasez de comida.",
    "enseñaba|ensenyava/ensenyaba|La maestra les enseñaba canciones.",
    "España|Espanya|Los niños soñaban con volver a España.",
    "años|anys/anyos|Pasaron muchos años lejos de casa.",
    "cambiado|canviado|Todo había cambiado al volver.",
    "cambio|canvio|A cambio, recibieron comida y ropa.",
    "intercambiar|intercanviar|Les gustaba intercambiar sellos.",
    "cambiar|canviar|Nadie podía cambiar su destino.",
    "el idioma|l'idioma|Aprendieron el idioma en pocos meses.",
    "del extranjero|de l'extranjero/de el extranjero|Volvieron del extranjero muy cambiados.",
    "y|i|Los niños y las niñas viajaron juntos.",
    "mayoría|majoria/mayoria|La mayoría de los niños nunca volvió.",
    "Cataluña|Catalunya|Muchos niños venían de Cataluña.",
    "estallan|esclatan|Cuando estallan las bombas, todos corren al refugio.",
    "estalló|esclató|La guerra estalló en julio de 1936.",
    "fusilados|afusilados/afusellados|Muchos prisioneros fueron fusilados.",
    "Al llegar|En llegar|Al llegar a Leningrado, los recibió una multitud.",
    "habría|hi habría/hi habria|Pensaban que pronto habría paz.",
    "derruido|deruido|El edificio quedó derruido.",
    "reencontrarse|rencontrarse/retrobarse|Tardaron años en reencontrarse.",
    "infiltrarse|infilitrarse/infiltrar-se|Un espía intentó infiltrarse en el grupo.",
    "entretenimiento|entretenimient|El cine era su único entretenimiento.",
    "inmigración|imnigración/inmigració|Después llegó una gran ola de inmigración.",
    "antepongan|atepongan|Es importante que antepongan la seguridad de los niños.",
    "capturada|captirada/capturrada|La ciudad fue capturada por el enemigo.",
    "tique|ticket/tiquet|Guardó el tique del barco como recuerdo.",
    "aprender|apendre/aprendre|Tuvieron que aprender ruso.",
    "colegio|col·legio/colegi|Iban al colegio a pie.",
    "ciudad|ciutat/siudad|La ciudad estaba en ruinas.",
    "niños|nens/ninyos|Los niños jugaban en el patio.",
    "lluvia|pluja/lluvía|La lluvia no paró en todo el viaje.",
    "estación|estació|Los esperaban en la estación.",
    "Ayer|Ahir|Ayer leímos el capítulo final.",
    "Todavía|Encara|Todavía no sabían nada de sus padres.",
    "Dejaron|Deixaron|Dejaron atrás su casa y su pueblo."
  ],
  reglas: [
    ["¿Cómo se escribe «quan» en castellano?", "cuando", ["quando", "cuándo siempre", "qüando"], "En castellano, cua-, cuo-: cuando, cual, cuatro, cuarenta."],
    ["¿Existe la ç en castellano?", "No: se usa z o c", ["Sí, igual que en catalán", "Solo ante e, i", "Solo en palabras cultas"], "feliços → felices; raó → razón."],
    ["¿Cómo se escribe el número 15?", "quince", ["quinze", "quinçe", "kince"], "Ante e, i se escribe c: once, doce, trece, catorce, quince."],
    ["¿Se escribe ss en castellano?", "No, nunca", ["Sí, entre vocales", "Sí, en palabras como passar", "Solo en nombres propios"], "pasar, posible, necesario, escasez: siempre una s."],
    ["«canviar» en castellano es…", "cambiar", ["canviar", "cambiar o canviar", "canbiar"], "nv catalán → mb castellano. Y después de m, siempre b."],
    ["¿Existe el apóstrofo (l') en castellano?", "No: se escribe el idioma, del extranjero", ["Sí, ante vocal", "Sí, en los nombres propios", "Solo en textos antiguos"], "l'idioma → el idioma. de l'extranjero → del extranjero."],
    ["¿Cómo se dice «esclatar» en castellano?", "estallar", ["esclatar", "explotar siempre", "eclatar"], "La guerra estalló en 1936."],
    ["«En arribar a casa» en castellano es…", "Al llegar a casa", ["En llegar a casa", "Al arribar a casa", "En el llegar a casa"], "al + infinitivo para expresar el momento."],
    ["En un texto en castellano, ¿cómo se escribe el nombre de nuestra comunidad?", "Cataluña", ["Catalunya", "Catalunia", "cataluña"], "En castellano se usa el exónimo Cataluña, con ñ y mayúscula."],
    ["«majoria» en castellano es…", "mayoría", ["majoria", "mallorìa", "mayoria"], "Con y y con tilde: ma-yo-rí-a (hiato)."],
    ["¿Qué conjunción une «niños ___ niñas» en castellano?", "y", ["i", "e", "o"], "La i catalana es la y castellana (e solo ante palabras que empiezan por i-, hi-)."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "may", ic: "🔝", t: "Mayúsculas y minúsculas",
  teoria: `
<p>En la clase: <b>españa, francia, galicia, franco, bisbal, bolshoi, guerra civil, segunda guerra mundial, URS</b> (sin mayúsculas o mal escritos) y, al revés, <b>Repúblicanos</b> y otras mayúsculas de más.</p>
<h4>Con mayúscula</h4>
<ul>
<li><b>Nombres propios</b> de personas, países, regiones, ciudades y pueblos: <i>Franco, María, España, Francia, Rusia, Galicia, Cataluña, México, la Bisbal, Leningrado</i>.</li>
<li>Instituciones y entidades: <i>la Cruz Roja, el Teatro Bolshói, el Gobierno (como institución)</i>.</li>
<li>Acontecimientos históricos con nombre propio: <i>la <b>Guerra Civil</b>, la <b>Segunda Guerra Mundial</b>, la <b>Revolución rusa</b></i>.</li>
<li>Periodos y regímenes históricos: <i>la <b>República</b> (la Segunda República)</i>.</li>
<li>Siglas, enteras y sin puntos: <i><b>URSS</b> (Unión de Repúblicas Socialistas Soviéticas), ONU</i>.</li>
<li>Títulos de libros: <b>solo la primera palabra</b> (y los nombres propios): <i>Tristes armas, Historia de una escalera, El bosque de los corazones dormidos</i>.</li>
<li>Siempre después de punto y al principio de un texto.</li>
</ul>
<h4>Con minúscula</h4>
<ul>
<li>Gentilicios, idiomas y nacionalidades: <i>españoles, rusos, catalanes, republicanos, el ruso, el español</i>.</li>
<li>Días de la semana y meses: <i>lunes, enero, verano</i>.</li>
<li>Cargos y títulos: <i>el rey, el papa, el presidente, el general Franco</i>.</li>
<li>Después de dos puntos, normalmente: <i>Les dijo una cosa: volverían pronto.</i></li>
</ul>`,
  reales: [["españa","España"],["francia","Francia"],["Fráncia","Francia"],["galicia","Galicia"],["Mexico","México"],["franco","Franco"],["bisbal","Bisbal"],["bolshoi","Bolshói"],["guerra civil","Guerra Civil"],["guerra cívil espanyola","Guerra Civil española"],["segunda guerra mundial","Segunda Guerra Mundial"],["republica","República"],["Repúblia","República"],["URS","URSS"],["repúblicanos","republicanos"]],
  items: [
    "España|españa|Los niños salieron de España en 1937.",
    "Francia|francia|Muchos refugiados cruzaron a Francia.",
    "Rusia|rusia|Vivieron más de veinte años en Rusia.",
    "Galicia|galicia|Su familia era de Galicia.",
    "México|mexico/Mexico|Muchos exiliados se instalaron en México.",
    "Franco|franco|Durante la dictadura de Franco no pudieron volver.",
    "Bisbal|bisbal|La Bisbal es la capital del Baix Empordà.",
    "Bolshói|bolshoi/Bolshoi|Algunas niñas bailaron en el Teatro Bolshói.",
    "Guerra Civil|guerra civil/guerra cívil|La Guerra Civil empezó en 1936.",
    "Segunda Guerra Mundial|segunda guerra mundial/Segunda guerra mundial|Después estalló la Segunda Guerra Mundial.",
    "República|república/republica|La República organizó la evacuación de los niños.",
    "URSS|URS/Urss|Los niños vivieron en la URSS.",
    "Cataluña|cataluña|Llegaron niños de Cataluña y del País Vasco.",
    "Leningrado|leningrado|El barco llegó al puerto de Leningrado.",
    "Moscú|moscú/Moscu|Después los trasladaron a Moscú.",
    "Bilbao|bilbao|El barco salió del puerto de Bilbao.",
    "Asturias|asturias|Muchos niños venían de Asturias.",
    "Cruz Roja|cruz roja/Cruz roja|La Cruz Roja ayudó a localizar a las familias.",
    "Marina Mayoral|marina mayoral|La novela la escribió Marina Mayoral.",
    "Tristes armas|Tristes Armas/tristes armas|Hemos leído la novela Tristes armas.",
    "Historia de una escalera|Historia De Una Escalera/Historia de una Escalera|En el segundo trimestre leeremos Historia de una escalera.",
    "Europa|europa|La guerra se extendió por toda Europa.",
    "Barcelona|barcelona|Algunos volvieron a Barcelona.",
    "republicanos|Republicanos|Sus padres eran republicanos.",
    "españoles|Españoles|Muchos españoles se exiliaron.",
    "ruso|Ruso|Aprendieron a hablar ruso muy pronto.",
    "rusos|Rusos|Los profesores rusos eran muy amables.",
    "catalán|Catalán|En casa hablaban catalán.",
    "enero|Enero|Volvieron a España en enero.",
    "lunes|Lunes|El barco zarpó un lunes.",
    "verano|Verano|Llegaron a Leningrado en verano.",
    "general|General|El general Franco ganó la guerra.",
    "papa|Papa|El papa no se pronunció sobre los niños.",
    "soviéticos|Soviéticos|Los soviéticos los recibieron como héroes.",
    "volverían|Volverían|Les prometieron algo: volverían pronto.",
    "Los|los|La guerra terminó en 1939. Los niños siguieron en Rusia.",
    "Nadie|nadie|Pasaron los años. Nadie les explicó nada.",
    "Unión Soviética|unión soviética/Unión soviética|Los niños crecieron en la Unión Soviética."
  ],
  reglas: [
    ["¿Cómo se escribe correctamente?", "la Guerra Civil", ["la guerra civil", "la guerra Civil", "La Guerra civil"], "Los acontecimientos históricos con nombre propio van con mayúscula: Guerra Civil, Segunda Guerra Mundial."],
    ["¿Cómo se escribe el título de la novela?", "Tristes armas", ["Tristes Armas", "tristes armas", "TRISTES armas"], "En los títulos de libros solo va con mayúscula la primera palabra."],
    ["¿Cuál es la sigla de la Unión de Repúblicas Socialistas Soviéticas?", "URSS", ["URS", "U.R.S.S.", "Urss"], "Unión, Repúblicas, Socialistas, Soviéticas: cuatro letras, sin puntos."],
    ["¿Cómo se escriben los gentilicios (españoles, rusos)?", "Con minúscula", ["Con mayúscula", "Con mayúscula si son muchos", "Depende del país"], "En castellano: los españoles, los rusos, los catalanes."],
    ["¿Cómo se escriben los días y los meses?", "Con minúscula", ["Con mayúscula", "Solo los meses con mayúscula", "Solo los días con mayúscula"], "lunes, enero (en inglés van con mayúscula, en castellano no)."],
    ["¿Cómo se escriben los nombres de países?", "Con mayúscula: España, Francia", ["Con minúscula: españa, francia", "Con mayúscula solo si van al principio", "Como quieras"], "Son nombres propios."],
    ["«republicanos» (las personas) se escribe…", "con minúscula", ["con mayúscula", "con mayúscula y tilde", "Repúblicanos"], "Es un adjetivo o sustantivo común. La República (el régimen) sí va con mayúscula."],
    ["¿Y los cargos como «rey», «papa», «general»?", "Con minúscula", ["Con mayúscula", "Con mayúscula si se sabe el nombre", "Siempre con mayúscula y tilde"], "el rey Felipe, el papa Francisco, el general Franco."],
    ["Después de dos puntos, en general…", "se escribe minúscula", ["se escribe siempre mayúscula", "se escribe punto", "va siempre una comilla"], "Salvo en citas textuales y tras el saludo de una carta (Querida madre: Te escribo…)."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "ye", ic: "🔀", t: "Y / E · O / U",
  teoria: `
<p>En la clase: <b>y incluso</b> (por <i>e incluso</i>), <b>y ir</b> (por <i>e ir</i>), <b>y incienso</b> (por <i>e incienso</i>), <b>o otros</b> (por <i>u otros</i>) e <b>i</b> (por <i>y</i>).</p>
<h4>y → e</h4>
<p>La conjunción <b>y</b> se cambia por <b>e</b> cuando la palabra siguiente empieza por el <b>sonido i</b> (<b>i-</b> o <b>hi-</b>):</p>
<p class="ej">padres <b>e</b> hijos · lengua <b>e</b> historia · Francia <b>e</b> Italia · lloraban <b>e</b> incluso gritaban · salir <b>e</b> ir</p>
<p>No cambia si la palabra empieza por <b>hie-, hia-, hio-, hue-</b> (no suenan i): <i>nieve <b>y</b> hielo, agua <b>y</b> hierro</i>.</p>
<h4>o → u</h4>
<p>La conjunción <b>o</b> se cambia por <b>u</b> ante palabras que empiezan por el <b>sonido o</b> (<b>o-</b> u <b>ho-</b>):</p>
<p class="ej">siete <b>u</b> ocho · Rusia, Francia <b>u</b> otros países · mujeres <b>u</b> hombres · diez <b>u</b> once · Bélgica <b>u</b> Holanda</p>
<h4>Y en castellano, nunca i</h4>
<p>La conjunción copulativa es <b>y</b>. La <b>i</b> sola es catalana.</p>
<p class="ojo">⚠️ La <b>o</b> entre números ya no lleva tilde: <i>3 o 4 barcos</i>.</p>`,
  reales: [["y incluso","e incluso"],["y ir","e ir"],["y incenso","e incienso"],["o otros","u otros"],["i","y"]],
  items: [
    "e incluso|y incluso/i incluso|Lloraban, e incluso algunos se escondían.",
    "e ir|y ir/i ir|Querían salir del orfanato e ir a buscar a sus padres.",
    "e incienso|y incienso/y incenso|En la iglesia olía a velas e incienso.",
    "e Italia|y Italia/i Italia|Los aviones venían de Alemania e Italia.",
    "e hijos|y hijos/i hijos|Padres e hijos se despidieron en el puerto.",
    "e historia|y historia|En la escuela estudiaban lengua e historia.",
    "e Inglaterra|y Inglaterra|Otros niños fueron a Francia e Inglaterra.",
    "e ideas|y ideas|Compartían sueños e ideas.",
    "e iglesias|y iglesias|Las bombas destruyeron casas e iglesias.",
    "e inteligente|y inteligente|Era una niña valiente e inteligente.",
    "e hicieron|y hicieron|Llegaron a la casa e hicieron amigos enseguida.",
    "e invierno|y invierno|Pasaron otoño e invierno sin noticias.",
    "e Irene|y Irene|Viajaban juntas Rosa e Irene.",
    "y hielo|e hielo|Había nieve y hielo por todas partes.",
    "y hierba|e hierba|El patio era de tierra y hierba.",
    "u otros|o otros|Viajaron a Rusia, Francia u otros países.",
    "u ocho|o ocho|Tenían siete u ocho años.",
    "u hombres|o hombres|Mujeres u hombres, todos trabajaban.",
    "u Holanda|o Holanda|Algunos fueron a Bélgica u Holanda.",
    "u once|o once|Tendría diez u once años.",
    "u obreros|o obreros|Eran hijos de campesinos u obreros.",
    "u hoy|o hoy|Ocurrió ayer u hoy, no lo recuerdo.",
    "u otra|o otra|Una carta u otra acabaría llegando.",
    "y|i|Los niños y las niñas viajaron juntos.",
    "y|i|Echaban de menos el mar y el sol.",
    "o|ó|Llegaron 3 o 4 barcos más."
  ],
  reglas: [
    ["¿Cuándo se cambia «y» por «e»?", "Ante palabras que empiezan por el sonido i (i-, hi-)", ["Ante cualquier vocal", "Ante palabras que empiezan por e-", "Nunca"], "padres e hijos, lengua e historia."],
    ["¿Cuál es correcta?", "nieve y hielo", ["nieve e hielo", "nieve i hielo", "nieve u hielo"], "hie- no suena i (suena «ye»), así que no cambia."],
    ["¿Cuándo se cambia «o» por «u»?", "Ante palabras que empiezan por el sonido o (o-, ho-)", ["Ante cualquier vocal", "Ante palabras que empiezan por u-", "Solo con números"], "siete u ocho, mujeres u hombres."],
    ["¿Cuál es correcta?", "Rusia, Francia u otros países", ["Rusia, Francia o otros países", "Rusia, Francia ó otros países", "Rusia, Francia y otros países u"], "otros empieza por o: u otros."],
    ["¿Cuál es correcta?", "Lloraban e incluso gritaban.", ["Lloraban y incluso gritaban.", "Lloraban i incluso gritaban.", "Lloraban, y incluso, gritaban."], "incluso empieza por i: e incluso."],
    ["¿Lleva tilde la «o» entre números (3 o 4)?", "No, desde 2010", ["Sí, siempre", "Solo si los números son grandes", "Solo en textos científicos"], "La RAE suprimió esa tilde en 2010."],
    ["¿Cómo se escribe la conjunción copulativa en castellano?", "y", ["i", "y o i, indistintamente", "e, siempre"], "La i es catalana."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "encl", ic: "📎", t: "Pronombres pegados al verbo (sin guion)",
  teoria: `
<p>En la clase: <b>recuperar-las, salvar-los, quedar-se, reunir-se</b> (con guion, como en catalán) y <b>explicandoles, diciendoles, casandose, buscandolas</b> (sin tilde).</p>
<h4>1. En castellano, sin guion</h4>
<p>El catalán une el pronombre con guion (<i>recuperar-les</i>); el castellano lo escribe <b>todo junto</b>:</p>
<p class="ej">recuperarlas · salvarlos · quedarse · reunirse · despedirse · verlos · escribirles</p>
<h4>2. La tilde se pone según la palabra entera</h4>
<p>Al pegar pronombres, la palabra crece y puede convertirse en esdrújula: entonces lleva tilde.</p>
<table class="tt">
<tr><td>explicando (llana) + les</td><td>→ ex-pli-<b>cán</b>-do-les (esdrújula)</td><td><b>explicándoles</b></td></tr>
<tr><td>diciendo + les</td><td>→ di-<b>cién</b>-do-les</td><td><b>diciéndoles</b></td></tr>
<tr><td>casando + se</td><td>→ ca-<b>sán</b>-do-se</td><td><b>casándose</b></td></tr>
<tr><td>decir + se + lo</td><td>→ de-<b>cír</b>-se-lo</td><td><b>decírselo</b></td></tr>
<tr><td>mira + me</td><td>→ <b>mí</b>-ra-me</td><td><b>mírame</b></td></tr>
<tr><td>recuperar + las</td><td>→ re-cu-pe-<b>rar</b>-las (llana)</td><td><b>recuperarlas</b> (sin tilde)</td></tr>
</table>
<p><b>Truco:</b> gerundio (-ando, -iendo) + pronombre → casi siempre tilde. Infinitivo + un pronombre → sin tilde; + dos pronombres → con tilde.</p>
<p class="ojo">⚠️ Las formas de una sílaba con un pronombre no llevan tilde: <i>dame, dilo, hazlo, fuese</i>. Con dos sí: <i>dámelo, díselo</i>.</p>`,
  reales: [["recuperar-las","recuperarlas"],["salvar-los","salvarlos"],["quedar-se","quedarse"],["reunir-se","reunirse"],["explicandoles","explicándoles"],["diciendoles","diciéndoles"],["casandose","casándose"],["buscandolas","buscándolas"]],
  items: [
    "recuperarlas|recuperar-las|Las fotos se perdieron y no pudieron recuperarlas.",
    "salvarlos|salvar-los|Sus padres querían salvarlos de las bombas.",
    "quedarse|quedar-se|Algunos decidieron quedarse en Rusia.",
    "reunirse|reunir-se|Tardaron años en reunirse con su familia.",
    "despedirse|despedir-se|No tuvieron tiempo de despedirse.",
    "verlos|ver-los/veure'ls|Su madre no volvió a verlos.",
    "escribirles|escribir-les|Prometió escribirles cada semana.",
    "protegerlos|proteger-los|La maestra intentaba protegerlos del frío.",
    "olvidarlo|olvidar-lo|Nunca pudieron olvidarlo.",
    "contarlo|contar-lo|Volvió a España para contarlo.",
    "acostumbrarse|acostumbrar-se|Les costó acostumbrarse al frío.",
    "esconderse|esconder-se|Tuvieron que esconderse en el sótano.",
    "explicándoles|explicandoles/explicant-los|La maestra pasó horas explicándoles la situación.",
    "diciéndoles|diciendoles|Se despidió de ellos diciéndoles que volvería.",
    "casándose|casandose|Muchos acabaron casándose con rusos.",
    "buscándolas|buscandolas|Pasó años buscándolas por toda Europa.",
    "dándoles|dandoles|Las cocineras los cuidaban dándoles sopa caliente.",
    "abrazándolos|abrazandolos|Los recibieron abrazándolos uno a uno.",
    "escribiéndoles|escribiendoles|Siguió escribiéndoles durante años.",
    "esperándolo|esperandolo|Su madre murió esperándolo.",
    "preguntándose|preguntandose|Pasaba las noches preguntándose por qué.",
    "mirándolas|mirandolas|Se quedó mirándolas desde el barco.",
    "despidiéndose|despidiendose|Agitaban pañuelos despidiéndose.",
    "decírselo|decirselo/decir-se-lo|Nadie se atrevía a decírselo.",
    "llevárselos|llevarselos/llevar-se-los|Vinieron a llevárselos en camiones.",
    "contárselo|contarselo|Tardó años en contárselo a sus hijos.",
    "Mírame|Mirame|Mírame a los ojos, hijo.",
    "Cuéntamelo|Cuentamelo|Cuéntamelo todo, por favor.",
    "Escríbeme|Escribeme|Escríbeme cuando llegues.",
    "Dímelo|Dimelo|Dímelo ahora mismo.",
    "dame|dáme|Por favor, dame la maleta.",
    "Hazlo|Házlo|Hazlo por tus hermanos.",
    "quedándose|quedandose|Acabó quedándose en Moscú para siempre."
  ],
  reglas: [
    ["¿Cómo se escribe en castellano «recuperar + las»?", "recuperarlas", ["recuperar-las", "recuperárlas", "recuperar las"], "En castellano el pronombre va pegado, sin guion."],
    ["¿Por qué lleva tilde «explicándoles»?", "Porque al pegar el pronombre se convierte en esdrújula", ["Porque todos los gerundios llevan tilde", "Porque acaba en -s", "No debería llevarla"], "ex-pli-cán-do-les: la sílaba fuerte es la antepenúltima."],
    ["¿Por qué no lleva tilde «recuperarlas»?", "Es llana acabada en -s", ["Porque es infinitivo", "Porque lleva pronombre", "Sí que la lleva: recuperárlas"], "re-cu-pe-rar-las: llana acabada en -s."],
    ["¿Cuál es correcta?", "decírselo", ["decirselo", "decir-se-lo", "dicírselo"], "de-cír-se-lo: esdrújula → tilde."],
    ["¿Lleva tilde «dame»?", "No: es llana acabada en vocal", ["Sí: dáme", "Sí: damé", "Solo en preguntas"], "da-me. Pero dámelo (esdrújula) sí la lleva."],
    ["¿Por qué en catalán se escribe «quedar-se» y en castellano «quedarse»?", "Porque en castellano los pronombres enclíticos no llevan guion", ["Es un error: en castellano también es quedar-se", "Porque quedarse es otro verbo", "Porque en castellano no hay pronombres"], "El guion de los pronombres es propio del catalán."],
    ["¿Cuál es correcta?", "Siguió escribiéndoles durante años.", ["Siguió escribiendoles durante años.", "Siguió escribiendo-les durante años.", "Siguió escribíendoles durante años."], "es-cri-bién-do-les: esdrújula → tilde en la é."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "verb", ic: "🔁", t: "Formas verbales difíciles",
  teoria: `
<p>En la clase: <b>hicierón, pusiece, eligiría, pretenian, tubieron, estubiera</b>, y confusiones de tiempo por la tilde (<b>lloro / lloró, volvio, quedo</b>).</p>
<h4>Pretéritos irregulares</h4>
<table class="tt">
<tr><th>Infinitivo</th><th>Pretérito (ellos)</th><th>Subjuntivo</th></tr>
<tr><td>hacer</td><td><b>hicieron</b></td><td>hiciera, hiciese</td></tr>
<tr><td>poner</td><td><b>pusieron</b></td><td><b>pusiera, pusiese</b> (con s)</td></tr>
<tr><td>tener / estar / andar</td><td><b>tuvieron, estuvieron, anduvieron</b></td><td>tuviera, estuviera, anduviera</td></tr>
<tr><td>decir / traer / conducir</td><td><b>dijeron, trajeron, condujeron</b> (sin i)</td><td>dijera, trajera, condujera</td></tr>
<tr><td>caber</td><td><b>cupieron</b> (no «cabieron»)</td><td>cupiera</td></tr>
<tr><td>elegir</td><td><b>eligieron</b></td><td>eligiera (pero condicional: <b>elegiría</b>)</td></tr>
</table>
<h4>Errores de tiempo verbal</h4>
<ul>
<li><b>haber</b> impersonal va en singular: <i><b>Había</b> muchos niños</i>, <i><b>Hubo</b> bombardeos</i> (nunca «habían muchos niños», «hubieron bombardeos»).</li>
<li>La 2.ª persona del pretérito no lleva s final: <i>tú <b>fuiste</b>, <b>dijiste</b>, <b>viniste</b></i> (no «fuistes»).</li>
<li>Subjuntivo de haber: <b>haya</b> (nunca «haiga»).</li>
<li>Imperativo plural + os: <b>sentaos, callaos, id</b> (no «sentaros»).</li>
<li>Pretérito con tilde (pasado) ≠ presente sin tilde: <i>lloró / lloro, volvió / volvio ✗, quedó / quedo</i>.</li>
</ul>`,
  reales: [["hicierón","hicieron"],["pusiece","pusiese"],["eligiría","elegiría"],["pretenian","pretendían"],["tubieron","tuvieron"],["estubiera","estuviera"],["lloro","lloró"],["volvio","volvió"],["quedo","quedó"],["sufrio","sufrió"],["yegó","llegó"],["mandarón","mandaron"]],
  items: [
    "hicieron|hicierón/hiceron|Los niños hicieron amigos enseguida.",
    "pusiese|pusiece/posase|Le pidió que pusiese su nombre en la maleta.",
    "pusieron|ponieron/pusierón|Les pusieron una etiqueta con su nombre.",
    "elegiría|eligiría|Nadie elegiría separarse de sus hijos.",
    "Eligieron|Elegieron/Elijieron|Eligieron a los niños más pequeños.",
    "pretendían|pretenían/pretendian|Los padres pretendían protegerlos.",
    "Tuvieron|Tubieron/Tenieron|Tuvieron que aprender ruso.",
    "estuviera|estubiera/estuviéra|Esperaba que su hermano estuviera bien.",
    "Anduvieron|Andaron/Andubieron|Anduvieron durante horas por la nieve.",
    "dijeron|dijieron/decieron|Les dijeron que sería un viaje corto.",
    "trajeron|trajieron/traieron|Les trajeron ropa de abrigo.",
    "cupieron|cabieron|No cupieron todos en el primer barco.",
    "cupo|cabió|No cupo nadie más en el barco.",
    "Había|Habían|Había muchos niños en el barco.",
    "hubo|hubieron|Aquel año hubo muchos bombardeos.",
    "habrá|habrán|Mañana habrá noticias de España.",
    "haya|haiga|Ojalá haya noticias de nuestros padres.",
    "fuiste|fuistes|¿Tú fuiste en el primer barco?",
    "dijiste|dijistes|¿Qué le dijiste a tu madre?",
    "viniste|vinistes|¿Por qué no viniste a despedirnos?",
    "Sentaos|Sentaros|Sentaos, que os voy a contar una historia.",
    "Callaos|Callaros|Callaos, que viene el director.",
    "llegó|yegó/llego|El barco llegó a Leningrado en verano.",
    "lloró|lloro|La niña lloró toda la noche.",
    "volvió|volvio|Su padre nunca volvió del frente.",
    "quedó|quedo|Su madre se quedó en Bilbao.",
    "sufrió|sufrio|La ciudad sufrió un asedio terrible.",
    "satisfizo|satisfació|La respuesta no satisfizo a nadie.",
    "condujeron|conducieron|Los condujeron hasta la frontera.",
    "Tradujeron|Traducieron|Tradujeron las cartas al ruso.",
    "Oyeron|Oieron/Olleron|Oyeron las sirenas a lo lejos.",
    "Leyeron|Leieron|Leyeron las cartas en voz alta.",
    "Creyeron|Creieron|Creyeron que volverían pronto.",
    "Huyeron|Huieron/Hulleron|Huyeron de la ciudad de noche.",
    "destruyeron|destruieron|Las bombas destruyeron el puerto.",
    "sobrevivieron|sobrebibieron/sobrevivierón|Pocos sobrevivieron al asedio.",
    "murieron|morieron|Muchos murieron durante el invierno.",
    "pidieron|pedieron|Los niños pidieron volver a casa.",
    "sintieron|sentieron|Se sintieron muy solos al principio.",
    "durmieron|dormieron|Aquella noche durmieron en el barco.",
    "Prefirió|Preferió|Prefirió quedarse con su hermana.",
    "sirvieron|servieron|Les sirvieron sopa caliente."
  ],
  reglas: [
    ["¿Cuál es la forma correcta?", "Había muchos niños en el barco.", ["Habían muchos niños en el barco.", "Habia muchos niños en el barco.", "Havía muchos niños en el barco."], "haber impersonal (= existir) va siempre en singular."],
    ["¿Cuál es la forma correcta?", "Hubo muchos bombardeos.", ["Hubieron muchos bombardeos.", "Ubo muchos bombardeos.", "Hubó muchos bombardeos."], "haber impersonal: hubo, en singular."],
    ["¿Cómo es la 2.ª persona del singular del pretérito de «ir»?", "fuiste", ["fuistes", "fuístes", "fueste"], "Sin s final: fuiste, dijiste, viniste."],
    ["¿Cuál es el subjuntivo de «haber»?", "haya", ["haiga", "halla", "aya"], "«Haiga» es un vulgarismo."],
    ["El imperativo de «sentarse» para vosotros es…", "sentaos", ["sentaros", "sentados", "sentarse"], "Se pierde la d ante -os: sentaos, callaos, marchaos (pero idos)."],
    ["¿Cuál es el pasado de «caber» (él)?", "cupo", ["cabió", "cabó", "cupió"], "caber es irregular: quepo, cupo, cupiera."],
    ["¿Cuál es el condicional de «elegir» (yo)?", "elegiría", ["eligiría", "elejiría", "elegiria"], "El condicional se forma sobre el infinitivo: elegir + ía."],
    ["¿Cuál es el pasado de «decir» (ellos)?", "dijeron", ["dijieron", "decieron", "dijeran"], "Tras j, el pretérito acaba en -eron: dijeron, trajeron, condujeron."],
    ["¿Qué forma está en pasado?", "volvió", ["vuelvo", "volvio", "vuelve"], "volvió: aguda acabada en vocal, con tilde."]
  ]
},
// ---------------------------------------------------------------------------
{
  id: "hom", ic: "👯", t: "Homófonos: suenan igual, se escriben distinto",
  teoria: `
<p>Palabras que suenan igual pero significan cosas distintas. En la clase: <b>echo/hecho, tubo/tuvo, revelarse/rebelarse, a ver/haber</b>.</p>
<table class="tt">
<tr><td><b>hecho</b> (hacer) · <b>echo</b> (echar)</td><td>Ya lo he hecho. · Te echo de menos.</td></tr>
<tr><td><b>tuvo</b> (tener) · <b>tubo</b> (cilindro)</td><td>Tuvo miedo. · El tubo de la estufa.</td></tr>
<tr><td><b>rebelarse</b> (sublevarse) · <b>revelar</b> (descubrir)</td><td>Se rebelaron contra el tirano. · Reveló el secreto.</td></tr>
<tr><td><b>a ver</b> (mirar) · <b>haber</b> (verbo)</td><td>Vamos a ver. · Puede haber problemas.</td></tr>
<tr><td><b>hay</b> · <b>ahí</b> · <b>ay</b></td><td>Hay comida. · Ahí está. · ¡Ay!</td></tr>
<tr><td><b>vaya</b> (ir / exclamación) · <b>valla</b> (cerca) · <b>baya</b> (fruto)</td><td>¡Vaya frío! · Saltó la valla. · Una baya roja.</td></tr>
<tr><td><b>haya</b> (haber) · <b>halla</b> (hallar, encontrar) · <b>aya</b> (niñera)</td><td>Ojalá haya paz. · El refugio se halla bajo tierra.</td></tr>
<tr><td><b>cayó</b> (caer) · <b>calló</b> (callar)</td><td>Cayó una bomba. · Todos se callaron.</td></tr>
<tr><td><b>hola</b> (saludo) · <b>ola</b> (del mar)</td><td>Una ola enorme sacudió el barco.</td></tr>
<tr><td><b>hasta</b> (preposición) · <b>asta</b> (palo, cuerno)</td><td>Hasta mañana. · La bandera en el asta.</td></tr>
<tr><td><b>abría</b> (abrir) · <b>habría</b> (haber)</td><td>Abría la puerta. · Habría paz.</td></tr>
<tr><td><b>votar</b> (elecciones) · <b>botar</b> (saltar, un barco)</td><td>Votaron en 1936. · Botaron el barco.</td></tr>
<tr><td><b>grabar</b> (sonido, imagen) · <b>gravar</b> (impuesto)</td><td>Grabaron un mensaje.</td></tr>
<tr><td><b>hierba</b> (planta) · <b>hierva</b> (hervir)</td><td>Jugaban en la hierba. · Cuando hierva el agua…</td></tr>
</table>`,
  reales: [["echo","hecho"],["tubo","tuvo"],["revelarse","rebelarse"],["haber","a ver"]],
  items: [
    "rallo|rayo|Cada mañana rallo el queso para la pasta.",
    "rayo|rallo|Un rayo cayó en el campanario.",
    "rayes|ralles|No te rayes por un examen.",
    "Errar|Herrar|Errar es humano.",
    "herrar|errar|El herrero va a herrar el caballo.",
    "ahijada|aijada|Mi ahijada cumple diez años.",
    "aijada|ahijada|El labrador se apoyaba en la aijada.",
    "allá|haya/halla|Ponlo allá, al fondo del pasillo.",
    "aya|haya/halla|El aya cuidaba de los niños de la familia.",
    "halla|haya/aya|Pedro no halla la respuesta en el libro.",
    "intención|intensión|Lo hizo sin mala intención.",
    "baya|valla/vaya|El arándano es una baya.",
    "vayas|vallas/bayas|Quiero que vayas al médico mañana.",

    "rebelarse|revelarse|Los presos decidieron rebelarse contra los guardias.",
    "revelar|rebelar|Nunca quiso revelar su secreto.",
    "rebelaron|revelaron|Los soldados se rebelaron contra la República.",
    "revelaron|rebelaron|Las cartas revelaron la verdad.",
    "tuvo|tubo|La niña tuvo miedo durante el viaje.",
    "tubo|tuvo|El humo salía por el tubo de la estufa.",
    "Vaya|Valla/Baya|¡Vaya frío hacía en Leningrado!",
    "valla|vaya/baya|Saltaron la valla del orfanato.",
    "vaya|valla|Ojalá vaya todo bien.",
    "ola|hola|Una ola enorme golpeó el barco.",
    "hasta|asta|Viajaron hasta Leningrado.",
    "asta|hasta|La bandera ondeaba en lo alto del asta.",
    "abría|habría|La maestra abría la puerta cada mañana.",
    "habría|abría|Sin la evacuación, habría muerto mucha gente.",
    "votar|botar|Las mujeres pudieron votar en 1933.",
    "Botaron|Votaron|Botaron el barco nuevo en el puerto.",
    "grabar|gravar|Querían grabar un mensaje para sus padres.",
    "hierba|hierva|Los niños jugaban sobre la hierba.",
    "hierva|hierba|Espera a que hierva el agua.",
    "haya|halla/aya|Ojalá haya paz pronto.",
    "halla|haya|El refugio se halla bajo la estación.",
    "cayó|calló|Una bomba cayó cerca del puerto.",
    "calló|cayó|Cuando entró el director, todo el mundo se calló.",
    "bello|vello|Era un paisaje muy bello.",
    "vino|bino|El padre bebía un vaso de vino en la cena.",
    "sabia|savia|Su abuela era una mujer muy sabia.",
    "savia|sabia|La savia sube por el tronco del árbol.",
    "Basta|Vasta|¡Basta ya de guerra!",
    "vasta|basta|Rusia es una tierra muy vasta.",
    "callado|cayado|El niño se quedó callado.",
    "hecho|echo|¿Has hecho ya los deberes?",
    "echo|hecho|Te echo mucho de menos.",
    "a ver|haber|Vamos a ver qué dice la carta.",
    "haber|a ver|Tiene que haber alguna solución.",
    "Ahí|Hay|Ahí, en ese puerto, se despidieron.",
    "hay|ahí|No hay noticias de España."
  ],
  reglas: [
    ["«Errar» significa…", "equivocarse o andar vagando", ["poner herraduras", "marcar con un hierro", "oxidarse"], "Herrar (con h, como hierro) = poner herraduras."],
    ["¿Qué significa «rallar»?", "desmenuzar con el rallador", ["hacer rayas", "volverse loco", "caer un rayo"], "Rayar (con y) = hacer rayas; coloquial, obsesionarse."],
    ["«Aya» significa…", "niñera, mujer que cuida a los niños", ["del verbo haber", "del verbo hallar", "en aquel lugar"], "Haya (haber) · halla (hallar) · aya (niñera) · allá (lugar)."],
    ["«Intensión», con s, significa…", "intensidad", ["propósito", "atención", "nada: es un error"], "Con c, intención: propósito, voluntad."],
    ["Una exposición que se celebra cada dos años es…", "bienal", ["bianual", "bimensual", "anual"], "Bianual = dos veces al año."],

    ["«rebelarse» significa…", "sublevarse contra una autoridad", ["descubrir algo oculto", "volver a ver", "revelar una fotografía"], "Viene de «rebelde» (con b)."],
    ["«revelar» significa…", "descubrir algo que estaba oculto", ["sublevarse", "volver a velar", "rebotar"], "Revelar un secreto, revelar una foto."],
    ["«tubo» con b es…", "un objeto cilíndrico y hueco", ["el pasado de tener", "un instrumento musical siempre", "una falta"], "El pasado de tener es «tuvo», con v."],
    ["«valla» con ll es…", "una cerca", ["una exclamación", "el subjuntivo de ir", "un fruto"], "¡Vaya! (exclamación) · que vaya (ir) · baya (fruto)."],
    ["En «El refugio se ___ bajo la estación», ¿qué va?", "halla", ["haya", "aya", "allá"], "hallarse = encontrarse, estar."],
    ["¿Qué diferencia hay entre «cayó» y «calló»?", "cayó es de caer; calló, de callar", ["Ninguna", "cayó es de callar; calló, de caer", "calló es incorrecto"], "Cayó una bomba. Todos se callaron."],
    ["«vasta» con v significa…", "muy extensa", ["suficiente", "grosera", "basta ya"], "¡Basta! (= suficiente). Una tierra vasta (= enorme)."],
    ["¿Cuál es correcta?", "Las mujeres pudieron votar en 1933.", ["Las mujeres pudieron botar en 1933.", "Las mujeres pudieron vottar en 1933.", "Las mujeres pudieron vota en 1933."], "votar (elecciones) ≠ botar (saltar, lanzar un barco)."]
  ]
}
);

// ---------------------------------------------------------------------------
// TEXTOS PARA CORREGIR: respuestas de reflexión sobre «Tristes armas» con las
// mismas faltas que habéis hecho. {incorrecta|correcta}
// ---------------------------------------------------------------------------
ORTO.textos.push(
  "Los padres {enviavan|enviaban} a sus hijos a {Rússia|Rusia} {porqué|porque} {pensavan|pensaban} que allí {estarian|estarían} a salvo de las bombas.",
  "Al principio los niños {creian|creían} que el viaje {seria|sería} corto, pero {despues|después} {tubieron|tuvieron} que quedarse muchos años.",
  "En la casa de niños {tenian|tenían} comida, ropa {i|y} escuela, pero {echavan|echaban} de menos a sus {famílias|familias}.",
  "Cuando {esclató|estalló} la {segunda guerra mundial|Segunda Guerra Mundial}, la vida en Leningrado se volvió muy {dificil|difícil} {y incluso|e incluso} peligrosa.",
  "Muchos niños se quedaron {huerfanos|huérfanos} {i|y} nunca pudieron {volber|volver} a {españa|España}.",
  "{Quando|Cuando} terminó la {guerra civil|Guerra Civil}, {franco|Franco} no {dejava|dejaba} volver a los hijos de los {Republicanos|republicanos}.",
  "Las cartas {llegavan|llegaban} con meses de retraso {i|y} {havia|había} censores que {revisavan|revisaban} todo lo que {escribian|escribían}.",
  "{Sobretodo|Sobre todo}, los niños {sufrian|sufrían} {porqué|porque} no {sabian|sabían} {que|qué} {havia|había} pasado con sus padres.",
  "En la posguerra {havia|había} mucha {escassedad|escasez} {i|y} la gente compraba comida de {estrapelo|estraperlo}, que {costava|costaba} muchísimo.",
  "Las cartas se {havian|habían} perdido y, aunque lo {intentavan|intentaban}, no pudieron {recuperar-las|recuperarlas}.",
  "La protagonista {vivia|vivía} en un {horfanato|orfanato} {i|y} aprendió {l'idioma|el idioma} muy {rapido|rápido}.",
  "Los soldados fueron {afusilados|fusilados} {des de|desde} el primer día, {i|y} nadie {sabia|sabía} quién lo {havia|había} ordenado.",
  "{Mas|Más} de dos mil niños viajaron a la {URS|URSS} entre 1937 y 1938, {segun|según} los {periodicos|periódicos} de la época.",
  "No fueron a {francia|Francia}, {si no|sino} a Rusia, donde los {acojían|acogían} como a héroes.",
  "Si no hubiera estallado la guerra, nunca {habrian|habrían} salido de su pueblo de {galicia|Galicia}.",
  "Los niños {imitavan|imitaban} a sus maestros {i|y} {jugavan|jugaban} en la nieve, pero por la noche {lloravan|lloraban} pensando en casa.",
  "{Aun|Aún} hoy muchos de ellos recuerdan el {mensage|mensaje} que les envió su madre antes de morir.",
  "La novela {Tristes Armas|Tristes armas} explica {como|cómo} {vivian|vivían} los niños de la guerra en la {Unión soviética|Unión Soviética}.",
  "{Despues|Después} de muchos años, algunos volvieron a {españa|España}, pero ya {tenian|tenían} la vida {echa|hecha} en {Moscu|Moscú}.",
  "Los maestros {pasavan|pasaban} horas {explicandoles|explicándoles} la verdad, pero los niños {preferian|preferían} no {saber-la|saberla}.",
  "{Tambien|También} {havia|había} niños vascos, asturianos {i|y} catalanes, {o otros|u otros} que {venian|venían} de Madrid.",
  "La guerra fue {debastadora|devastadora} para todos: cada {familía|familia} perdió a alguien {i|y} nadie {volvio|volvió} a ser el mismo.",
  "El {govierno|gobierno} de la {republica|República} organizó la evacuación {porqué|porque} {queria|quería} {salvar-los|salvarlos}.",
  "{Hi habia|Había} {muchisimos|muchísimos} niños en el barco {i|y} {la majoria|la mayoría} no {havia|había} salido nunca de su pueblo.",
  "Cuando {yegó|llegó} la carta, la niña {lloro|lloró} {i|y} se la leyó a sus hermanos {diciendoles|diciéndoles} que pronto {estarian|estarían} juntos."
);
