// =============================================================================
// Mapas mentales de castellano (23.12.2026) · redacción propia
// Los usan el Taller de ortografía (4.º y 1.º) y la página jocs/repaso/.
// Formato: @id|icono|título|grupo|unidades del taller (4:… 1:…)|nivel del repaso en Preguntes
//          - Rama: línea; línea     (*negrita*)          ! aviso
// =============================================================================
(function () {
const TXT = `
@acento|✍️|Agudas, llanas y esdrújulas|Ortografía|4:tilde 1:tilde|
- Paso 1: Di la palabra en voz alta; Busca la *sílaba fuerte*
- Agudas (última): Tilde si acaban en *vocal, -n, -s*; café, camión, jamás; sin tilde: reloj, verdad
- Llanas (penúltima): Tilde si *no* acaban en vocal, -n, -s; árbol, fútbol, lápiz; sin tilde: casa, joven
- Esdrújulas (antepenúltima): Tilde *siempre*; música, teléfono, héroe
- Plurales con trampa: joven → *jóvenes*; examen → *exámenes*; camión → *camiones*
- Monosílabos: Sin tilde: *fue, dio, vio, fe*; salvo la diacrítica
! En castellano solo existe la tilde ´. Ni à, ni è, ni ò.
@pasado|⏪|La tilde en el pasado|Ortografía|1:pas|
- Él, ella: Aguda en vocal: *decidió, comió, empujó*
- Yo: También: *decidí, comí, llegué*
- Sin tilde: Monosílabos: *fue, fui, dio, vio*
- Ellos: Llana en -n, sin tilde: *decidieron, comieron*
- Cambia el sentido: yo *hablo* (ahora); él *habló* (ayer)
- Truco: Di «ayer…» delante; si la fuerza cae al final, tilde
! consiguió, siguió: con «gu» y con tilde.
@hiatos|🌊|Diptongos e hiatos|Ortografía|4:ia 4:hia 1:ia|
- Vocales: Abiertas: *a, e, o*; Cerradas: *i, u*
- Diptongo: Una sílaba; tilde en la abierta: *después, camión*
- Triptongo: Tres vocales, una sílaba: *averiguáis, buey*
- Hiato de dos abiertas: Reglas generales: *poeta, aéreo, león*
- Hiato con í, ú tónicas: Tilde *siempre*: *país, baúl, reúne*
- En los verbos: Imperfecto: *tenía, sabían*; Condicional: *podría, serían*
- La h no cuenta: *búho, prohíbe, vehículo*
! ui, iu son siempre diptongo: huida, ruido y construido van sin tilde; cuídate la lleva por ser esdrújula.
@diacritica|❓|Tilde diacrítica|Ortografía|4:diac|
- él / el: *Él* vino; *el* coche
- tú / tu, mí / mi: *Tú* sabes; *tu* casa; para *mí*; *mi* libro
- sí / si, sé / se: Dijo que *sí*; *si* llueve; no *sé*; *se* fue
- más / mas: *más* = cantidad; *mas* = pero
- té / te, dé / de: una taza de *té*; *te* veo; que me *dé* algo; caja *de* cartón
- aún / aun: *aún* = todavía; *aun* = incluso
- Preguntas y exclamaciones: *qué, quién, cómo, dónde, cuándo, cuánto*; también indirectas: No sé *dónde* está
! «ti» no lleva tilde nunca. «solo» tampoco la necesita.
@catalanas|🚫|Tildes que no existen en castellano|Ortografía|4:grave 1:grave|
- Sin acento grave: però → *pero*; és → *es*; què → *que / qué*
- Acabadas en -ia: història → *historia*; família → *familia*; Rússia → *Rusia*
- Futuro: habrà → *habrá*; serà → *será*
- Verbos: són → *son*; fué → *fue*; hicierón → *hicieron*
- Conjunción: i → *y*; tu i jo → *tú y yo*
- Revisa: Relee solo buscando tildes; ¿alguna va hacia la izquierda?
! Una tilde de más también es falta.
@juntas|🔗|¿Junto o separado?|Ortografía|4:junt|
- porque: Causa, responde: No fui *porque* llovía
- por qué: Pregunta: ¿*Por qué* lloras?; No sé *por qué* lloras
- el porqué: El motivo; lleva artículo: *el porqué* de todo
- por que: = por el cual: la razón *por que* vino
- sino / si no: no es rojo, *sino* azul; *si no* vienes, me voy
- Siempre separado: *a veces, o sea, sobre todo, a través, en serio*
- también / tan bien: yo *también* voy; lo hace *tan bien*
- asimismo / a sí mismo: *asimismo* = además; se peina *a sí mismo*
! al, del y desde: juntos (a el → al; des de → desde).
@bv|🅱️|B y V|Ortografía|4:bv 1:bv|
- Imperfectos -aba: Con *b*: cantaba, estaban; y *iba, íbamos*
- Verbos con B: -bir y -buir: escribir, contribuir; menos *hervir, servir, vivir*
- br, bl, m+b: Con *b*: abrir, hablar, cambio
- tuvo, estuvo, anduvo: Con *v*: tuviera, estuviese
- n+v, d+v, b+v: Con *v*: enviar, advertir, obvio
- Adjetivos -ivo, -ave, -eve: Con *v*: positivo, suave, leve
- Familias: nuevo → novedad; haber → había
! Del catalán no te fíes: cavall → caballo; govern → gobierno; provar → probar.
@h|🔇|La H|Ortografía|4:h 1:h|
- haber y hacer: Siempre con h: *ha, había, hecho, hizo*
- ha / a: *ha* + participio: ha venido; *a* + lugar o infinitivo: va a venir
- hecho / echo: *hecho*, de hacer; *echo, echar*, de tirar: sin h
- ahí / hay / ay: *ahí*, lugar; *hay*, existe; *¡ay!*, dolor
- hue-, hie-, hui-: hueso, hielo, huir
- Prefijos: *hiper-, hidro-, hemi-, homo-*
- Sin h: iban, orfanato, óseo, oquedad
! huérfano, hueso y hueco llevan h; orfanato, óseo y oquedad, no.
@gj|🔠|G, J, GU y QU|Ortografía|4:gj 1:gj|
- -aje, -jero, -jería: Con *j*: viaje, extranjero, conserjería; menos *ligero*
- Verbos -ger, -gir: Con *g* ante e, i: coger, elegir; *j* ante a, o: cojo, elija
- Excepciones: *tejer, crujir* y sus derivados
- Pasados con J: dije, trajeron, condujo
- geo-, -logía, -gen: Con *g*: geografía, biología, imagen
- gue, gui: sigue, guitarra; con diéresis: *pingüino, vergüenza*
- que, qui: quieres, quemar; pero *cuando, cuatro*, con c
! viatge → viaje; missatge → mensaje; estranger → extranjero.
@xs|🧪|S / X y M / N|Ortografía|4:gj 4:mnx|
- ex-, extra-: Con *x*: exponer, extraescolar
- expl-, expr-: Con *x*: explicar, expresar; menos *esplendor*
- Con S, aunque engañen: *espontáneo, estricto, estructura, espectáculo*
- xc + e, i: *excelente, excepción, excitar*
- mp, mb: Siempre *m*: campo, ambulancia
- nv, nf: Siempre *n*: enviar, confuso
- mn / nn: *mn*: alumno, columna; *nn*: innecesario, innovar
! No existe la mm: immens → inmenso; commoure → conmover.
@cz|🐝|C, Z, CC y -D final|Ortografía|4:dzc 1:cz|
- z + a, o, u: zapato, cazo, zumo
- c + e, i: cena, cine; vez → *veces*; empezar → *empecé*
- ¿-d o -z?: Haz el plural: *redes* → red; *peces* → pez
- Órdenes a vosotros: Con *d*: venid, callad, escuchad
- -cción: Si hay *-ct-* en la familia: director → *dirección*
- -ción: Si no: *relación, canción, objeción*
- Con s: *quiso, casa, pasar*
! No existen ç, ss ni -tut: pissarra → pizarra; actitut → actitud.
@lly|☔|LL / Y|Ortografía|4:lly|
- -illo, -illa: Con *ll*: pasillo, orilla
- -alle, -ello, -ella: Con *ll*: calle, cuello, botella
- Verbos sin ll ni y: Con *y*: oír → oyó; leer → leyendo; ir → yendo
- Verbos -uir: Con *y*: construyo, huyeron
- -yec-: Con *y*: proyecto, inyección
- Final: *rey, ley, hoy, muy*; plural: reyes, leyes
- Ojo al sentido: *cayó* (caer) / *calló* (callar); *haya* / *halla*; *vaya* / *valla*
! Suenan igual: aquí manda la familia de palabras, no el oído.
@catalan|🧭|Letras y palabras del catalán|Ortografía|4:cat 1:cat|
- qua- → cua-: quan, quando → *cuando*; quatre → *cuatro*
- ç → z, c: feliços → *felices*; començar → *comenzar*
- ny → ñ: ensenyar → *enseñar*; Catalunya → *Cataluña*
- ss → s: passar → *pasar*; possible → *posible*
- tx → ch: mutxas → *muchas*; lutxar → *luchar*
- canvi → cambio: canviar → *cambiar*; pero *enviar, invierno*, con nv
- l', d', s': l'amic → *el amigo*; s'escriu → *se escribe*
- i → y: tú *y* yo
! Al releer, busca ç, ny, ss y tx: en castellano no existen.
@mayus|🔝|Mayúsculas y minúsculas|Ortografía|4:may|
- Mayúscula: Tras punto; nombres propios; *España, Marta*
- Hechos históricos: *Guerra Civil, Segunda República*
- Instituciones y siglas: *Cruz Roja, ONU*; el Parlamento
- Minúscula, días y meses: *lunes, enero, primavera*
- Minúscula, gentilicios e idiomas: *español, catalana, ruso*
- Títulos de obras: Solo la primera: *Historia de una escalera*
! Las mayúsculas también llevan tilde: África, Óscar.
@yeou|🔀|Y → E · O → U|Ortografía|4:ye|
- y → e: Ante sonido *i-*: padres *e* hijos; España *e* Italia
- Se mantiene y: Ante hie-, ia-: agua *y* hielo
- o → u: Ante *o-, ho-*: siete *u* ocho; mujer *u* hombre
- Se mantiene y en preguntas: ¿*Y* Inés?
- Con cifras: Sin tilde: *3 o 4*
- Truco: Lee en voz alta; ¿chocan dos vocales iguales?
! Nunca «i» sola: es catalán.
@enclit|📎|Pronombres pegados al verbo|Ortografía|4:encl 1:encl|
- Detrás: juntos: *decirlo, quedarse, míralo*
- Sin guion: quedar-se → *quedarse*
- Delante: separados: *se queda, lo dice*
- Con qué formas: Infinitivo, gerundio e imperativo
- Tildes: Cuenta la palabra entera: *dímelo, diciéndole*; dame, sin tilde
- Pierden letra: *sentaos* (sentad + os); *vámonos*
! No existe el apóstrofo: s'escribe → se escribe.
@verbos|🔁|Verbos difíciles|Ortografía|4:verb|
- haber impersonal: Singular: *había* muchos; *hubo* problemas
- Tú, en pasado: Sin -s: *viniste, dijiste*
- Pasados irregulares: *anduvo, cupo, trajo, condujo*
- Órdenes a vosotros: *venid, sentaos*
- Condición: Si *tuviera*, iría (no «si tendría»)
- Participios: *escrito, roto, vuelto, hecho*
- Subjuntivo: *haya* (no «haiga»); que *vayamos*
! «Habían muchas personas» es incorrecto: había muchas personas.
@homof|👯|Homófonos|Ortografía|4:hom|
- haya / halla / allá: haber; encontrar; lugar
- vaya / valla: ir; cerca
- tuvo / tubo: tener; cilindro
- a ver / haber: mirar; verbo
- hecho / echo: hacer; echar
- rebelarse / revelar: sublevarse; descubrir
- bello / vello: hermoso; pelo fino
- cayó / calló: caer; callar
! El corrector no los marca: las dos palabras existen. Piensa en el significado.
@paronimos|🎭|Parónimos|Ortografía|4:par|
- actitud / aptitud: comportamiento; capacidad
- infringir / infligir: saltarse una norma; causar daño
- prejuicio / perjuicio: idea previa; daño
- absorber / absolver: chupar; declarar inocente
- adoptar / adaptar: hacer propio; ajustar
- eminente / inminente: que destaca; a punto de pasar
- especia / especie: condimento; grupo de seres vivos
! «Inflingir» no existe.
@compuestas|🧩|Compuestas y -mente|Ortografía|4:comp|
- En una palabra: Reglas generales: *baloncesto, puntapié*
- El primero pierde la tilde: décimo → *decimoséptimo*
- Con guion: Cada parte, la suya: *teórico-práctico*
- -mente: Como el adjetivo: fácil → *fácilmente*; lento → *lentamente*
- Verbo + pronombre: *dímelo, cómpraselo*; dame, hazlo
- Números: *dieciséis, veintidós, veintitrés, veintiséis*
! «pie» no lleva tilde; «ciempiés» y «puntapié», sí.
@puntua|⏸️|Puntuación|Ortografía|4:punt|
- Coma obligatoria: Enumeraciones; llamar a alguien: *Marta, ven*; incisos
- Coma con conectores: *Sin embargo, no vino*; ante *pero, aunque, así que*
- Coma prohibida: Entre *sujeto y verbo*
- Punto y coma: Frases muy unidas; listas que ya tienen comas
- Dos puntos: Enumerar, citar, explicar; saludo de carta: *Querida Ana:*
- ¿? ¡!: Se abren y se cierran; sin punto detrás
- Puntos suspensivos: Son *tres*, y no se añade otro
! Una coma cambia el sentido: No quiero ir / No, quiero ir.
@descripcion|🖼️|La descripción|Textos||0
- Qué es: Decir cómo es alguien o algo
- Punto de vista: *Objetiva*: datos; *Subjetiva*: impresiones
- Tono: Realista; impresionista; *idealizante*; *deformante* (caricatura)
- De personas: *Prosopografía*, físico; *etopeya*, carácter; *retrato*, las dos
- De lugares: *Topografía*; locus amoenus / terribilis
- Lengua: Adjetivos; ser, estar, parecer; presente e *imperfecto*
! Ordena: de lo general al detalle, de arriba abajo o de fuera adentro.
@narracion|📖|La narración|Textos||0
- Narrador externo: 3.ª persona; *omnisciente* (lo sabe todo) u *observador*
- Narrador interno: 1.ª persona; *protagonista* o *testigo*
- Personajes: Protagonista, antagonista, secundarios
- Tiempo: Orden *lineal*; *in medias res*; saltos atrás (*flashback*)
- Ritmo: Rápido: acción; lento: descripción y diálogo
- Espacio: Abierto o cerrado; real o imaginario
- Verbos: *Indefinido* para la acción; *imperfecto* para el fondo
! Autor y narrador no son la misma persona.
@exposicion|💡|La exposición|Textos||1
- Objetivo: *Informar* y explicar, sin opinar
- Divulgativa: Para todo el público; léxico sencillo
- Especializada: Para expertos; *tecnicismos*
- Estructura: *Introducción, desarrollo, conclusión*
- Recursos: Definiciones, ejemplos, cifras, citas, enumeraciones
- Lengua: 3.ª persona; presente; adjetivos especificativos; conectores
! Si el texto quiere convencerte, ya no es solo exposición.
@argumentacion|⚖️|La argumentación|Textos||1
- Tesis: La idea que se *defiende*
- Argumentos objetivos: Datos, hechos probados, lógica, causa y efecto
- Argumentos subjetivos: Experiencia personal, refranes, creencias
- De autoridad: Cita de un experto
- Estructura deductiva: Tesis *al principio*
- Inductiva y encuadrada: Tesis *al final*; al principio *y* al final
- Falacias: Atacar a la persona; «todos lo hacen»; amenazar
! «Todos los de tu barrio sois iguales» no es un argumento: es un prejuicio.
@propiedades|🧱|Propiedades del texto|Textos||2
- Adecuación: ¿A quién, dónde, para qué?; *registro* y tratamiento
- Coherencia: Un *tema* claro; ideas ordenadas y sin contradicciones
- Cohesión: Ideas *enlazadas* con palabras
- Mecanismos: Conectores; sinónimos; pronombres; *elipsis*
- Anáfora y catáfora: Recuerda lo dicho; *anuncia* lo que viene
- Corrección: Ortografía, gramática y puntuación
! Es la plantilla con la que se puntúa una redacción.
@sentidos|🌙|Significado implícito y figurado|Textos||2
- Explícito: Lo que se dice con palabras
- Implícito: Lo que se *da a entender*: «¡Qué frío!» = cierra la ventana
- Literal: El significado propio
- Figurado: Estar en la luna = *despistado*
- Pistas: Contexto, tono, gestos, relación entre los hablantes
- Frases hechas: Andar con ojo; consultarlo con la almohada
! Una frase hecha no se entiende palabra por palabra.
@periodismo|📰|Géneros periodísticos|Textos||3
- Información: *Noticia*, breve y actual; *reportaje*, amplio; entrevista
- Partes de la noticia: Titular, *entradilla*, cuerpo
- Las preguntas: Qué, quién, cuándo, dónde, cómo, por qué
- Opinión: *Editorial*, sin firma; *columna* y artículo, con firma; carta al director
- Mixtos: *Crónica*, informa y valora; *crítica*, juzga una obra
- Lengua: Claridad y 3.ª persona en la noticia; 1.ª y valoraciones en la opinión
! Que un texto salga en el periódico no significa que sea una noticia.
@curriculum|📄|El currículum|Textos||3
- Datos personales: Nombre, correo, teléfono
- Formación: Estudios, centro, fechas
- Experiencia: Empresa, tareas, tiempo
- Otros: Idiomas, informática, voluntariado
- Orden: *Cronológico*, *inverso* o *funcional* (por temas)
- Presentación: Una página; sin faltas; carta de presentación
! Un correo con apodo resta seriedad.
@variedades|🌍|Variedades de la lengua|Lengua||4
- Geográficas (diatópicas): Dialectos; andaluz, canario, español de América
- Sociales (diastráticas): Nivel culto, medio, vulgar; jergas
- De situación (diafásicas): Registro *formal* o *coloquial*
- Lenguas de España: Castellano, *catalán, gallego, euskera*, aranés
- Dialectos históricos del latín: *Asturleonés* (bable) y *aragonés*
- Rasgos: *Seseo*, s por z; *yeísmo*; voseo; pérdida de -d-
! Un dialecto no es hablar mal: todos hablamos alguno.
@simple|🌳|La oración simple|Lengua||5
- Sujeto: *Concuerda* con el verbo; puede estar omitido
- Atributo: Con ser, estar, parecer; se cambia por *lo*
- CD: Se cambia por *lo, la, los, las*
- CI: Se cambia por *le, les*
- CRV: Preposición que *pide* el verbo: confiar en
- CC: Tiempo, lugar, modo, causa…; circunstancias
- CPvo: Adjetivo que concuerda: llegó *cansada*
- CAg: Solo en *pasiva*: por + quien hace la acción
! Me gusta el cine: «el cine» es el sujeto; «me», el CI.
@clases|🗂️|Clases de oración simple|Lengua||5
- Atributivas: Con atributo: Ana *es* alta
- Transitivas: Con CD: leo *un cómic*
- Intransitivas: Sin CD: el tren *llegó*
- Reflexivas y recíprocas: se peina; se escriben (el uno al otro)
- Pasivas: ser + participio: *fue detenido*
- Pasivas reflejas: se + verbo + sujeto: *se venden pisos*
- Impersonales: Sin sujeto: *llueve*; hay ruido; se vive bien
! Se venden pisos (plural, con sujeto) / Se busca a dos testigos (impersonal).
@coordinadas|➕|Yuxtapuestas y coordinadas|Lengua||6
- Yuxtapuestas: Sin nexo, con coma o punto y coma: Llegué, vi, me fui
- Copulativas: *y, e, ni*; suman
- Disyuntivas: *o, u*; eliges
- Adversativas: *pero, sino, sin embargo*; se oponen
- Distributivas: *unas veces… otras*; *ya… ya*
- Explicativas: *es decir, o sea, esto es*; aclaran
- Consecutivas o ilativas: *así que, por tanto, luego*
! Cuenta los verbos: dos verbos conjugados, oración compuesta.
@sustantivas|📦|Subordinadas sustantivas|Lengua||6
- Prueba: Se cambia por *eso*
- Nexos: *que*, *si*, interrogativos; o infinitivo sin nexo
- De sujeto: *Me gusta* que vengas
- De CD: *Dice* que vendrá; *pregunta* si vienes
- De CRV: *Confío* en que venga
- De término: La idea *de* que vuelvas
! Pienso que… (pensar algo) / Me alegro de que… (alegrarse de algo).
@adjetivas|🏷️|Subordinadas adjetivas|Lengua||6
- Prueba: Se cambia por un *adjetivo*
- Antecedente: El nombre al que se refiere: *el libro* que leo
- Nexos: *que, quien, cual, cuyo, donde*
- Especificativas: Sin comas; seleccionan
- Explicativas: Entre comas; añaden
- Función: Todo junto, CN; *que* tiene su función: S, CD…
! «que» pronombre se cambia por «el cual»; «que» conjunción, no.
@adverbiales|🧭|Subordinadas adverbiales|Lengua||7
- Tiempo: *cuando, mientras*; se cambia por *entonces*
- Lugar: *donde*; por *allí*
- Modo: *como, según*; por *así*
- Causa: *porque, ya que, como*
- Finalidad: *para que, a fin de que*
- Condición: *si, a no ser que*
- Concesión: *aunque, a pesar de que*
- Comparativas y consecutivas: *más… que*; *tan… que*
! Como no vino (causa) / Hazlo como quieras (modo).
@semantica|🔎|Relaciones de significado|Léxico y morfología||8
- Sinonimia y antonimia: célebre = famoso; frío ≠ caliente
- Recíprocos: comprar / vender; padre / hijo
- Polisemia: Una palabra, varios sentidos relacionados: *ratón*
- Homonimia: Origen distinto; *homógrafas*: vino, vino; *homófonas*: vaca, baca
- Hiperónimo e hipónimo: *flor* incluye rosa, lirio
- Campo semántico y léxico: Misma categoría; mismo *tema*
- Denotación y connotación: Objetivo; asociaciones personales
- Tabú y eufemismo: *viejo* → persona mayor
! Polisemia: una entrada en el diccionario. Homonimia: varias.
@morfologia|🧬|Estructura de la palabra|Léxico y morfología||9
- Lexema: La raíz, con el significado: *cas*-a
- Morfemas flexivos: Género, número, desinencia verbal
- Prefijos: Delante: *des*hacer, *sub*marino
- Sufijos: Detrás: zapat*ero*, bondad*oso*
- Composición: abrelatas; teórico-práctico; *ojo de buey*
- Siglas y acrónimos: ONU, AVE, *láser*
- Locuciones: a toda prisa; debido a; con tal que
! Parasíntesis: prefijo y sufijo a la vez: en-roj-ecer.
@perifrasis|⚙️|Perífrasis verbales|Léxico y morfología||10
- Forma: Auxiliar + (nexo) + *infinitivo, gerundio o participio*
- Obligación: *tener que, deber, haber de, hay que*
- Posibilidad: *poder, deber de*: Deben de ser las tres
- A punto de o inicio: *ir a, ponerse a, empezar a*
- En curso: *estar, seguir, llevar* + gerundio
- Repetición: *volver a, soler*
- Final: *acabar de, dejar de, terminar de*
! Voy a nadar mañana (perífrasis) / Voy a la piscina a nadar (no lo es).
@s18|🕯️|Siglo XVIII: la Ilustración|Literatura||11
- Contexto: *Siglo de las Luces*; razón y ciencia; despotismo ilustrado
- Neoclasicismo: Reglas, buen gusto, verosimilitud; *enseñar deleitando*
- Ensayo: *Feijoo*, contra las supersticiones; *Jovellanos*, reformas; *Cadalso*, Cartas marruecas
- Poesía: Anacreóntica: Meléndez Valdés; fábulas: *Iriarte y Samaniego*
- Teatro: *Moratín*, El sí de las niñas; regla de las *tres unidades*
- Prerromanticismo: Noches lúgubres, de Cadalso; noche y sentimiento
! Tres unidades: una acción, un lugar, un día.
@romanticismo|🌩️|El Romanticismo|Literatura||12
- Contexto: Primera mitad del XIX; Guerra de la Independencia; liberales y exilio
- Rasgos: *Libertad*, yo, sentimiento; rechazo de las normas
- Naturaleza: Salvaje, nocturna, tormentosa; ruinas
- Poesía: *Espronceda*, Canción del pirata; *Bécquer*, Rimas; *Rosalía de Castro*
- Prosa: Leyendas de Bécquer; *Larra*, artículos; novela histórica
- Teatro: *Zorrilla*, Don Juan Tenorio; *Duque de Rivas*, Don Álvaro
! Bécquer y Rosalía escriben ya en la segunda mitad del siglo.
@realismo|🏙️|Realismo y Naturalismo|Literatura||13
- Contexto: Segunda mitad del XIX; burguesía y proletariado; La Gloriosa, 1868
- Rasgos: Observación, *verosimilitud*, detalle; narrador omnisciente
- Galdós: Fortunata y Jacinta; *Episodios nacionales*
- Clarín: *La Regenta*; la vida en Vetusta
- Valera: *Pepita Jiménez*
- Naturalismo: *Determinismo*: herencia y ambiente; Zola
- Pardo Bazán: *Los pazos de Ulloa*
! El naturalismo es un realismo con pretensión científica.
@modernismo|🦢|Modernismo y grupo del 98|Literatura||14
- Contexto: 1898: pérdida de *Cuba, Puerto Rico y Filipinas*
- Modernismo: Belleza, musicalidad, evasión, símbolos
- Rubén Darío: *Azul…*; Prosas profanas; el cisne
- Grupo del 98: Preocupación por *España*; Castilla; estilo sobrio
- Machado: Soledades; *Campos de Castilla*
- Unamuno y Baroja: *Niebla*; *El árbol de la ciencia*, La busca
- Azorín y Valle-Inclán: Castilla; *Luces de bohemia* y el esperpento
! Esperpento: deformar la realidad para mostrarla mejor.
@plata|🎨|Novecentismo, vanguardias y 27|Literatura||15
- Novecentismo: Ortega y Gasset; *Juan Ramón Jiménez*, poesía pura
- Vanguardias: Ruptura; futurismo, *surrealismo*, creacionismo, ultraísmo
- Generación del 27: Tradición y vanguardia; homenaje a *Góngora*, 1927
- Lorca: *Romancero gitano*; Poeta en Nueva York; Bodas de sangre
- Alberti, Salinas, Guillén: Marinero en tierra; La voz a ti debida; Cántico
- Cernuda, Aleixandre: La realidad y el deseo; Espadas como labios
- Miguel Hernández: *Viento del pueblo*; Cancionero y romancero de ausencias
! Nobel: Benavente (1922), Juan Ramón (1956), Aleixandre (1977).
@novela|📚|La novela desde 1936|Literatura||16
- Años 40: Existencial y *tremendista*; Cela, La familia de Pascual Duarte; Laforet, *Nada*
- Años 50: Novela *social*; Cela, *La colmena*; Sánchez Ferlosio, El Jarama
- Años 60: *Experimental*; Martín-Santos, Tiempo de silencio; Delibes, Cinco horas con Mario
- Exilio: Sender, Max Aub, Ayala
- Desde 1975: Vuelta a contar historias; Mendoza, La verdad sobre el caso Savolta
- Hoy: Novela histórica, negra, memoria; Almudena Grandes, Marsé, Marías; *microrrelato*
! La censura obligaba a decir las cosas entre líneas.
@teatropoesia|🎬|Teatro y poesía desde 1936|Literatura||17
- Teatro de los 40: Comedia burguesa; humor: *Jardiel Poncela*, *Mihura*
- Teatro social: *Buero Vallejo*, Historia de una escalera (1949); Sastre
- Teatro posterior: Arrabal; Els Joglars; Paloma Pedrero; Sanchis Sinisterra
- Poesía arraigada: Orden y fe; *Luis Rosales*
- Poesía desarraigada: Angustia; *Dámaso Alonso*, Hijos de la ira
- Social y del 50: *Blas de Otero, Celaya*; Gil de Biedma, Ángel González
- Desde los 70: Novísimos; *poesía de la experiencia*: García Montero
! Historia de una escalera: tres generaciones que no consiguen salir.
`;
const neg = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\*([^*]+)\*/g, "<b>$1</b>");
const llista = [];
TXT.trim().split("\n").forEach((l) => {
  const u = llista[llista.length - 1];
  if (l[0] === "@") { const p = l.slice(1).split("|"); llista.push({ id: p[0], ic: p[1], t: p[2], g: p[3], un: p[4] ? p[4].split(" ") : [], niv: p[5] ? Number(p[5]) : null, r: [], o: "" }); }
  else if (l[0] === "-") { const i = l.indexOf(": "); u.r.push([l.slice(2, i), l.slice(i + 2).split(/;\s+/)]); }
  else if (l[0] === "!") u.o = l.slice(2);
});
const CSS = `.mm{display:grid;grid-template-columns:1fr 11.5rem 1fr;align-items:center;margin:8px 0;font-size:.92rem;line-height:1.35}
.mm-c{background:var(--accent,#b4462c);color:#fff;border-radius:16px;padding:14px 10px;text-align:center;font-weight:700;font-size:1.08rem;line-height:1.25;position:relative;z-index:1}
.mm-c span{display:block;font-size:1.9rem;line-height:1.2}
.mm-col{display:grid;gap:10px;position:relative}
.mm-e{padding-right:22px;border-right:3px solid #d9d4c8}.mm-d{padding-left:22px;border-left:3px solid #d9d4c8}
.mm-r{position:relative;background:#fff;border:2px solid var(--k);border-radius:12px;padding:7px 10px}
.mm-r::after{content:"";position:absolute;top:50%;width:22px;border-top:3px solid var(--k)}
.mm-e .mm-r::after{right:-24px}.mm-d .mm-r::after{left:-24px}
.mm-r strong{display:block;color:var(--k);margin-bottom:2px}.mm-r div{margin:1px 0}
.mm-o{grid-column:1/-1;margin-top:10px;background:#fff4dc;border:1px solid #f2d79a;border-radius:10px;padding:8px 12px}
@media screen and (max-width:680px){.mm{grid-template-columns:1fr}.mm-c{margin-bottom:10px;order:-1}.mm-col,.mm-e,.mm-d{border:0;border-left:3px solid #d9d4c8;padding:0 0 10px 16px;margin-left:8px}.mm-col{padding-bottom:10px}.mm-e .mm-r::after,.mm-d .mm-r::after{left:-18px;right:auto;width:16px}.mm-o{margin-top:10px}}`;
const COL = ["#a63d25", "#2d6a8e", "#3c7a3f", "#8a5a00", "#7a4794", "#0f7370", "#a13563", "#56606b"];
function html(m) {
  const mig = Math.ceil(m.r.length / 2);
  const rama = (r, i) => '<div class="mm-r" style="--k:' + COL[i % COL.length] + '"><strong>' + neg(r[0]) + "</strong>" + r[1].map((x) => "<div>" + neg(x) + "</div>").join("") + "</div>";
  return '<div class="mm" role="group" aria-label="Mapa: ' + neg(m.t) + '"><div class="mm-col mm-e">' + m.r.slice(0, mig).map(rama).join("") + '</div><div class="mm-c"><span aria-hidden="true">' + m.ic + "</span>" + neg(m.t) + '</div><div class="mm-col mm-d">' + m.r.slice(mig).map((r, i) => rama(r, mig + i)).join("") + "</div>" + (m.o ? '<div class="mm-o">⚠️ ' + neg(m.o) + "</div>" : "") + "</div>";
}
const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
window.Mapas = { llista, html, per: (curs, unitat) => llista.filter((m) => m.un.includes(curs + ":" + unitat)), de: (id) => llista.find((m) => m.id === id) };
})();
