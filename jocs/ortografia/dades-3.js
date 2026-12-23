// =============================================================================
// Taller de ortografía (4.º ESO) · Banco de ejercicios, parte 3: unidades de REPASO
// 23.12.2026. Ejercicios de redacción propia, con los temas de ortografía y léxico del
// programa de 4.º. «rep: true» = no entran en la prueba de nivel (la nota sigue siendo
// comparable con las anteriores), pero sí en «Mezcla de todo» y en «Mis errores».
// =============================================================================
window.ORTO = window.ORTO || { unidades: [], textos: [] };
ORTO.unidades.push(
{
  id: "hia", ic: "🌊", t: "Diptongos, triptongos e hiatos", rep: true,
  teoria: `
<p>Vocales <b>abiertas</b>: a, e, o. Vocales <b>cerradas</b>: i, u.</p>
<h4>Diptongo: una sola sílaba</h4>
<p>Abierta + cerrada átona, o dos cerradas distintas. Sigue las reglas generales, y la tilde va sobre la <b>abierta</b>: <i>can-<b>ción</b>, <b>béis</b>-bol, des-<b>pués</b></i>. Si son <b>ui, iu</b>, sobre la segunda: <i>cuí-da-te</i>.</p>
<h4>Triptongo: tres vocales, una sílaba</h4>
<p>Cerrada + abierta + cerrada: <i>a-ve-ri-<b>guáis</b>, <b>buey</b></i>.</p>
<h4>Hiato: dos sílabas</h4>
<ul><li>Dos abiertas: reglas generales. <i>po-e-ta, a-é-re-o, le-ón</i>.</li>
<li>Cerrada <b>tónica</b> + abierta: tilde <b>siempre</b>. <i>ba-úl, ra-íz, frí-o, re-ú-ne</i>.</li></ul>
<p class="ojo">⚠️ La <b>h</b> intercalada no cambia nada: <i>búho, prohíbe, vehículo</i> llevan tilde. Y <b>guion, truhan, hui</b> no la llevan: se consideran monosílabos.</p>`,
  reales: [],
  items: [
    "baúl|baul/bául|En el desván había un baúl lleno de cartas.",
    "raíz|raiz/ráiz|El dentista le miró la raíz de la muela.",
    "reúne|reune/réune|El consejo se reúne cada martes.",
    "búho|buho/buhó|Un búho cantaba cerca del camino.",
    "prohíbe|prohibe/próhibe|El cartel prohíbe hacer fuego en el bosque.",
    "vehículo|vehiculo/véhiculo|El vehículo se quedó sin batería.",
    "aéreo|aereo|El espacio aéreo estuvo cerrado dos horas.",
    "héroe|heroe/heróe|El héroe de la novela no quiere serlo.",
    "poeta|poéta/póeta|La poeta leyó tres textos suyos.",
    "león|leon|El león dormía a la sombra.",
    "también|tambien/tambíen|Mi prima también toca el violín.",
    "después|despues/despúes|Nos veremos después del ensayo.",
    "murciélago|murcielago/murcíelago|Entró un murciélago por la ventana.",
    "náutico|nautico/naútico|El club náutico organiza una regata.",
    "cuídate|cuidate/cúidate|Abrígate y cuídate mucho.",
    "averiguáis|averiguais/averigüais|Si averiguáis algo, llamadme.",
    "estudiéis|estudieis/estudíeis|Conviene que estudiéis con tiempo.",
    "sonreír|sonreir|El fotógrafo nos hizo sonreír.",
    "paraíso|paraiso/paráiso|Aquella cala parecía un paraíso.",
    "actúa|actua/áctua|Mi hermana actúa en el teatro del pueblo.",
    "continúa|continua/contínua|La historia continúa en el segundo tomo.",
    "ruido|ruído/rúido|Un ruido nos despertó de madrugada.",
    "jesuita|jesuíta|El fundador del colegio era jesuita.",
    "guion|guión|El guion de la película ganó un premio.",
    "peine|péine/peíne|Guardaba un peine en la mochila.",
    "acentúan|acentuan/ácentuan|Esas palabras no se acentúan.",
    "caímos|caimos|Nos caímos en el mismo escalón.",
    "ahínco|ahinco/áhinco|Entrenó con ahínco todo el invierno."
  ],
  reglas: [
    ["¿Por qué lleva tilde «baúl», si es aguda acabada en -l?", "Porque hay un hiato con vocal cerrada tónica", ["Porque todas las agudas llevan tilde", "Porque es una excepción sin regla", "Porque tiene un diptongo"], "Cerrada tónica (ú) junto a abierta (a): tilde siempre, aunque la regla general diga que no."],
    ["¿Qué palabra tiene un hiato?", "teatro", ["puerta", "aire", "ciudad"], "Te-a-tro: dos vocales abiertas van siempre en sílabas distintas."],
    ["¿Qué palabra tiene un diptongo?", "causa", ["caos", "maíz", "oeste"], "Cau-sa: abierta + cerrada átona en la misma sílaba."],
    ["¿Dónde va la tilde en un diptongo de abierta y cerrada?", "Sobre la vocal abierta", ["Sobre la vocal cerrada", "Sobre la primera vocal", "Donde se quiera"], "Can-ción, des-pués, náu-ti-co."],
    ["¿Qué palabra tiene un triptongo?", "limpiáis", ["leía", "ahumado", "poesía"], "Lim-piáis: cerrada + abierta + cerrada en una sola sílaba."],
    ["¿Impide la h que haya hiato o diptongo?", "No, la h no cuenta", ["Sí, siempre", "Solo en los hiatos", "Solo si va al principio"], "Bú-ho, ve-hí-cu-lo: se aplican las mismas reglas que si no hubiera h."],
    ["¿Qué serie está bien escrita?", "huida, ruido, construido", ["huída, ruído, construído", "huida, ruído, construido", "huída, ruido, construído"], "La combinación ui se considera siempre diptongo: son llanas acabadas en vocal."],
    ["¿Cuántas sílabas tiene «aéreo»?", "Cuatro", ["Dos", "Tres", "Cinco"], "A-é-re-o: todas las vocales son abiertas. Es esdrújula."]
  ]
},
{
  id: "comp", ic: "🧩", t: "Palabras compuestas y tilde", rep: true,
  teoria: `
<h4>1. Escritas en una sola palabra</h4>
<p>Se acentúan como cualquier otra palabra; solo cuenta la última sílaba tónica: <i>balón + cesto → <b>baloncesto</b></i>; <i>punta + pie → <b>puntapié</b></i>; <i>veinte + dos → <b>veintidós</b></i>.</p>
<h4>2. Con guion</h4>
<p>Cada parte conserva su tilde: <i><b>teórico-práctico</b>, <b>franco-alemán</b></i>.</p>
<h4>3. Adverbios en -mente</h4>
<p>Mantienen la tilde del adjetivo si la tenía: <i>ágil → <b>ágilmente</b></i>; <i>suave → <b>suavemente</b></i>.</p>
<h4>4. Verbo + pronombres</h4>
<p>Reglas generales sobre el conjunto: <i>di + me + lo → <b>dímelo</b></i>; <i>da + me → <b>dame</b></i>.</p>
<p class="ojo">⚠️ El primer elemento pierde su tilde: <i>décimo + séptimo → <b>decimoséptimo</b></i>, <i>así + mismo → <b>asimismo</b></i>.</p>`,
  reales: [],
  items: [
    "baloncesto|balóncesto/baloncésto|Entrena a baloncesto los jueves.",
    "puntapié|puntapie/púntapie|Abrió la puerta de un puntapié.",
    "ciempiés|ciempies/cienpiés|Debajo de la piedra había un ciempiés.",
    "veintidós|veintidos/veintedós|En clase somos veintidós.",
    "dieciséis|dieciseis/diezyséis|Cumplirá dieciséis en marzo.",
    "veintitrés|veintitres|El autobús sale a las ocho y veintitrés.",
    "decimoséptimo|décimoséptimo/decimoseptimo|Quedó en el decimoséptimo puesto.",
    "asimismo|asímismo/así mismo que|El alcalde agradeció, asimismo, la ayuda de los vecinos.",
    "tiovivo|tióvivo/tiovívo|Los pequeños subieron al tiovivo.",
    "parabrisas|párabrisas/parabrísas|Una piedra rompió el parabrisas.",
    "sacapuntas|sácapuntas/sacapúntas|¿Me dejas el sacapuntas?",
    "rascacielos|ráscacielos/rascaciélos|Desde el rascacielos se veía el mar.",
    "videojuego|vídeojuego/videojuégo|Diseñaron un videojuego en clase.",
    "teórico-práctico|teorico-práctico/teórico-practico|Será un curso teórico-práctico de tres días.",
    "histórico-artístico|historico-artístico/histórico-artistico|El castillo es un conjunto histórico-artístico.",
    "fácilmente|facilmente/facílmente|El candado se abre fácilmente.",
    "rápidamente|rapidamente/rapidaménte|Recogieron las mesas rápidamente.",
    "lentamente|léntamente/lentaménte|La barca avanzaba lentamente.",
    "cortésmente|cortesmente|Nos saludó cortésmente y se fue.",
    "felizmente|felízmente|Todo acabó felizmente.",
    "últimamente|ultimamente/ultimaménte|Últimamente duermo mal, y mi hermano también: últimamente hay ruido.",
    "dímelo|dimelo/di-melo|Si lo sabes, dímelo ya.",
    "dame|dáme/da-me|Por favor, dame la llave.",
    "cómpraselo|compraselo/comprá-selo|Si le gusta el libro, cómpraselo.",
    "hazlo|házlo/haz-lo|No lo dejes para mañana: hazlo hoy.",
    "portalámparas|portalamparas/pórtalamparas|Se ha roto el portalámparas del pasillo."
  ],
  reglas: [
    ["¿Por qué «ciempiés» lleva tilde si «pies» no la lleva?", "Porque el compuesto es una aguda acabada en -s", ["Porque todos los compuestos llevan tilde", "Porque «cien» la llevaba", "Es una falta: no la lleva"], "«Pies» es monosílabo; «ciempiés» ya tiene dos sílabas y sigue la regla general."],
    ["¿Qué pasa con las tildes en los compuestos con guion?", "Cada parte conserva la suya", ["Se pierden todas", "Solo queda la última", "Solo queda la primera"], "Teórico-práctico, histórico-artístico."],
    ["¿Qué adverbio lleva tilde?", "hábilmente", ["alegremente", "tristemente", "dulcemente"], "Hábil la lleva; alegre, triste y dulce no."],
    ["¿Qué serie está bien escrita?", "dame, dámelo, dímelo", ["dáme, dámelo, dímelo", "dame, damelo, dimelo", "dáme, damelo, dímelo"], "«Dame» es llana acabada en vocal; las otras dos son esdrújulas."],
    ["«Décimo» + «octavo» se escribe…", "decimoctavo", ["décimoctavo", "décimo-octavo", "decimóctavo"], "En una sola palabra solo cuenta la última sílaba tónica: -ta-, llana acabada en vocal."],
    ["¿Qué numeral está mal escrito?", "veintiseis", ["veintiocho", "veintiún", "treinta y dos"], "Veintiséis es aguda acabada en -s: con tilde."]
  ]
},
{
  id: "lly", ic: "☔", t: "LL / Y", rep: true,
  teoria: `
<p>Casi todo el mundo pronuncia igual <b>ll</b> e <b>y</b> (yeísmo), así que el oído no ayuda.</p>
<h4>Se escriben con LL</h4>
<ul><li>Las acabadas en <b>-illo, -illa</b>: <i>bocadillo, orilla, pasillo</i>.</li><li>Casi todas las acabadas en <b>-alle, -elle, -ello, -ella</b>: <i>calle, muelle, cuello, botella</i>.</li><li>Verbos en <b>-illar, -ullar, -ullir</b>: <i>brillar, aullar, zambullir</i>.</li></ul>
<h4>Se escriben con Y</h4>
<ul><li>Formas verbales sin ll ni y en el infinitivo: <i>oír → oyó, caer → cayó, leer → leyendo, ir → yendo, haber → haya</i>.</li><li>Verbos en <b>-uir</b>: <i>construir → construyo, huir → huyeron</i>.</li><li>La sílaba <b>-yec-</b>: <i>proyecto, inyección, trayecto</i>.</li><li>Tras <b>ad-, dis-, sub-</b>: <i>adyacente, disyuntiva, subyacer</i>.</li><li>Finales en diptongo átono: <i>rey, hoy, muy, ley</i> (y <i>reyes, leyes</i>).</li></ul>
<p class="ojo">⚠️ Cambian de significado: <b>cayó</b> (caer) / <b>calló</b> (callar); <b>arroyo</b> (río) / <b>arrolló</b> (arrollar); <b>rayar</b> / <b>rallar</b>; <b>vaya</b> / <b>valla</b>; <b>haya</b> / <b>halla</b>.</p>`,
  reales: [],
  items: [
    "bocadillo|bocadiyo|Se comió el bocadillo en el patio.",
    "pasillo|pasiyo|No se puede correr por el pasillo.",
    "orilla|oriya|Dejamos las toallas en la orilla.",
    "cuello|cueyo|Llevaba una bufanda al cuello.",
    "botella|boteya|Rellena la botella antes de salir.",
    "muelle|mueye|Los pescadores esperaban en el muelle.",
    "brillaba|briyaba|La luna brillaba sobre los tejados.",
    "aullaba|auyaba/ahullaba|Un perro aullaba a lo lejos.",
    "lluvia|yuvia|La lluvia inundó el garaje.",
    "llanura|yanura|El tren cruzaba una gran llanura.",
    "oyó|olló/hoyó|Nadie oyó el timbre.",
    "oyeron|olleron|Los vecinos oyeron un golpe.",
    "leyendo|lellendo|Pasó la tarde leyendo cómics.",
    "leyeron|lelleron|Leyeron el comunicado en voz alta y luego lo leyeron otra vez.",
    "construyeron|construlleron|Los romanos construyeron este puente.",
    "huyó|hulló/uyó|El ladrón huyó por la azotea.",
    "destruyó|destrulló|El incendio destruyó dos naves.",
    "yendo|llendo|Se cayó yendo al instituto.",
    "proyecto|prollecto|Presentaron el proyecto el viernes.",
    "trayecto|trallecto|El trayecto dura cuarenta minutos.",
    "inyección|inllección/inyeción|Le pusieron una inyección en el brazo.",
    "desayuno|desalluno|El desayuno se sirve hasta las diez.",
    "ayuda|alluda|Pidió ayuda para mover el armario.",
    "arroyo|arrollo|Bebimos agua del arroyo.",
    "cayó|calló|El jarrón se cayó de la estantería.",
    "calló|cayó|Al ver al director, todo el mundo se calló.",
    "rallado|rayado|Pon queso rallado sobre la pasta.",
    "rayado|rallado|El disco estaba rayado y saltaba.",
    "valla|vaya|El caballo saltó la valla.",
    "vaya|valla|Dile que vaya a secretaría.",
    "leyes|lelles|El Parlamento aprueba las leyes.",
    "mayoría|malloría/mayoria|La mayoría votó a favor.",
    "apoyo|apollo|Contó con el apoyo de sus amigos."
  ],
  reglas: [
    ["¿Por qué «oyó» se escribe con y?", "Porque el infinitivo, oír, no tiene ni ll ni y", ["Porque acaba en -ó", "Porque viene de «hoy»", "Porque es un pasado"], "Lo mismo pasa con cayó (caer), leyó (leer) o construyó (construir)."],
    ["¿Y por qué «calló» (dejó de hablar) va con ll?", "Porque viene de callar", ["Porque viene de caer", "Porque es aguda", "Porque acaba en vocal"], "Se mantiene la ll del infinitivo."],
    ["Las palabras acabadas en -illo, -illa se escriben…", "con ll", ["con y", "con ll o con y, según la zona", "con y si son diminutivos"], "Pasillo, orilla, ventanilla."],
    ["¿Qué frase está bien escrita?", "Espero que haya sitio detrás de la valla.", ["Espero que halla sitio detrás de la valla.", "Espero que haya sitio detrás de la vaya.", "Espero que halla sitio detrás de la vaya."], "Haya, de haber; valla, cerca."],
    ["¿Cuál es el plural de «ley»?", "leyes", ["leis", "lelles", "leys"], "La y final pasa a sonar como consonante y se mantiene: rey, reyes."]
  ]
},
{
  id: "dzc", ic: "🎺", t: "-D / -Z final, C / CC y plurales en -CES", rep: true,
  teoria: `
<h4>¿-d o -z al final?</h4>
<p>Haz el <b>plural</b>: si acaba en <b>-des</b>, con d (<i>verdades → verdad</i>); si acaba en <b>-ces</b>, con z (<i>luces → luz</i>).</p>
<p>El imperativo de <i>vosotros</i> acaba en <b>-d</b>: <i>venid, callad, escuchad</i>.</p>
<h4>Z delante de a, o, u; C delante de e, i</h4>
<p class="ej">lápiz → lápices · vez → veces · cruzar → crucé · empezar → empecemos</p>
<h4>¿-ción o -cción?</h4>
<p>Con <b>cc</b> si en la familia hay una palabra con el grupo <b>-ct-</b>: <i>acto → acción, director → dirección, lector → lección</i>. Si no, con una sola c: <i>canción, relación</i>.</p>
<p class="ojo">⚠️ Tienen cc aunque no se vea el grupo -ct-: <i>cocción, succión, confección, fricción</i>. Y <b>objeto → objeción</b>, <b>sujeto → sujeción</b> llevan una sola c.</p>`,
  reales: [],
  items: [
    "verdad|verdaz/verdat|Prefiero que me digas la verdad.",
    "ciudad|ciudaz/ciutat|La ciudad celebra su fiesta mayor.",
    "juventud|juventuz/juventut|Pasó la juventud en el extranjero.",
    "salud|saluz/salut|Caminar es bueno para la salud.",
    "pared|parez/paret|Colgó el mapa en la pared.",
    "red|rez/ret|La pelota tocó la red.",
    "Venid|Veniz/Venir|Venid todos a la mesa.",
    "Escuchad|Escuchaz/Escuchar|Escuchad un momento, por favor.",
    "luz|lud/lus|Apaga la luz al salir.",
    "feliz|felid/felis|Se la veía muy feliz.",
    "timidez|timided/timides|Venció la timidez y salió a cantar.",
    "ajedrez|ajedred/ajedres|Juegan al ajedrez en el recreo.",
    "peces|pezes/peses|El acuario tiene cien peces.",
    "lápices|lápizes/lapices|Trae lápices de colores.",
    "veces|vezes/veses|Lo repitió tres veces.",
    "cruces|cruzes/cruses|No cruces sin mirar.",
    "empecé|empezé/empece|Ayer empecé una serie nueva.",
    "acción|ación/accion|Es una película de acción.",
    "dirección|direción/direccion|Apunta la dirección del local.",
    "lección|leción/leccion|Aprendimos la lección.",
    "traducción|tradución/traduccion|La traducción es excelente.",
    "protección|proteción/proteccion|Usa crema de protección solar.",
    "infección|infeción/infeccion|La herida tenía una infección.",
    "redacción|redación/redaccion|Entregó la redacción a tiempo.",
    "relación|relacción/relacion|No hay relación entre los dos casos.",
    "canción|cancción/cancion|Esa canción suena en todas partes.",
    "objeción|objección/objecion|Nadie puso ninguna objeción.",
    "inflación|inflacción/inflacion|La inflación encarece la compra.",
    "discreción|discrección/discrecion|Agradecemos vuestra discreción.",
    "afición|aficción/aficion|Su mayor afición es la pesca."
  ],
  reglas: [
    ["¿Cómo se sabe si una palabra acaba en -d o en -z?", "Formando el plural: -des o -ces", ["Por el género", "Pronunciándola más fuerte", "Contando las sílabas"], "Redes → red; peces → pez."],
    ["¿Por qué «lección» lleva cc?", "Porque existe «lector», con -ct-", ["Porque es aguda", "Porque acaba en -ción", "Porque viene de «leer», con dos e"], "Acto → acción, director → dirección, lector → lección."],
    ["¿Qué serie está bien escrita?", "traducción, relación, objeción", ["tradución, relación, objeción", "traducción, relacción, objeción", "traducción, relación, objección"], "Traductor tiene -ct-; relato y objeto, no."],
    ["¿Qué imperativo es correcto para «vosotros»?", "¡Callad ya!", ["¡Callar ya!", "¡Callaz ya!", "¡Callat ya!"], "El infinitivo no sirve para dar una orden a «vosotros»."],
    ["El plural de «juez» es…", "jueces", ["juezes", "jueses", "juedes"], "Delante de e, el sonido se escribe con c."]
  ]
},
{
  id: "mnx", ic: "🧪", t: "M / N y S / X", rep: true,
  teoria: `
<h4>M o N</h4>
<ul><li>Delante de <b>p</b> y <b>b</b>, siempre <b>m</b>: <i>campo, ambulancia, imposible</i>.</li><li>Delante de <b>v</b> y <b>f</b>, siempre <b>n</b>: <i>invierno, enviar, confuso</i>.</li><li>Delante de n: <b>mn</b> en <i>alumno, himno, columna, gimnasio</i>; <b>nn</b> en palabras con prefijo: <i>innecesario, innovar, connotación</i>.</li></ul>
<p class="ojo">⚠️ En catalán se escribe <i>canviar, immens, commoure</i>; en castellano, <b>cambiar, inmenso, conmover</b>. La doble mm no existe.</p>
<h4>S o X</h4>
<ul><li>Con <b>x</b>: los prefijos <b>ex-</b> y <b>extra-</b> (<i>exponer, extraescolar</i>), <b>expl-</b> y <b>expr-</b> (<i>explorar, exprimir</i>), menos <i>esplendor, espliego</i>.</li><li>Con <b>s</b>: <i>espontáneo, estructura, estricto, escéptico, espectáculo</i>.</li><li>Con <b>xc</b> delante de e, i: <i>excelente, excepción, excitar</i>.</li></ul>`,
  reales: [],
  items: [
    "ambulancia|anbulancia/anvulancia|La ambulancia llegó en cinco minutos.",
    "imposible|inposible/impossible|Era imposible aparcar en el centro.",
    "campeona|canpeona|Es la campeona de Cataluña.",
    "invierno|imvierno/inbierno|Este invierno ha nevado poco.",
    "enviado|emviado/enbiado|Ya he enviado el trabajo.",
    "envidia|embidia/emvidia|Le tenía envidia a su hermano.",
    "cambiar|canviar/canbiar|Quiere cambiar de peinado.",
    "inmenso|immenso/imenso|Delante teníamos un valle inmenso.",
    "conmovió|commovió/comovió|La carta conmovió a toda la familia.",
    "inmediato|immediato/imediato|El efecto fue inmediato.",
    "alumno|alunno/alugno|Cada alumno trajo un objeto.",
    "gimnasio|ginnasio/gimnasi|El gimnasio cierra en agosto.",
    "columna|colunna|Se apoyó en una columna.",
    "innecesario|inecesario/imnecesario|Fue un gasto innecesario.",
    "innovador|inovador/imnovador|Es un método muy innovador.",
    "confusión|comfusión/confución|Hubo una gran confusión en la salida.",
    "espontáneo|expontáneo/espontaneo|El aplauso fue espontáneo.",
    "estructura|extructura/estrutura|La estructura del texto es clara.",
    "estricto|extricto|Tenía un horario muy estricto.",
    "espectáculo|expectáculo/espectaculo|El espectáculo empieza a las nueve.",
    "escéptico|excéptico/esceptico|El médico se mostró escéptico.",
    "esplendor|explendor|El palacio recuperó su esplendor.",
    "excelente|escelente/exelente|Hicieron un trabajo excelente.",
    "excepción|escepción/excepcion|No haremos ninguna excepción.",
    "exponer|esponer|Mañana les toca exponer.",
    "extraescolar|estraescolar/extra-escolar|Tiene una actividad extraescolar.",
    "próximo|prósimo/proximo|El próximo tren sale a las seis.",
    "auxilio|ausilio|Se oían gritos de auxilio.",
    "expresión|espresión/expresion|Tenía una expresión de sorpresa."
  ],
  reglas: [
    ["¿Qué letra va siempre delante de v?", "n", ["m", "n o m, según la palabra", "ninguna"], "Invierno, enviar, convivir."],
    ["¿Cuál es la forma castellana del catalán «commoure»?", "conmover", ["commover", "comover", "commober"], "La doble mm no existe en castellano: nm."],
    ["¿Qué palabra lleva nn?", "innecesario", ["inmoral", "gimnasia", "conmoción"], "Prefijo in- + necesario."],
    ["¿Qué serie está bien escrita?", "espontáneo, estricto, excelente", ["expontáneo, estricto, excelente", "espontáneo, extricto, excelente", "espontáneo, estricto, escelente"], "«Expontáneo» y «extricto» son ultracorrecciones muy frecuentes."],
    ["Las palabras que empiezan por el prefijo «extra-» se escriben…", "con x", ["con s", "con s delante de consonante", "con cs"], "Extraescolar, extraordinario, extraterrestre."]
  ]
},
{
  id: "par", ic: "🎭", t: "Parónimos: palabras que se parecen", rep: true,
  teoria: `
<p>Los <b>parónimos</b> se parecen en la forma, pero significan cosas distintas. El corrector del móvil no los detecta, porque las dos palabras existen.</p>
<div class="taula-ample"><table class="tt"><tr><th>Palabra</th><th>Significado</th></tr>
<tr><td><b>actitud</b> / <b>aptitud</b></td><td>manera de comportarse / capacidad</td></tr>
<tr><td><b>infringir</b> / <b>infligir</b></td><td>no cumplir una norma / causar un daño</td></tr>
<tr><td><b>prejuicio</b> / <b>perjuicio</b></td><td>opinión previa / daño</td></tr>
<tr><td><b>absorber</b> / <b>absolver</b></td><td>chupar un líquido / declarar inocente</td></tr>
<tr><td><b>adoptar</b> / <b>adaptar</b></td><td>hacer propio / ajustar</td></tr>
<tr><td><b>espirar</b> / <b>expirar</b></td><td>soltar aire / morir, acabarse un plazo</td></tr>
<tr><td><b>especia</b> / <b>especie</b></td><td>condimento / grupo de seres vivos</td></tr>
<tr><td><b>eminente</b> / <b>inminente</b></td><td>que destaca / a punto de ocurrir</td></tr>
<tr><td><b>apertura</b> / <b>abertura</b></td><td>acto de abrir / hueco</td></tr>
<tr><td><b>cesto</b> / <b>sexto</b></td><td>canasta / ordinal</td></tr></table></div>`,
  reales: [],
  items: [
    "actitud|aptitud|Mejora tu actitud: no paras de interrumpir.",
    "aptitudes|actitudes|Hizo un test para medir sus aptitudes musicales.",
    "infringir|infligir|Lo multaron por infringir las normas de tráfico.",
    "infligir|infringir|El huracán puede infligir graves daños a la isla.",
    "prejuicios|perjuicios|Juzgar sin conocer es propio de personas con prejuicios.",
    "perjuicio|prejuicio|La sequía causó un gran perjuicio a los agricultores.",
    "absorbe|absuelve|Esta esponja absorbe mucha agua.",
    "absolvió|absorbió|El juez absolvió al acusado.",
    "adoptaron|adaptaron|Adoptar es una responsabilidad: ellos adoptaron un perro abandonado.",
    "adaptaron|adoptaron|Los guionistas adaptaron la novela al cine.",
    "expira|espira|El plazo de matrícula expira el viernes.",
    "especias|especies|El curri es una mezcla de especias.",
    "especie|especia|El lince ibérico es una especie protegida.",
    "eminente|inminente|Ramón y Cajal fue un eminente científico.",
    "inminente|eminente|Evacuaron la zona ante el inminente desprendimiento.",
    "apertura|abertura|La apertura del museo será en mayo.",
    "abertura|apertura|El gato se coló por una abertura del muro.",
    "sexto|cesto|Viven en el sexto piso.",
    "cesto|sexto|Echa la ropa sucia al cesto.",
    "accesible|asequible|La rampa hace que el edificio sea accesible para todos.",
    "asequible|accesible|Es un móvil de precio asequible.",
    "costumbre|costumbrismo|Tiene la costumbre de llegar pronto.",
    "destornillar|desternillar|Necesito una herramienta para destornillar la tapa.",
    "desternillamos|destornillamos|Con aquel chiste nos desternillamos de risa.",
    "alusión|elusión|En el discurso hizo alusión a su maestra.",
    "relevar|revelar|El entrenador decidió relevar al portero lesionado."
  ],
  reglas: [
    ["¿Qué son los parónimos?", "Palabras de forma parecida y significado distinto", ["Palabras que significan lo mismo", "Palabras que suenan exactamente igual", "Palabras de significado contrario"], "No los confundas con los homófonos, que suenan igual: vaya / valla."],
    ["¿Qué frase es correcta?", "Tiene aptitudes para el dibujo.", ["Tiene actitudes para el dibujo porque es hábil.", "Su aptitud en clase es muy grosera.", "Mostró una aptitud violenta."], "Aptitud es capacidad; actitud, comportamiento."],
    ["Quien no respeta una ley, la…", "infringe", ["inflige", "infrinje", "inflinge"], "«Inflingir» no existe: es una mezcla de infringir e infligir."],
    ["«Me parto de risa» equivale a…", "Me desternillo de risa", ["Me destornillo de risa", "Me desatornillo de risa", "Me desentornillo de risa"], "Viene de «ternilla» (cartílago), no de «tornillo»."],
    ["Una opinión formada antes de conocer algo es un…", "prejuicio", ["perjuicio", "projuicio", "enjuicio"], "Pre- + juicio: juicio previo."]
  ]
},
{
  id: "punt", ic: "⏸️", t: "Puntuación", rep: true,
  teoria: `
<h4>La coma: obligatoria</h4>
<ul><li><b>Enumeraciones</b>: <i>Trae pan, queso y fruta</i>.</li><li><b>Vocativos</b> (la persona a quien hablas): <i>Marta, ven</i>. <i>Hola, Marta</i>.</li><li><b>Incisos y explicaciones</b>: <i>Mi tía, que vive en Olot, vendrá mañana</i>.</li><li><b>Conectores</b>: <i>Sin embargo, no vino</i>.</li><li>Delante de <b>pero, aunque, sino, así que</b>.</li><li>Si la subordinada va <b>delante</b>: <i>Cuando llegues, llámame</i>.</li></ul>
<h4>La coma: prohibida</h4>
<p>Nunca entre el <b>sujeto</b> y el <b>verbo</b>: <s>Los alumnos de cuarto, salieron tarde</s>.</p>
<h4>Punto y coma</h4>
<p>Separa frases muy relacionadas o enumeraciones que ya tienen comas.</p>
<h4>Dos puntos</h4>
<p>Anuncian una enumeración, una cita o una explicación. Tras el saludo de una carta: <i>Querida Ana:</i></p>
<h4>Interrogación y exclamación</h4>
<p>En castellano se abren y se cierran: <b>¿…?</b>, <b>¡…!</b>. Detrás del signo de cierre no se pone punto.</p>
<p class="ojo">⚠️ Una coma cambia el sentido: <i>No quiero ir</i> / <i>No, quiero ir</i>.</p>`,
  reales: [], items: [],
  reglas: [
    ["¿Qué frase está bien puntuada?", "Los vecinos del tercero hacen mucho ruido.", ["Los vecinos del tercero, hacen mucho ruido.", "Los vecinos, del tercero hacen mucho ruido.", "Los vecinos del tercero hacen, mucho ruido."], "No se pone coma entre el sujeto y el verbo, aunque el sujeto sea largo."],
    ["¿Qué frase está bien puntuada?", "Pablo, cierra la puerta.", ["Pablo cierra, la puerta.", "Pablo, cierra, la puerta.", "Pablo: cierra la puerta"], "Si hablas a Pablo, es un vocativo y va separado por coma."],
    ["¿Cómo empieza bien un correo?", "Hola, Lucía:", ["Hola Lucía.", "Hola Lucía,", "Hola: Lucía,"], "Coma ante el vocativo y dos puntos tras el saludo."],
    ["¿Qué frase está bien puntuada?", "Quería venir, pero perdió el tren.", ["Quería venir pero, perdió el tren.", "Quería venir, pero, perdió el tren.", "Quería, venir pero perdió el tren."], "La coma va delante de «pero», no detrás."],
    ["¿Qué frase está bien puntuada?", "Cuando acabes el examen, repásalo.", ["Cuando acabes, el examen repásalo.", "Cuando, acabes el examen, repásalo.", "Cuando acabes el examen; repásalo."], "Subordinada delante de la principal: coma al final de la subordinada."],
    ["¿Qué frase está bien puntuada?", "En la mochila llevaba lo básico: agua, fruta y un mapa.", ["En la mochila llevaba lo básico, agua: fruta y un mapa.", "En la mochila llevaba: lo básico agua, fruta y un mapa.", "En la mochila llevaba lo básico; agua fruta, y un mapa."], "Los dos puntos anuncian la enumeración."],
    ["¿Qué frase está bien puntuada?", "¿Has visto mis gafas?", ["Has visto mis gafas?", "¿Has visto mis gafas?.", "¿Has visto mis gafas."], "Se abren y se cierran los signos, y detrás no hay punto."],
    ["¿Cuál significa que SÍ quiere jugar?", "No, quiero jugar.", ["No quiero jugar.", "No quiero, jugar.", "No quiero jugar, no."], "La coma separa la respuesta «no» del resto de la frase."],
    ["«Los alumnos, que habían estudiado, aprobaron» quiere decir que…", "habían estudiado todos", ["solo aprobaron los que estudiaron", "nadie había estudiado", "no se sabe quién aprobó"], "Entre comas es una explicación sobre todos. Sin comas, selecciona solo a los que estudiaron."],
    ["¿Qué frase está bien puntuada?", "Llovía mucho; sin embargo, salieron.", ["Llovía mucho sin embargo salieron.", "Llovía mucho, sin embargo salieron.", "Llovía, mucho sin embargo, salieron."], "Punto y coma (o punto) delante del conector y coma detrás."],
    ["¿Qué enumeración está bien puntuada?", "Compró tomates, cebollas y arroz.", ["Compró tomates, cebollas, y arroz.", "Compró, tomates cebollas y arroz.", "Compró tomates; cebollas, y arroz."], "Delante de la «y» final de una enumeración sencilla no va coma."],
    ["¿Qué frase está bien puntuada?", "Girona, capital de la provincia, tiene cuatro ríos.", ["Girona, capital de la provincia tiene cuatro ríos.", "Girona capital de la provincia, tiene cuatro ríos.", "Girona capital, de la provincia tiene cuatro ríos."], "El inciso lleva dos comas: una al abrir y otra al cerrar."],
    ["¿Qué cita está bien puntuada?", "El conserje dijo: «Está cerrado».", ["El conserje dijo, «Está cerrado.»", "El conserje dijo «está cerrado».", "El conserje: dijo «Está cerrado»."], "Dos puntos, comillas, mayúscula inicial y el punto detrás de las comillas."],
    ["Después de los puntos suspensivos…", "no se añade ningún punto", ["se añade otro punto", "siempre va mayúscula", "va siempre una coma"], "Son tres puntos exactos. Si la frase sigue, se continúa en minúscula."]
  ]
}
);
// Textos de repaso general (de redacción propia)
ORTO.textos.push(
  "El domingo {subímos|subimos} hasta la ermita. El camino era {facil|fácil}, pero {havía|había} llovido y el suelo estaba lleno de barro. {Tambien|También} nos {perdímos|perdimos} un rato, porque nadie {savía|sabía} leer el mapa.",
  "Mi abuela {trabajava|trabajaba} en una {fabrica|fábrica} de corcho. Cada {dia|día} se levantaba a las cinco y {hiba|iba} andando con sus compañeras. Dice que {hera|era} un trabajo duro, pero que {alli|allí} hizo grandes amigas.",
  "El {proximo|próximo} viernes el grupo de teatro {actua|actúa} en el instituto. El {expectáculo|espectáculo} dura una hora y es una {tradución|traducción} de una obra inglesa. {Benid|Venid} pronto: las {vutacas|butacas} se llenan enseguida.",
  "Anoche se {calló|cayó} un {arbol|árbol} en medio de la calle. Los bomberos {trageron|trajeron} una grúa y lo {retiráron|retiraron} en dos horas. No {ubo|hubo} heridos, pero el {vehiculo|vehículo} de un vecino quedó destrozado.",
  "Me gusta leer {por que|porque} aprendo cosas sin darme cuenta. {Aveces|A veces} me quedo {asta|hasta} las doce con la {lus|luz} encendida. Mi padre dice que {deberia|debería} dormir {mas|más}, y {quizas|quizás} tiene razón.",
  "El río {cruzava|cruzaba} el valle y {alimentava|alimentaba} los {canpos|campos}. En verano los niños se {bañavan|bañaban} en la {oriya|orilla} y construían presas con piedras. Hoy el agua {a|ha} bajado tanto que {apénas|apenas} cubre los pies."
);
