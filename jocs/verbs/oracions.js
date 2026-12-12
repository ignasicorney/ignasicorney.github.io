// =============================================================================
// Corpus per als exercicis de conjugació amb oracions. Cada oració es munta
// amb un marc propi del temps (amb el seu marcador: «ahir», «cal que»…), un
// subjecte (que en fixa la persona) i una acció (verb + complement). La forma
// correcta no s'escriu aquí: la calcula el conjugador.
//   accions: [infinitiu, complement, nivell (1 bàsic, 2 ESO, 3 batxillerat), "n" = no va en imperatiu]
//   marcs: text amb {S} (subjecte), ___ (verb) i {C} (complement);
//          [text, persona] quan la persona és fixa (imperatiu, futur de subjuntiu)
//          i "neg" quan és imperatiu negatiu (es respon amb el present de subjuntiu).
// =============================================================================
window.ORACIONS = {
  ca: {
    subjectes: [["jo", 0], ["tu", 1], ["la Marta", 2], ["en Pau", 2], ["l'àvia", 2], ["vostè", 2], ["nosaltres", 3], ["vosaltres", 4], ["els meus cosins", 5], ["les nenes", 5], ["vostès", 5]],
    accions: [
      ["anar", "al cinema", 1], ["anar", "a la platja", 1], ["menjar", "fruita", 1], ["beure", "aigua", 1], ["llegir", "el diari", 1],
      ["escriure", "una carta", 1], ["obrir", "la finestra", 1], ["tancar", "la porta", 1], ["comprar", "pa", 1], ["estudiar", "matemàtiques", 1],
      ["fer", "els deures", 1], ["parlar", "amb la tutora", 1], ["treballar", "a la biblioteca", 1], ["viure", "a prop de l'institut", 1, "n"], ["dormir", "vuit hores", 1],
      ["sortir", "de casa d'hora", 1], ["venir", "a la festa", 1], ["tenir", "paciència", 1], ["veure", "una pel·lícula", 1], ["escoltar", "música", 1],
      ["jugar", "a futbol", 1], ["agafar", "l'autobús", 1], ["tornar", "a casa", 1], ["ser", "a classe", 1, "n"], ["estar", "a la biblioteca", 1],
      ["dir", "la veritat", 1], ["saber", "la resposta", 1, "n"], ["poder", "ajudar els amics", 1, "n"], ["voler", "un gelat", 1, "n"], ["cuinar", "el sopar", 1],
      ["rentar", "els plats", 1], ["trucar", "a l'àvia", 1], ["netejar", "l'habitació", 1], ["esperar", "l'autobús", 1], ["mirar", "la tele", 1],
      ["arribar", "d'hora", 1], ["pagar", "el compte", 1], ["cantar", "una cançó", 1], ["ballar", "sardanes", 1], ["dinar", "a l'escola", 1],
      ["conèixer", "el barri", 2, "n"], ["rebre", "un paquet", 2, "n"], ["perdre", "el tren", 2, "n"], ["córrer", "pel parc", 2], ["seguir", "les instruccions", 2],
      ["servir", "el dinar", 2], ["sentir", "un soroll", 2, "n"], ["omplir", "la gerra", 2], ["cosir", "un botó", 2], ["collir", "maduixes", 2],
      ["conduir", "el cotxe", 2], ["construir", "una cabana", 2], ["traduir", "el text", 2], ["moure", "els mobles", 2], ["creure", "la història", 2],
      ["seure", "a primera fila", 2], ["treure", "la brossa", 2], ["posar", "la taula", 2], ["prendre", "un cafè", 2], ["aprendre", "el poema", 2],
      ["entendre", "l'explicació", 2, "n"], ["vendre", "la bicicleta", 2], ["respondre", "el missatge", 2], ["resoldre", "el problema", 2], ["dur", "l'entrepà", 2],
      ["oferir", "ajuda", 2], ["començar", "la feina", 2], ["tocar", "la guitarra", 2], ["riure", "molt", 2], ["escollir", "un llibre", 2],
      ["coure", "el pa", 2], ["cobrir", "la piscina", 2], ["fugir", "de la tempesta", 2], ["menjar", "un entrepà", 2], ["encendre", "el llum", 2],
      ["jeure", "a l'herba", 3], ["vèncer", "la por", 3], ["merèixer", "un premi", 3, "n"], ["complaure", "els clients", 3], ["cloure", "la sessió", 3],
      ["fondre", "la mantega", 3], ["batre", "el rècord", 3], ["establir", "les normes", 3], ["percebre", "un canvi", 3, "n"], ["concebre", "un pla", 3],
      ["atendre", "els clients", 3], ["emprendre", "un projecte", 3], ["escopir", "el xiclet", 3], ["tossir", "molt", 3], ["absoldre", "l'acusat", 3],
      ["extreure", "conclusions", 3], ["descriure", "el paisatge", 3], ["imprimir", "el document", 3]
    ],
    marcs: {
      ip: ["Cada dia {S} ___ {C}.", "Normalment {S} ___ {C}.", "Els dissabtes {S} sempre ___ {C}.", "Ara mateix {S} ___ {C}."],
      ii: ["Abans {S} sempre ___ {C}.", "Fa anys, {S} ___ {C} cada dissabte.", "Quan vivíem a Girona, {S} ___ {C} sovint."],
      pp: ["Ahir {S} ___ {C}.", "La setmana passada {S} ___ {C}.", "L'estiu passat {S} ___ {C}."],
      is: ["Aquell dia {S} ___ {C} sense dir res.", "L'endemà, {S} ___ {C}.", "Aquell hivern {S} ___ {C}."],
      if: ["Demà {S} ___ {C}.", "L'any que ve {S} ___ {C}.", "La setmana vinent {S} ___ {C}."],
      ic: ["Amb més temps, {S} ___ {C}.", "En un altre moment, {S} ___ {C}.", "Si no plogués, {S} ___ {C}."],
      pf: ["Aquest matí {S} ___ {C}.", "Avui {S} ja ___ {C}.", "Aquesta setmana {S} ___ {C} dues vegades."],
      pq: ["Quan va sonar el timbre, {S} ja ___ {C}.", "Abans de les vacances, {S} ja ___ {C}."],
      pa: ["Tan bon punt {S} ___ {C}, tot va canviar.", "Així que {S} ___ {C}, se'n va parlar a tot el poble."],
      pap: ["Quan {S} ___ {C}, vam poder marxar.", "Un cop {S} ___ {C}, va començar la festa."],
      fp: ["Demà a aquesta hora, {S} ja ___ {C}.", "Abans de dilluns, {S} ja ___ {C}."],
      cp: ["Si ens ho haguessin dit, {S} ___ {C}.", "Amb una mica de sort, {S} ___ {C}."],
      sp: ["Cal que {S} ___ {C}.", "És important que {S} ___ {C}.", "És possible que {S} ___ {C}.", "La professora vol que {S} ___ {C}."],
      si: ["Si {S} ___ {C}, tot aniria millor.", "Caldria que {S} ___ {C}.", "Seria bo que {S} ___ {C}."],
      spf: ["És possible que {S} ja ___ {C}.", "No és segur que {S} ___ {C}."],
      spq: ["Si {S} ___ {C}, ara no estaríem així.", "Hauria estat millor que {S} ___ {C}."],
      im: [["Marta, ___ {C}!", 1], ["Pau, ___ {C}, si us plau.", 1], ["Senyor Puig, ___ {C}, si us plau.", 2], ["Som-hi: ___ {C}!", 3], ["Nois, ___ {C}!", 4], ["Senyores, ___ {C}, si us plau.", 5],
        ["Marta, no ___ {C}!", 1, "neg"], ["Nois, no ___ {C}!", 4, "neg"], ["Senyor Puig, no ___ {C}, si us plau.", 2, "neg"], ["Senyores, no ___ {C}, si us plau.", 5, "neg"]]
    }
  },
  es: {
    subjectes: [["yo", 0], ["tú", 1], ["Marta", 2], ["mi abuelo", 2], ["usted", 2], ["nosotros", 3], ["vosotras", 4], ["mis primos", 5], ["las niñas", 5], ["ustedes", 5]],
    accions: [
      ["ir", "al cine", 1], ["ir", "a la playa", 1], ["comer", "fruta", 1], ["beber", "agua", 1], ["leer", "el periódico", 1],
      ["escribir", "una carta", 1], ["abrir", "la ventana", 1], ["cerrar", "la puerta", 1], ["comprar", "pan", 1], ["estudiar", "matemáticas", 1],
      ["hacer", "los deberes", 1], ["hablar", "con la tutora", 1], ["vivir", "cerca del instituto", 1, "n"], ["dormir", "ocho horas", 1], ["salir", "de casa temprano", 1],
      ["venir", "a la fiesta", 1], ["tener", "paciencia", 1], ["ver", "una película", 1], ["escuchar", "música", 1], ["jugar", "al fútbol", 1],
      ["coger", "el autobús", 1], ["volver", "a casa", 1], ["estar", "en la biblioteca", 1], ["decir", "la verdad", 1], ["saber", "la respuesta", 1, "n"],
      ["poder", "ayudar a los amigos", 1, "n"], ["querer", "un helado", 1, "n"], ["cocinar", "la cena", 1], ["lavar", "los platos", 1], ["llamar", "a la abuela", 1],
      ["limpiar", "la habitación", 1], ["esperar", "el autobús", 1], ["llegar", "temprano", 1], ["pagar", "la cuenta", 1], ["cantar", "una canción", 1],
      ["empezar", "el curso", 1], ["pensar", "en las vacaciones", 1], ["pedir", "ayuda", 1], ["poner", "la mesa", 1], ["traer", "el bocadillo", 1],
      ["buscar", "las llaves", 1],
      ["conocer", "el barrio", 2, "n"], ["recibir", "un paquete", 2, "n"], ["perder", "el tren", 2, "n"], ["correr", "por el parque", 2], ["seguir", "las instrucciones", 2],
      ["servir", "la comida", 2], ["oír", "un ruido", 2, "n"], ["conducir", "el coche", 2], ["construir", "una cabaña", 2], ["traducir", "el texto", 2],
      ["repetir", "el ejercicio", 2], ["andar", "por la playa", 2], ["contar", "una historia", 2], ["encontrar", "las llaves", 2], ["mover", "los muebles", 2],
      ["elegir", "un libro", 2], ["preferir", "el té", 2, "n"], ["oler", "las flores", 2], ["cruzar", "la calle", 2], ["enviar", "un mensaje", 2],
      ["continuar", "el trabajo", 2], ["dirigir", "el grupo", 2], ["escoger", "un libro", 2], ["averiguar", "la respuesta", 2], ["sentir", "frío", 2, "n"],
      ["caber", "en el coche", 2, "n"], ["leer", "un cuento", 2], ["resolver", "el problema", 2], ["devolver", "el libro", 2], ["reír", "mucho", 2],
      ["freír", "las patatas", 2], ["distribuir", "los folletos", 2], ["huir", "de la tormenta", 2], ["medir", "la mesa", 2], ["despertar", "a los niños", 2],
      ["satisfacer", "la demanda", 3, "n"], ["prever", "los problemas", 3], ["erguir", "la cabeza", 3], ["aducir", "razones", 3], ["deducir", "la respuesta", 3],
      ["zurcir", "los calcetines", 3], ["esparcir", "las semillas", 3], ["tañer", "la campana", 3], ["ceñir", "el cinturón", 3], ["asir", "la cuerda", 3],
      ["proveer", "el material", 3], ["bendecir", "la mesa", 3], ["roer", "el hueso", 3], ["argüir", "razones", 3]
    ],
    marcs: {
      ip: ["Todos los días {S} ___ {C}.", "Normalmente {S} ___ {C}.", "Los sábados {S} siempre ___ {C}."],
      ii: ["Antes {S} siempre ___ {C}.", "Hace años, {S} ___ {C} cada sábado.", "Cuando vivíamos en Girona, {S} ___ {C} a menudo."],
      is: ["Ayer {S} ___ {C}.", "La semana pasada {S} ___ {C}.", "El verano pasado {S} ___ {C}."],
      if: ["Mañana {S} ___ {C}.", "El año que viene {S} ___ {C}.", "La semana próxima {S} ___ {C}."],
      ic: ["Con más tiempo, {S} ___ {C}.", "En otro momento, {S} ___ {C}.", "Si no lloviera, {S} ___ {C}."],
      pf: ["Esta mañana {S} ___ {C}.", "Hoy {S} ya ___ {C}.", "Esta semana {S} ___ {C} dos veces."],
      pq: ["Cuando sonó el timbre, {S} ya ___ {C}.", "Antes de las vacaciones, {S} ya ___ {C}."],
      pa: ["Apenas {S} ___ {C}, todo cambió.", "En cuanto {S} ___ {C}, empezó la fiesta."],
      fp: ["Mañana a estas horas, {S} ya ___ {C}.", "Antes del lunes, {S} ya ___ {C}."],
      cp: ["Si nos lo hubieran dicho, {S} ___ {C}.", "Con un poco de suerte, {S} ___ {C}."],
      sp: ["Es necesario que {S} ___ {C}.", "Es importante que {S} ___ {C}.", "Es posible que {S} ___ {C}.", "La profesora quiere que {S} ___ {C}."],
      si: ["Si {S} ___ {C}, todo iría mejor.", "Sería bueno que {S} ___ {C}.", "Haría falta que {S} ___ {C}."],
      sf: [["Quien ___ {C} recibirá un premio.", 2], ["Si alguien ___ {C}, deberá comunicarlo.", 2], ["Los que ___ {C} quedarán exentos.", 5]],
      spf: ["Es posible que {S} ya ___ {C}.", "No es seguro que {S} ___ {C}."],
      spq: ["Si {S} ___ {C}, ahora no estaríamos así.", "Habría sido mejor que {S} ___ {C}."],
      sfc: [["Si a final de mes nadie ___ {C}, se cerrará el plazo.", 2], ["Los alumnos que no ___ {C} antes del viernes deberán avisar.", 5]],
      im: [["¡Marta, ___ {C}!", 1], ["Pablo, ___ {C}, por favor.", 1], ["Señor Puig, ___ {C}, por favor.", 2], ["¡Venga, ___ {C}!", 3], ["¡Chicos, ___ {C}!", 4], ["Señoras, ___ {C}, por favor.", 5],
        ["¡Marta, no ___ {C}!", 1, "neg"], ["¡Chicos, no ___ {C}!", 4, "neg"], ["Señor Puig, no ___ {C}, por favor.", 2, "neg"], ["Señoras, no ___ {C}, por favor.", 5, "neg"]]
    }
  }
};
