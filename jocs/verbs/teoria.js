// =============================================================================
// Teoria dels verbs (fitxes breus). Les fitxes dels temps porten a sota, de
// manera automàtica, la taula dels verbs models i el botó per practicar-los.
// =============================================================================
window.TEORIA = {
  ca: {
    models: ["cantar", "témer", "servir", "sentir"],
    grups: [
      { nom: "Per començar", f: ["conj", "persones", "tercera", "compostos", "ortografia", "irregulars", "errors"] },
      { nom: "Indicatiu", f: ["ip", "ii", "pp", "is", "if", "ic", "pf", "pq", "pa", "pap", "fp", "cp"] },
      { nom: "Subjuntiu", f: ["sp", "si", "spf", "spq"] },
      { nom: "Imperatiu", f: ["im"] }
    ],
    f: {
      conj: { t: "Les tres conjugacions", h:
        "<p>Cada forma verbal té una <b>arrel</b> (la part que porta el significat) i una <b>terminació</b> (la que indica persona, nombre, temps i mode): <i>cant-àvem</i>.</p>" +
        "<p>Els verbs es classifiquen segons la terminació de l'infinitiu:</p><ul>" +
        "<li><b>1a conjugació: -ar</b> → <i>cantar, parlar, menjar</i>. És la més nombrosa i la més regular.</li>" +
        "<li><b>2a conjugació: -re, -er</b> → <i>perdre, batre, témer, conèixer, córrer</i>. Hi ha molts verbs irregulars.</li>" +
        "<li><b>3a conjugació: -ir</b> → <i>servir, sentir, dormir</i>. Uns verbs són incoatius i uns altres, purs.</li></ul>" +
        "<p><b>Atenció:</b> <i>tenir</i> i <i>venir</i> (i els seus derivats: <i>mantenir, obtenir, convenir, prevenir</i>…) acaben en -ir però es conjuguen com els de la 2a conjugació.</p>" +
        "<p>Les formes es divideixen en <b>personals</b> (indicatiu, subjuntiu i imperatiu) i <b>no personals</b> (infinitiu, gerundi i participi).</p>" },
      persones: { t: "Persones i nombres", h:
        "<table class=\"tt\"><tr><th></th><th>Singular</th><th>Plural</th></tr>" +
        "<tr><th>1a</th><td>jo</td><td>nosaltres</td></tr><tr><th>2a</th><td>tu</td><td>vosaltres</td></tr><tr><th>3a</th><td>ell, ella, vostè</td><td>ells, elles, vostès</td></tr></table>" +
        "<p><b>Vostè</b> i <b>vostès</b> (tractament de respecte) es conjuguen en 3a persona: <i>Vostè <b>parla</b> molt bé</i>. <b>Vós</b> es conjuga en 2a persona del plural però amb concordança singular: <i>Vós <b>sou</b> molt amable</i>.</p>" },
      tercera: { t: "3a conjugació: verbs incoatius i purs", h:
        "<p>La majoria de verbs en <b>-ir</b> són <b>incoatius</b>: afegeixen <b>-eix-</b> a l'arrel en les persones <i>jo, tu, ell</i> i <i>ells</i> del present d'indicatiu i de subjuntiu i en l'imperatiu.</p>" +
        "<p><i>servir</i> → serv<b>eix</b>o, serv<b>eix</b>es, serv<b>eix</b>, servim, serviu, serv<b>eix</b>en</p>" +
        "<p>Uns quants són <b>purs</b> (sense <b>-eix-</b>): <i>sentir</i> → sento, sents, sent, sentim, sentiu, senten. Els més habituals: <i>dormir, sentir, sortir, obrir, cobrir, collir, cosir, fugir, bullir, escopir, tossir, morir</i>. Alguns canvien la vocal de l'arrel: <i>sortir</i> → surto, <i>collir</i> → cullo, <i>cosir</i> → cuso.</p>" +
        "<p>El conjugador et diu si un verb en -ir es conjuga com <i>servir</i> (incoatiu) o com <i>sentir</i> (pur).</p>" },
      compostos: { t: "Temps compostos i perifràstics", h:
        "<p>Els <b>temps compostos</b> es formen amb el verb <b>haver</b> conjugat + el <b>participi</b> del verb: <i>he cantat, havia cantat, hauré cantat, hagi cantat</i>…</p>" +
        "<p>El <b>passat perifràstic</b> es forma amb el present del verb <b>anar</b> auxiliar + l'<b>infinitiu</b>: <i>vaig cantar, vas cantar, va cantar, vam cantar, vau cantar, van cantar</i> (també <i>vares, vàrem, vàreu, varen</i>).</p>" +
        "<p>Cada temps simple té el seu compost: present → perfet, imperfet → plusquamperfet, passat simple → passat anterior, futur → futur perfet, condicional → condicional perfet.</p>" +
        "<p>En els temps compostos amb <i>haver</i>, el participi és invariable en general: <i>Les cartes, les <b>he llegit</b></i> (també és correcte <i>les he llegides</i> amb els pronoms <i>la, les</i>).</p>" },
      ortografia: { t: "Canvis ortogràfics", h:
        "<p>Per mantenir el mateix so, algunes consonants de l'arrel canvien davant de <b>e</b> i <b>i</b>. No són irregularitats: és l'ortografia.</p><ul>" +
        "<li><b>c → qu</b>: tocar → to<b>qu</b>i, to<b>qu</b>em</li>" +
        "<li><b>g → gu</b>: pagar → pa<b>gu</b>i, pa<b>gu</b>em</li>" +
        "<li><b>ç → c</b>: començar → comen<b>c</b>i, comen<b>c</b>em</li>" +
        "<li><b>j → g</b>: menjar → men<b>g</b>es, men<b>g</b>em</li>" +
        "<li><b>gu → gü, qu → qü</b>: averiguar → averi<b>gü</b>i; obliquar → obli<b>qü</b>i</li></ul>" +
        "<p>Al conjugador, aquestes formes surten marcades perquè s'aparten de la forma regular.</p>" },
      irregulars: { t: "Verbs irregulars més freqüents", h:
        "<p>Cal saber-los de memòria. Toca'n un per veure'l sencer al conjugador:</p>" +
        "<p class=\"llista-v\">[ser] [estar] [haver] [tenir] [anar] [fer] [dir] [veure] [poder] [voler] [saber] [venir] [viure] [beure] [dur] [treure] [caure] [prendre] [conèixer] [néixer] [córrer] [escriure] [riure] [seure] [moure] [obrir] [sortir] [morir]</p>" +
        "<p>Molts verbs de la 2a conjugació fan el participi en <b>-gut</b> i el subjuntiu en <b>-gui</b>: <i>poder → pogut, pugui; beure → begut, begui; conèixer → conegut, conegui</i>.</p>" },
      errors: { t: "Errors freqüents", h: "<ul>" +
        "<li><b>vam anar / anem</b>: <i>Ahir <b>vam anar</b> al cine</i> (passat) no és el mateix que <i><b>Anem</b> al cine</i> (present).</li>" +
        "<li>Amb <i>ahir, la setmana passada, l'any passat</i> va el <b>perifràstic</b> (<i>vaig dinar</i>); amb <i>avui, aquest matí, aquesta setmana</i>, el <b>perfet</b> (<i>he dinat</i>).</li>" +
        "<li>Infinitius: <b>poder</b>, <b>saber</b>, <b>voler</b>, <b>haver</b> (no *poguer, *sapiguer, *vulguer, *haguer).</li>" +
        "<li><b>vull</b>, <b>vols</b>, <b>vol</b> (no *vui).</li>" +
        "<li>Obligació: <b>haver de</b> + infinitiu (<i>He d'estudiar</i>), no *tenir que.</li>" +
        "<li>Imperatiu negatiu amb el subjuntiu: <i><b>No cantis</b></i> (no *no canta), <i><b>no vinguis</b></i> (no *no vine).</li>" +
        "<li>Subjuntiu després de <i>cal que, vull que, potser</i>: <i>Cal que <b>vinguis</b></i>.</li></ul>" },
      ip: { t: "Present d'indicatiu", h:
        "<p><b>Ús:</b> el que passa ara, el que fem habitualment i les veritats generals: <i>Cada dia <b>llegeixo</b> el diari. L'aigua <b>bull</b> a cent graus.</i> També s'usa per al futur proper: <i>Demà <b>vaig</b> a Girona.</i></p>" +
        "<p><b>Terminacions:</b> 1a: <i>-o, -es, -a, -em, -eu, -en</i> · 2a: <i>-o, -s, —, -em, -eu, -en</i> · 3a: <i>-o, -s, —, -im, -iu, -en</i> (incoatius: <i>-eixo, -eixes, -eix, -im, -iu, -eixen</i>).</p>" +
        "<p><b>Atenció:</b> la 1a persona acaba en <b>-o</b> en català central (<i>canto</i>); en balear no té terminació (<i>cant</i>) i en valencià, <b>-e</b> o <b>-o</b> (<i>cante</i>). Irregulars molt usats: <i>soc, estic, tinc, vaig, faig, puc, vull, sé, dic, veig</i>.</p>" },
      ii: { t: "Imperfet d'indicatiu", h:
        "<p><b>Ús:</b> accions passades habituals o que duraven, i descripcions en passat: <i>De petit, <b>jugava</b> cada dia al carrer. <b>Plovia</b> i <b>feia</b> fred.</i></p>" +
        "<p><b>Terminacions:</b> 1a: <i>-ava, -aves, -ava, -àvem, -àveu, -aven</i> · 2a i 3a: <i>-ia, -ies, -ia, -íem, -íeu, -ien</i>.</p>" +
        "<p><b>Irregulars:</b> <i>ser → era; fer → feia; dir → deia; veure → veia; creure → creia; riure → reia; dur → duia; treure → treia; caure → queia</i>.</p>" },
      pp: { t: "Passat perifràstic", h:
        "<p><b>Ús:</b> accions acabades en un temps passat que ja s'ha acabat (<i>ahir, la setmana passada, el 2020</i>). És el passat més habitual quan parlem: <i>Ahir <b>vaig anar</b> a la platja.</i></p>" +
        "<p><b>Formació:</b> <i>vaig, vas, va, vam, vau, van</i> + infinitiu. També són correctes <i>vares, vàrem, vàreu, varen</i>.</p>" +
        "<p><b>Atenció:</b> té el mateix significat que el passat simple (<i>vaig cantar = cantí</i>), però el perifràstic és el que es fa servir en la parla i en la majoria de textos.</p>" },
      is: { t: "Passat simple", h:
        "<p><b>Ús:</b> el mateix que el perifràstic (passat acabat), però sobretot en la llengua escrita, literària o formal: <i>El rei <b>entrà</b> a la ciutat. Aquell any <b>fou</b> molt sec.</i></p>" +
        "<p><b>Terminacions:</b> 1a: <i>-í, -ares, -à, -àrem, -àreu, -aren</i> · 2a: <i>-í, -eres, -é, -érem, -éreu, -eren</i> · 3a: <i>-í, -ires, -í, -írem, -íreu, -iren</i>.</p>" +
        "<p>La forma més freqüent és la 3a persona: <i>digué, escriví, fou, tingué, anà</i>… Molts verbs de la 2a fan l'arrel en <b>-gu-</b>: <i>poder → pogué; tenir → tingué</i>.</p>" },
      if: { t: "Futur", h:
        "<p><b>Ús:</b> accions que passaran: <i>Demà <b>plourà</b></i>. També expressa probabilitat en el present: <i>Ara <b>serà</b> a casa</i> (= deu ser a casa).</p>" +
        "<p><b>Formació:</b> infinitiu + <i>-é, -às, -à, -em, -eu, -an</i>: <i>cantaré, cantaràs</i>… Els verbs en <b>-re</b> perden la <b>e</b>: <i>perdre → perdré</i>.</p>" +
        "<p><b>Irregulars:</b> <i>anar → aniré; fer → faré; tenir → tindré; venir → vindré; voler → voldré; poder → podré; saber → sabré; haver → hauré</i>.</p>" },
      ic: { t: "Condicional", h:
        "<p><b>Ús:</b> accions hipotètiques o que depenen d'una condició: <i>Amb més temps, <b>viatjaria</b> més.</i> També per demanar amb cortesia (<i><b>Voldria</b> un cafè</i>) i per al futur vist des del passat (<i>Va dir que <b>vindria</b></i>).</p>" +
        "<p><b>Formació:</b> la mateixa arrel del futur + <i>-ia, -ies, -ia, -íem, -íeu, -ien</i>: <i>cantaria, perdria, tindria, aniria</i>.</p>" +
        "<p>El verb <i>ser</i> té també la forma <i>fóra</i> (literària): <i>seria / fóra</i>.</p>" },
      pf: { t: "Perfet d'indicatiu", h:
        "<p><b>Ús:</b> accions passades dins d'un període que encara dura (<i>avui, aquest matí, aquesta setmana, enguany</i>) o sense dir quan: <i>Aquest matí <b>he esmorzat</b> torrades. Mai <b>he estat</b> a Roma.</i></p>" +
        "<p><b>Formació:</b> <i>he, has, ha, hem, heu, han</i> + participi.</p>" },
      pq: { t: "Plusquamperfet d'indicatiu", h:
        "<p><b>Ús:</b> una acció passada anterior a una altra de passada: <i>Quan vam arribar, el tren ja <b>havia marxat</b>.</i></p>" +
        "<p><b>Formació:</b> <i>havia, havies, havia, havíem, havíeu, havien</i> + participi.</p>" },
      pa: { t: "Passat anterior", h:
        "<p><b>Ús:</b> una acció immediatament anterior a una altra de passada, en la llengua literària, sovint després de <i>tan bon punt, així que, quan</i>: <i>Tan bon punt <b>hagué acabat</b>, se n'anà.</i></p>" +
        "<p><b>Formació:</b> <i>haguí, hagueres, hagué, haguérem, haguéreu, hagueren</i> + participi.</p>" },
      pap: { t: "Passat anterior perifràstic", h:
        "<p><b>Ús:</b> el mateix que el passat anterior, però amb la forma perifràstica: <i>Així que <b>va haver acabat</b>, va sortir.</i></p>" +
        "<p><b>Formació:</b> <i>vaig, vas, va, vam, vau, van</i> + <i>haver</i> + participi.</p>" },
      fp: { t: "Futur perfet", h:
        "<p><b>Ús:</b> una acció futura que ja estarà acabada abans d'un altre moment futur: <i>Dilluns ja <b>haurem acabat</b> el treball.</i> També expressa probabilitat en el passat: <i>Ja <b>haurà arribat</b></i> (= deu haver arribat).</p>" +
        "<p><b>Formació:</b> <i>hauré, hauràs, haurà, haurem, haureu, hauran</i> + participi.</p>" },
      cp: { t: "Condicional perfet", h:
        "<p><b>Ús:</b> una acció hipotètica en el passat, que no es va fer: <i>Si ho hagués sabut, <b>hauria vingut</b>.</i></p>" +
        "<p><b>Formació:</b> <i>hauria, hauries, hauria, hauríem, hauríeu, haurien</i> + participi (també <i>haguera, hagueres</i>…).</p>" },
      sp: { t: "Present de subjuntiu", h:
        "<p><b>Ús:</b> desitjos, necessitat, dubte, ordres i sentiments, sobretot darrere de <i>que</i>: <i>Cal que <b>estudiïs</b>. Vull que <b>vinguis</b>. Potser <b>plogui</b>.</i> També en l'imperatiu negatiu (<i>no <b>cantis</b></i>) i en les formes de vostè (<i><b>passi</b>, si us plau</i>).</p>" +
        "<p><b>Terminacions (central):</b> 1a i 2a: <i>-i, -is, -i, -em, -eu, -in</i> · 3a: <i>-i, -is, -i, -im, -iu, -in</i> (incoatius: <i>serveixi, serveixis</i>…). En valencià: <i>cante, tema</i>.</p>" +
        "<p><b>Irregulars:</b> <i>ser → sigui; estar → estigui; tenir → tingui; anar → vagi; fer → faci; poder → pugui; voler → vulgui; saber → sàpiga; dir → digui; veure → vegi</i>.</p>" },
      si: { t: "Imperfet de subjuntiu", h:
        "<p><b>Ús:</b> condicions irreals o poc probables (<i>Si <b>tingués</b> temps, vindria</i>), desitjos (<i>Tant de bo <b>plogués</b></i>) i subordinades que depenen d'un verb en passat (<i>Volia que <b>vinguessis</b></i>).</p>" +
        "<p><b>Terminacions (central):</b> 1a i 2a: <i>-és, -essis, -és, -éssim, -éssiu, -essin</i> · 3a: <i>-ís, -issis, -ís, -íssim, -íssiu, -issin</i>.</p>" +
        "<p>Altres formes correctes: <i>cantàs</i> (balear), <i>cantara</i> (valencià), <i>cantéssem, cantessen</i>.</p>" },
      spf: { t: "Perfet de subjuntiu", h:
        "<p><b>Ús:</b> el subjuntiu d'una acció passada recent o acabada: <i>Espero que <b>hagis dinat</b>. No crec que <b>hagin arribat</b>.</i></p>" +
        "<p><b>Formació:</b> <i>hagi, hagis, hagi, hàgim, hàgiu, hagin</i> + participi.</p>" },
      spq: { t: "Plusquamperfet de subjuntiu", h:
        "<p><b>Ús:</b> condicions irreals en el passat i desitjos que no es van complir: <i>Si ho <b>haguéssim sabut</b>, hauríem vingut. Tant de bo no <b>hagués plogut</b>.</i></p>" +
        "<p><b>Formació:</b> <i>hagués, haguessis, hagués, haguéssim, haguéssiu, haguessin</i> + participi.</p>" },
      im: { t: "Imperatiu", h:
        "<p><b>Ús:</b> ordres, consells i peticions: <i><b>Tanca</b> la porta! <b>Seieu</b>, si us plau.</i></p>" +
        "<p>Té cinc persones: <i>tu (canta), vostè (canti), nosaltres (cantem), vosaltres (canteu), vostès (cantin)</i>. Les de vostè, nosaltres i vostès són iguals que les del present de subjuntiu.</p>" +
        "<p><b>Imperatiu negatiu:</b> sempre amb el subjuntiu: <i><b>No cantis</b>, <b>no canteu</b>.</i></p>" +
        "<p><b>Pronoms:</b> van darrere, units amb guionet o apòstrof: <i>digues-ho, menja-te-la, compra'l</i>.</p>" }
    }
  },
  es: {
    models: ["amar", "temer", "partir"],
    grups: [
      { nom: "Para empezar", f: ["conj", "persones", "compostos", "ortografia", "irregulars", "errors"] },
      { nom: "Indicativo", f: ["ip", "ii", "is", "if", "ic", "pf", "pq", "pa", "fp", "cp"] },
      { nom: "Subjuntivo", f: ["sp", "si", "sf", "spf", "spq", "sfc"] },
      { nom: "Imperativo", f: ["im"] }
    ],
    f: {
      conj: { t: "Las tres conjugaciones", h:
        "<p>Cada forma verbal tiene una <b>raíz</b> (lexema), que aporta el significado, y unas <b>desinencias</b>, que indican persona, número, tiempo, modo y aspecto: <i>am-ába-mos</i>.</p><ul>" +
        "<li><b>1.ª conjugación: -ar</b> → <i>amar, cantar, hablar</i></li>" +
        "<li><b>2.ª conjugación: -er</b> → <i>temer, comer, beber</i></li>" +
        "<li><b>3.ª conjugación: -ir</b> → <i>partir, vivir, escribir</i></li></ul>" +
        "<p>Las formas se dividen en <b>personales</b> (indicativo, subjuntivo e imperativo) y <b>no personales</b> (infinitivo, gerundio y participio).</p>" },
      persones: { t: "Personas y números", h:
        "<table class=\"tt\"><tr><th></th><th>Singular</th><th>Plural</th></tr>" +
        "<tr><th>1.ª</th><td>yo</td><td>nosotros, nosotras</td></tr><tr><th>2.ª</th><td>tú</td><td>vosotros, vosotras</td></tr><tr><th>3.ª</th><td>él, ella, usted</td><td>ellos, ellas, ustedes</td></tr></table>" +
        "<p><b>Usted</b> y <b>ustedes</b> se conjugan en 3.ª persona: <i>Usted <b>habla</b> muy bien</i>. En amplias zonas de América se usa <b>vos</b> (<i>vos cantás</i>) y <b>ustedes</b> en lugar de <i>vosotros</i>.</p>" },
      compostos: { t: "Tiempos compuestos", h:
        "<p>Se forman con el verbo <b>haber</b> conjugado + el <b>participio</b> del verbo, que es invariable: <i>he cantado, había cantado, habré cantado, haya cantado, hubiera cantado</i>…</p>" +
        "<p>Cada tiempo simple tiene su compuesto: presente → pretérito perfecto compuesto, pretérito imperfecto → pluscuamperfecto, pretérito perfecto simple → pretérito anterior, futuro → futuro compuesto, condicional → condicional compuesto.</p>" +
        "<p><b>Participios irregulares:</b> <i>abrir → abierto; cubrir → cubierto; decir → dicho; escribir → escrito; hacer → hecho; morir → muerto; poner → puesto; resolver → resuelto; romper → roto; ver → visto; volver → vuelto</i>.</p>" },
      ortografia: { t: "Cambios ortográficos", h:
        "<p>Para mantener el sonido, algunas consonantes cambian según la vocal que sigue. No son irregularidades, sino reglas de ortografía:</p><ul>" +
        "<li><b>c → qu</b>: buscar → bus<b>qu</b>é, bus<b>qu</b>e</li>" +
        "<li><b>g → gu</b>: pagar → pa<b>gu</b>é, pa<b>gu</b>e</li>" +
        "<li><b>z → c</b>: cruzar → cru<b>c</b>é, cru<b>c</b>e</li>" +
        "<li><b>g → j</b>: coger → co<b>j</b>o, co<b>j</b>a; dirigir → diri<b>j</b>o</li>" +
        "<li><b>gu → gü</b>: averiguar → averi<b>gü</b>é</li>" +
        "<li><b>i → y</b>: leer → le<b>y</b>ó, le<b>y</b>endo; construir → constru<b>y</b>o</li></ul>" +
        "<p>En el conjugador estas formas aparecen marcadas porque se apartan de la forma regular.</p>" },
      irregulars: { t: "Verbos irregulares", h:
        "<p>Tipos de irregularidad más frecuentes:</p><ul>" +
        "<li><b>Diptongación:</b> e → ie, o → ue: <i>pensar → pienso; poder → puedo; jugar → juego</i></li>" +
        "<li><b>Cierre vocálico:</b> e → i: <i>pedir → pido; servir → sirvo; repetir → repito</i></li>" +
        "<li><b>-zc-:</b> <i>conocer → conozco; parecer → parezco; conducir → conduzco</i></li>" +
        "<li><b>-g-:</b> <i>tener → tengo; poner → pongo; salir → salgo; venir → vengo; hacer → hago</i></li>" +
        "<li><b>Pretéritos fuertes</b> (raíz propia y sin tilde): <i>tuve, estuve, anduve, hice, dije, puse, pude, quise, supe, vine, traje, conduje</i></li>" +
        "<li><b>Futuros irregulares:</b> <i>tendré, pondré, saldré, vendré, haré, diré, podré, querré, sabré, cabré</i></li></ul>" +
        "<p class=\"llista-v\">[ser] [estar] [haber] [ir] [tener] [hacer] [decir] [poder] [poner] [querer] [saber] [venir] [salir] [traer] [caber] [andar] [conducir] [oír] [caer] [valer]</p>" },
      errors: { t: "Errores frecuentes", h: "<ul>" +
        "<li><b>anduve</b>, no *andé; <b>conduje</b>, no *conducí; <b>quepo</b>, no *cabo; <b>satisfice</b>, no *satisfací.</li>" +
        "<li><b>dijiste, viniste</b>, sin -s final (no *dijistes, *vinistes).</li>" +
        "<li><b>Hubo</b> muchos problemas, <b>había</b> dos personas: <i>haber</i> impersonal va en singular (no *hubieron, *habían).</li>" +
        "<li>Imperativo de vosotros en <b>-d</b>: <i>¡<b>Venid</b> aquí!</i>, no *¡Venir aquí!; con <i>os</i> se pierde la <i>-d</i>: <i>sentaos, callaos</i> (pero <i>idos</i>).</li>" +
        "<li>Imperativo negativo con subjuntivo: <i>No <b>cantes</b>, no <b>cantéis</b></i>.</li>" +
        "<li><b>prever</b> (se conjuga como <i>ver</i>: <i>prevé, previó</i>), no *preveer.</li>" +
        "<li>Calco del catalán: <i>Ayer <b>fuimos</b> al cine</i>, no *ayer vamos ir ni *ayer hemos ido: con <i>ayer</i>, <i>el año pasado</i>…, pretérito perfecto simple.</li></ul>" },
      ip: { t: "Presente de indicativo", h:
        "<p><b>Uso:</b> acciones actuales, habituales y verdades generales: <i>Todos los días <b>leo</b> el periódico. El agua <b>hierve</b> a cien grados.</i> También puede expresar futuro (<i>Mañana <b>voy</b> a Girona</i>) o pasado (presente histórico: <i>Colón <b>llega</b> a América en 1492</i>).</p>" +
        "<p><b>Desinencias:</b> 1.ª: <i>-o, -as, -a, -amos, -áis, -an</i> · 2.ª: <i>-o, -es, -e, -emos, -éis, -en</i> · 3.ª: <i>-o, -es, -e, -imos, -ís, -en</i>.</p>" +
        "<p><b>Irregulares frecuentes:</b> <i>soy, estoy, voy, tengo, hago, digo, puedo, quiero, sé, pongo, salgo, conozco, pido</i>.</p>" },
      ii: { t: "Pretérito imperfecto (copretérito)", h:
        "<p><b>Uso:</b> acciones pasadas habituales o en desarrollo, y descripciones en pasado: <i>De pequeño <b>jugaba</b> en la calle. <b>Llovía</b> y <b>hacía</b> frío.</i></p>" +
        "<p><b>Desinencias:</b> 1.ª: <i>-aba, -abas, -aba, -ábamos, -abais, -aban</i> · 2.ª y 3.ª: <i>-ía, -ías, -ía, -íamos, -íais, -ían</i>.</p>" +
        "<p>Solo tres verbos son irregulares: <i>ser → era; ir → iba; ver → veía</i>.</p>" },
      is: { t: "Pretérito perfecto simple (pretérito)", h:
        "<p><b>Uso:</b> acciones pasadas y terminadas en un tiempo que ya acabó: <i>Ayer <b>fuimos</b> al cine. En 2020 <b>cambié</b> de instituto.</i></p>" +
        "<p><b>Desinencias:</b> 1.ª: <i>-é, -aste, -ó, -amos, -asteis, -aron</i> · 2.ª y 3.ª: <i>-í, -iste, -ió, -imos, -isteis, -ieron</i>.</p>" +
        "<p><b>Pretéritos fuertes</b> (sin tilde en la 1.ª y la 3.ª persona): <i>tuve, tuvo; hice, hizo; dije, dijo; puse, puso; vine, vino</i>. <i>Ser</i> e <i>ir</i> comparten las formas: <i>fui, fuiste, fue</i>…</p>" },
      if: { t: "Futuro simple", h:
        "<p><b>Uso:</b> acciones venideras (<i>Mañana <b>lloverá</b></i>) y probabilidad en el presente (<i><b>Serán</b> las ocho</i> = probablemente son las ocho).</p>" +
        "<p><b>Formación:</b> infinitivo + <i>-é, -ás, -á, -emos, -éis, -án</i>: <i>amaré, temeré, partiré</i>.</p>" +
        "<p><b>Irregulares:</b> <i>tener → tendré; poner → pondré; salir → saldré; venir → vendré; valer → valdré; hacer → haré; decir → diré; poder → podré; querer → querré; saber → sabré; caber → cabré; haber → habré</i>.</p>" },
      ic: { t: "Condicional simple", h:
        "<p><b>Uso:</b> acciones hipotéticas (<i>Con más tiempo, <b>viajaría</b> más</i>), cortesía (<i><b>Querría</b> un café</i>), futuro visto desde el pasado (<i>Dijo que <b>vendría</b></i>) y probabilidad en el pasado (<i><b>Serían</b> las ocho</i>).</p>" +
        "<p><b>Formación:</b> la misma raíz del futuro + <i>-ía, -ías, -ía, -íamos, -íais, -ían</i>: <i>amaría, tendría, haría</i>.</p>" },
      pf: { t: "Pretérito perfecto compuesto", h:
        "<p><b>Uso:</b> acciones pasadas en un periodo que todavía no ha terminado (<i>hoy, esta mañana, este año, nunca, ya</i>): <i>Esta mañana <b>he desayunado</b> tostadas. Nunca <b>he estado</b> en Roma.</i></p>" +
        "<p><b>Formación:</b> <i>he, has, ha, hemos, habéis, han</i> + participio.</p>" },
      pq: { t: "Pretérito pluscuamperfecto", h:
        "<p><b>Uso:</b> acción pasada anterior a otra también pasada: <i>Cuando llegamos, el tren ya <b>había salido</b>.</i></p>" +
        "<p><b>Formación:</b> <i>había, habías, había, habíamos, habíais, habían</i> + participio.</p>" },
      pa: { t: "Pretérito anterior", h:
        "<p><b>Uso:</b> acción inmediatamente anterior a otra pasada; hoy es casi exclusivo de la lengua literaria y va tras <i>apenas, en cuanto, tan pronto como, una vez que</i>: <i>Apenas <b>hubo terminado</b>, se marchó.</i></p>" +
        "<p><b>Formación:</b> <i>hube, hubiste, hubo, hubimos, hubisteis, hubieron</i> + participio.</p>" },
      fp: { t: "Futuro compuesto", h:
        "<p><b>Uso:</b> acción futura terminada antes de otro momento futuro (<i>El lunes ya <b>habremos acabado</b></i>) y probabilidad en el pasado (<i>Ya <b>habrá llegado</b></i>).</p>" +
        "<p><b>Formación:</b> <i>habré, habrás, habrá, habremos, habréis, habrán</i> + participio.</p>" },
      cp: { t: "Condicional compuesto", h:
        "<p><b>Uso:</b> acción hipotética en el pasado, que no llegó a realizarse: <i>Si lo hubiera sabido, <b>habría venido</b>.</i></p>" +
        "<p><b>Formación:</b> <i>habría, habrías, habría, habríamos, habríais, habrían</i> + participio.</p>" },
      sp: { t: "Presente de subjuntivo", h:
        "<p><b>Uso:</b> deseo, necesidad, duda, mandato y sentimiento, sobre todo en oraciones subordinadas: <i>Es necesario que <b>estudies</b>. Quiero que <b>vengas</b>. Quizás <b>llueva</b>.</i> También en el imperativo negativo (<i>no <b>cantes</b></i>) y con usted (<i><b>Pase</b>, por favor</i>).</p>" +
        "<p><b>Desinencias:</b> 1.ª: <i>-e, -es, -e, -emos, -éis, -en</i> · 2.ª y 3.ª: <i>-a, -as, -a, -amos, -áis, -an</i>.</p>" +
        "<p><b>Truco:</b> se forma con la raíz de la 1.ª persona del presente de indicativo: <i>tengo → tenga; conozco → conozca; pido → pida</i>. Irregulares: <i>ser → sea; ir → vaya; saber → sepa; haber → haya; estar → esté; dar → dé</i>.</p>" },
      si: { t: "Pretérito imperfecto de subjuntivo", h:
        "<p><b>Uso:</b> condiciones irreales o poco probables (<i>Si <b>tuviera</b> tiempo, vendría</i>), deseos (<i>Ojalá <b>lloviera</b></i>) y subordinadas que dependen de un verbo en pasado (<i>Quería que <b>vinieras</b></i>).</p>" +
        "<p><b>Formación:</b> tiene dos formas equivalentes, en <b>-ra</b> y en <b>-se</b>: <i>amara / amase; temiera / temiese</i>. Se forma a partir de la 3.ª persona del plural del pretérito perfecto simple: <i>tuvieron → tuviera / tuviese; dijeron → dijera / dijese</i>.</p>" },
      sf: { t: "Futuro simple de subjuntivo", h:
        "<p><b>Uso:</b> prácticamente ha desaparecido; solo se usa en textos jurídicos y administrativos y en algunos refranes: <i>Adonde <b>fueres</b>, haz lo que <b>vieres</b>. El que <b>incumpliere</b> la norma será sancionado.</i></p>" +
        "<p><b>Formación:</b> como el imperfecto de subjuntivo, pero en <b>-re</b>: <i>amare, temiere, partiere, tuviere, fuere</i>.</p>" },
      spf: { t: "Pretérito perfecto compuesto de subjuntivo", h:
        "<p><b>Uso:</b> subjuntivo de una acción pasada reciente o terminada: <i>Espero que <b>hayas comido</b>. No creo que <b>hayan llegado</b>.</i></p>" +
        "<p><b>Formación:</b> <i>haya, hayas, haya, hayamos, hayáis, hayan</i> + participio.</p>" },
      spq: { t: "Pretérito pluscuamperfecto de subjuntivo", h:
        "<p><b>Uso:</b> condiciones irreales en el pasado y deseos no cumplidos: <i>Si lo <b>hubiéramos sabido</b>, habríamos venido. Ojalá no <b>hubiera llovido</b>.</i></p>" +
        "<p><b>Formación:</b> <i>hubiera / hubiese, hubieras / hubieses</i>… + participio.</p>" },
      sfc: { t: "Futuro compuesto de subjuntivo", h:
        "<p><b>Uso:</b> igual que el futuro simple de subjuntivo, solo en textos jurídicos o muy formales: <i>Si a la fecha indicada no se <b>hubiere presentado</b> la solicitud, se archivará.</i></p>" +
        "<p><b>Formación:</b> <i>hubiere, hubieres, hubiere, hubiéremos, hubiereis, hubieren</i> + participio.</p>" },
      im: { t: "Imperativo", h:
        "<p><b>Uso:</b> órdenes, consejos y peticiones: <i>¡<b>Cierra</b> la puerta! <b>Sentaos</b>, por favor.</i></p>" +
        "<p>Tiene cinco personas: <i>tú (ama), usted (ame), nosotros (amemos), vosotros (amad), ustedes (amen)</i>. Las de usted, nosotros y ustedes coinciden con el presente de subjuntivo.</p>" +
        "<p><b>Imperativos irregulares de tú:</b> <i>di, haz, ve, pon, sal, sé, ten, ven</i>.</p>" +
        "<p><b>Imperativo negativo:</b> siempre con subjuntivo: <i>No <b>cantes</b>, no <b>cantéis</b></i>. Los pronombres van detrás y unidos: <i>dímelo, cómpralo, sentaos</i>.</p>" }
    }
  }
};
