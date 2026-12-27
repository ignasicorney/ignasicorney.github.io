// Videoteca per anys: selector, carpetes i reproducció dins de la pàgina
(function () {
  var anys = Array.prototype.slice.call(document.querySelectorAll('.vteca-any'));

  // Cada fons (actualitat, personal, docent i TVBE) té una tira de fotogrames, un per any, que es passa de costat:
  // l'any triat s'obre a sota i els altres queden amagats. Sense JavaScript, les carpetes surten una sota l'altra.
  // /videos/#any-2009, #personal-2010, #docent-2011 o #tvbe-1993 obren aquella carpeta
  var hash = decodeURIComponent(location.hash.slice(1));
  var quiet = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // La portada de cada any canvia a cada visita. Els Reis (sempre el primer vídeo de l'any) no hi surten si hi ha res més,
  // i dins d'una mateixa tira es procura no repetir tema.
  var TEMES = [/\breis\b|cavalcada/i, /carnaval|\brua/i, /foc/i, /11\s?s\b|diada/i, /fira/i, /incendi/i, /caminada|marxa|trail|btt/i, /cercavila|gegant|bestiari/i, /sardan|aplec/i];
  function tema(t) { for (var i = 0; i < TEMES.length; i++) if (TEMES[i].test(t)) return i; return -1; }
  function portada(d, usats) {
    var temes = Array.prototype.map.call(d.querySelectorAll('li .vt'), function (x) { return tema(x.textContent); });
    var tots = temes.map(function (t, i) { return i; });
    var senseReis = tots.filter(function (i) { return temes[i] !== 0; });
    var nous = senseReis.filter(function (i) { return temes[i] < 0 || usats.indexOf(temes[i]) < 0; });
    var tria = nous.length ? nous : senseReis.length ? senseReis : tots;
    var i = tria[Math.floor(Math.random() * tria.length)];
    usats.push(temes[i]);
    return i;
  }
  function fletxa(text, nom) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'vteca-fletxa';
    b.textContent = text;
    b.setAttribute('aria-label', nom);
    return b;
  }
  document.querySelectorAll('.vteca-fons').forEach(function (fons) {
    var seves = Array.prototype.slice.call(fons.querySelectorAll('.vteca-any'));
    var caixa = document.createElement('div'), tira = document.createElement('div');
    var enrere = fletxa('‹', 'Anys anteriors de la tira'), endavant = fletxa('›', 'Anys següents de la tira');
    caixa.className = 'vteca-caixa';
    tira.className = 'vteca-tira';
    var usats = [], vius = [];
    seves.forEach(function (d) {
      var fitxa = document.createElement('div'), b = document.createElement('button'), img = document.createElement('img');
      var nom = document.createElement('strong'), quants = document.createElement('small');
      var fotos = Array.prototype.map.call(d.querySelectorAll('li img'), function (x) { return x.src; });
      fitxa.className = 'vteca-fitxa';
      b.type = 'button';
      b.className = 'vteca-fotograma';
      b.setAttribute('aria-expanded', 'false');
      img.alt = '';
      img.loading = 'lazy';
      var cara = portada(d, usats);
      img.src = fotos[cara];
      nom.textContent = d.dataset.any;
      quants.textContent = d.querySelector('summary small').textContent;
      var peu = document.createElement('span');
      peu.className = 'vteca-peu';
      peu.append(nom, ' ', quants);
      b.append(img, peu);
      b.addEventListener('click', function () { d.open = !d.open; });
      // La caràtula va canviant sola en els anys amb més d'un vídeo; amb el ratolí a sobre, més de pressa
      var rellotge, n = cara, pas = Math.max(1, Math.floor(fotos.length / 8));
      while (pas > 1 && fotos.length % pas === 0) pas--;
      function passa(fos) {
        n = (n + pas) % fotos.length;
        var nova = new Image(), src = fotos[n];
        nova.onload = function () {
          if (!fos) { img.src = src; return; }
          img.classList.add('fos');
          setTimeout(function () { img.src = src; img.classList.remove('fos'); }, 450);
        };
        nova.src = src;
      }
      b.addEventListener('pointerenter', function (e) {
        if (quiet || e.pointerType !== 'mouse' || fotos.length < 2) return;
        clearInterval(rellotge);
        rellotge = setInterval(passa, 800);
      });
      b.addEventListener('pointerleave', function () { clearInterval(rellotge); rellotge = 0; });
      if (fotos.length > 1) vius.push({ el: fitxa, passa: function () { if (!rellotge) passa(true); } });
      fitxa.appendChild(b);
      tira.appendChild(fitxa);
      d.fitxa = fitxa;
      d.hidden = true;
      d.addEventListener('toggle', function () {
        d.hidden = !d.open;
        fitxa.classList.toggle('triada', d.open);
        b.setAttribute('aria-expanded', String(d.open));
        if (!d.open) return;
        seves.forEach(function (x) { if (x !== d) x.open = false; });
        var esq = fitxa.offsetLeft - tira.offsetLeft;
        if (esq < tira.scrollLeft || esq + fitxa.offsetWidth > tira.scrollLeft + tira.clientWidth) tira.scrollLeft = esq - 40;
      });
    });
    // El cartutx d'on surt la pel·lícula: com els de debò, diu quantes «exposicions» té (els vídeos) i de quins anys
    var rodet = document.createElement('div'), total = document.createElement('strong'), que = document.createElement('span'), periode = document.createElement('small');
    var quants = fons.querySelectorAll('.vteca-any li').length;
    var dates = seves.map(function (d) { return +d.dataset.any; }).filter(Boolean).sort();
    rodet.className = 'vteca-rodet';
    rodet.setAttribute('aria-hidden', 'true');
    total.textContent = quants;
    que.textContent = quants === 1 ? 'vídeo' : 'vídeos';
    if (dates.length) periode.textContent = dates[0] === dates[dates.length - 1] ? dates[0] : dates[0] + '–' + dates[dates.length - 1];
    rodet.append(total, que, periode);
    caixa.append(rodet, enrere, tira, endavant);
    fons.querySelector('h2').after(caixa);
    // Cada 2,5 segons canvia una sola caràtula de les que es veuen, per torns; res si la tira o la pestanya no es veuen
    var torn = 0;
    if (!quiet && vius.length) setInterval(function () {
      var r = tira.getBoundingClientRect();
      if (document.hidden || r.bottom < 0 || r.top > window.innerHeight) return;
      var visibles = vius.filter(function (v) { var q = v.el.getBoundingClientRect(); return q.right > r.left + 30 && q.left < r.right - 30; });
      if (visibles.length) visibles[torn++ % visibles.length].passa();
    }, 2500);
    function fletxes() {
      enrere.hidden = endavant.hidden = tira.scrollWidth <= tira.clientWidth + 2;
      enrere.disabled = tira.scrollLeft < 4;
      endavant.disabled = tira.scrollLeft + tira.clientWidth > tira.scrollWidth - 4;
      caixa.classList.toggle('mes-esquerra', !enrere.disabled);
      caixa.classList.toggle('mes-dreta', !endavant.disabled);
    }
    enrere.addEventListener('click', function () { tira.scrollLeft -= tira.clientWidth * .8; });
    endavant.addEventListener('click', function () { tira.scrollLeft += tira.clientWidth * .8; });
    tira.addEventListener('scroll', fletxes, { passive: true });
    window.addEventListener('resize', fletxes);
    fletxes();
    var desti = seves.filter(function (d) { return fons.dataset.prefix + '-' + d.dataset.any === hash; })[0];
    if (desti) { desti.open = true; fons.scrollIntoView(); }
  });

  function atura(li) {
    var v = li.querySelector('.video');
    if (v) v.remove();
    li.querySelector('a').style.display = '';
    li.classList.remove('obert');
  }
  document.querySelector('.vteca').addEventListener('click', function (e) {
    var a = e.target.closest('a[data-video]');
    if (!a) return;
    e.preventDefault();
    document.querySelectorAll('.vteca-any li.obert').forEach(atura);
    var li = a.parentNode, caixa = document.createElement('div'), f = document.createElement('iframe');
    caixa.className = 'video';
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.video + '?autoplay=1&rel=0';
    f.title = li.querySelector('.vt').textContent.trim();
    f.allow = 'autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    caixa.appendChild(f);
    a.style.display = 'none';
    li.insertBefore(caixa, a);
    li.classList.add('obert');
    li.scrollIntoView({ block: 'nearest' });
  });
  // ---- Cercador per títol (també val l'any o la data), sense distingir accents ni majúscules ----
  (function () {
    var arrel = document.querySelector('.vteca'), fonsTots = Array.prototype.slice.call(arrel.querySelectorAll('.vteca-fons'));
    // Va a la dreta del títol del primer apartat; mentre es cerca, el nombre de resultats ocupa el lloc del títol
    var cap = document.createElement('div'), titolCap = fonsTots[0].querySelector('h2');
    var caixa = document.createElement('div'), et = document.createElement('label'), camp = document.createElement('input'), diu = document.createElement('p');
    var res = document.createElement('div'), ul = document.createElement('ul');
    caixa.className = 'vteca-cerca';
    caixa.setAttribute('role', 'search');
    et.textContent = 'Cerca un vídeo per títol, any o data';
    et.className = 'ocult';
    et.htmlFor = camp.id = 'vtecaCerca';
    camp.type = 'search';
    camp.placeholder = 'Cerca per títol, any o data';
    camp.autocomplete = 'off';
    diu.setAttribute('role', 'status');
    diu.className = 'vteca-trobats';
    cap.className = 'vteca-cap';
    res.className = 'vteca-any vteca-resultats';
    res.hidden = true;
    res.appendChild(ul);
    caixa.append(et, camp);
    cap.append(titolCap, diu, caixa);
    arrel.prepend(cap, res);
    function pla(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’`´]/g, "'").toLowerCase(); }
    function cerca() {
      var mots = pla(camp.value).split(/\s+/).filter(Boolean), n = 0;
      arrel.querySelectorAll('li.obert').forEach(atura);
      ul.textContent = '';
      fonsTots.forEach(function (f) { f.hidden = mots.length > 0; });
      res.hidden = !mots.length;
      titolCap.hidden = mots.length > 0;
      if (!mots.length) { diu.textContent = ''; return; }
      fonsTots.forEach(function (f) {
        var nom = f.dataset.prefix === 'any' ? 'Actualitat' : document.getElementById(f.getAttribute('aria-labelledby')).textContent;
        f.querySelectorAll('.vteca-any li').forEach(function (li) {
          var a = li.querySelector('a[data-video]'), titol = li.querySelector('.vt').textContent.trim(), d = li.querySelector('.data');
          var any = li.closest('.vteca-any').dataset.any, grup = li.parentNode.previousElementSibling;
          grup = grup && grup.classList.contains('vteca-grup') ? grup.textContent + ': ' : '';
          var text = pla(grup + titol + ' ' + (d ? d.textContent : '') + ' ' + any);
          if (li.hidden || !mots.every(function (m) { return text.indexOf(m) >= 0; })) return;
          n++;
          var nou = document.createElement('li'), enllac = document.createElement('a'), img = document.createElement('img');
          var ocult = document.createElement('span'), p = document.createElement('p'), vt = document.createElement('span'), sota = document.createElement('span');
          enllac.href = a.href;
          enllac.dataset.video = a.dataset.video;
          img.src = 'https://i.ytimg.com/vi/' + a.dataset.video + '/mqdefault.jpg';
          img.alt = '';
          img.loading = 'lazy';
          ocult.className = 'ocult';
          vt.className = 'vt';
          vt.textContent = grup + titol;
          ocult.textContent = 'Reprodueix: ' + vt.textContent;
          sota.className = 'data';
          sota.textContent = (d ? d.textContent : any) + ' · ' + nom;
          enllac.append(img, ocult);
          p.append(vt, sota);
          nou.append(enllac, p);
          ul.appendChild(nou);
        });
      });
      diu.textContent = n ? n + (n === 1 ? ' vídeo trobat' : ' vídeos trobats') : 'No hi ha cap vídeo amb aquestes paraules.';
    }
    camp.addEventListener('input', cerca);
    camp.addEventListener('keydown', function (e) { if (e.key === 'Escape') { camp.value = ''; cerca(); } });
  })();

  // ---- Edició per carpetes: cada any té el seu botó, i un altre per als vídeos ocults (només en els navegadors on l'Ignasi té desada la clau de /editor/) ----
  // Els títols corregits es desen a _data/videoteca_titols.json {id: títol} i manen sobre els de YouTube.
  // Els vídeos ocults són al mateix fitxer, a la clau "_ocults" [ids]: la pàgina publicada no els porta.
  // L'apartat de cada vídeo de l'arxiu per anys és a la clau "_apartats" {id: apartat}; els que no hi són van a actualitat.
  var APARTATS = [['actualitat', "Actualitat de la Bisbal i pobles veïns"], ['personal', 'Apartat personal'], ['docent', 'Activitat docent']];
  var API = 'https://api.github.com/repos/ignasicorney/ignasicorney.github.io/contents/_data/';
  var TITOLS = 'videoteca_titols.json', VIDEOS = 'videoteca.json';
  var clau = '';
  try { clau = localStorage.getItem('editorWebClau') || ''; } catch (e) {}
  var $ = function (id) { return document.getElementById(id); };
  var barra = $('vtecaBarra'), botoEdita = $('vtecaEdita'), botoDesa = $('vtecaDesa');
  function estat(t) { $('vtecaEstat').textContent = t; }
  // Si GitHub falla per una avaria seva (errors 5xx) o es talla la connexió, es torna a provar sol tres vegades
  function demana(fitxer, opcions, intent) {
    intent = intent || 0;
    return demanaUnCop(fitxer, opcions).catch(function (e) {
      if (e.codi && e.codi < 500) throw e;
      if (intent >= 3) {
        var err = new Error('GitHub no respon ara mateix. No tanquis la pàgina i torna-ho a provar d\'aquí a uns minuts.');
        err.codi = e.codi;
        throw err;
      }
      estat('GitHub no ha respost bé: es torna a provar sol (' + (intent + 1) + ' de 3)…');
      return new Promise(function (fet) { setTimeout(fet, 1500 * Math.pow(2, intent)); })
        .then(function () { return demana(fitxer, opcions, intent + 1); });
    });
  }
  function demanaUnCop(fitxer, opcions) {
    opcions = opcions || {};
    opcions.cache = 'no-store';
    opcions.headers = { 'Authorization': 'Bearer ' + clau, 'Accept': 'application/vnd.github+json' };
    return fetch(API + fitxer + (opcions.method ? '' : '?ref=main'), opcions).then(function (r) {
      if (r.status === 404 && !opcions.method) return null;
      if (r.ok) return r.json();
      var err = new Error(r.status === 401 ? 'La clau ha caducat: torna-la a posar a l\'editor.'
        : r.status === 403 || r.status === 404 ? 'La clau no té permís per desar.' : 'Error ' + r.status + ' de GitHub.');
      err.codi = r.status;
      throw err;
    });
  }
  function llegeix(fitxer) {
    return demana(fitxer).then(function (d) {
      if (!d) return { dades: {}, sha: undefined };
      var b = Uint8Array.from(atob(d.content.replace(/\n/g, '')), function (c) { return c.charCodeAt(0); });
      return { dades: JSON.parse(new TextDecoder().decode(b)), sha: d.sha };
    });
  }
  function files() {
    return Array.prototype.slice.call(document.querySelectorAll('.vteca-any li')).filter(function (li) { return li.querySelector('textarea'); });
  }
  function parts(li) {
    return { id: li.querySelector('a[data-video]').dataset.video, vt: li.querySelector('.vt'), camp: li.querySelector('textarea'), ocult: li.querySelector('input'), apartat: li.querySelector('select') };
  }
  function canviats() {
    return files().filter(function (li) {
      var p = parts(li);
      return p.camp.value.trim() !== p.camp.dataset.abans || p.ocult.checked !== (p.ocult.dataset.abans === '1')
        || !!p.apartat && p.apartat.value !== p.apartat.dataset.abans;
    });
  }
  function compta() { var n = canviats().length; botoDesa.disabled = !n; botoDesa.textContent = n ? 'Desa (' + n + ')' : 'Desa'; }
  function crea(etiqueta, classe, text) {
    var e = document.createElement(etiqueta);
    if (classe) e.className = classe;
    if (text) e.textContent = text;
    return e;
  }

  // Els vídeos ocults no són a la pàgina: mentre s'edita surten en una carpeta a part, per poder-los tornar a mostrar
  function carpetaOcults(videos) {
    var d = crea('details', 'vteca-any vteca-ocults'), sum = crea('summary', '', '🙈 Vídeos ocults '), ul = crea('ul');
    sum.appendChild(crea('small', '', String(videos.length)));
    videos.forEach(function (v) {
      var li = crea('li'), a = crea('a'), img = crea('img'), p = crea('p'), vt = crea('span', 'vt', v.titol);
      a.href = 'https://www.youtube-nocookie.com/embed/' + v.id;
      a.dataset.video = v.id;
      if (v.fons === 'anys') li.dataset.apartat = '';
      img.src = 'https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg';
      img.alt = '';
      img.loading = 'lazy';
      a.appendChild(img);
      a.appendChild(crea('span', 'ocult', 'Reprodueix: ' + v.titol));
      vt.dataset.auto = v.titol;
      p.appendChild(vt);
      p.appendChild(crea('span', 'data', v.data || String(v.carpeta)));
      li.appendChild(a);
      li.appendChild(p);
      ul.appendChild(li);
    });
    d.appendChild(sum);
    d.appendChild(ul);
    d.open = true;
    botoEdita.after(d);
    return d;
  }

  var botons = [];   // els «Edita» de cada carpeta
  // El botó dels ocults només hi és quan n'hi ha cap
  var quantsOcults = parseInt(botoEdita.dataset.ocults, 10) || 0;
  function mostraOcults() { botoEdita.hidden = !quantsOcults; botoEdita.textContent = '🙈 Vídeos ocults (' + quantsOcults + ')'; }
  function bloqueja(si) { botoEdita.disabled = si; botons.forEach(function (b) { b.disabled = si; }); }

  // carpeta: la de l'any que s'edita; sense carpeta, els vídeos ocults
  function edita(carpeta) {
    if (!surt()) return;
    bloqueja(true);
    if (carpeta) {
      carpeta.open = true;
      carpeta.querySelector('summary').after(barra);
      carpeta.querySelector('.vteca-edita').hidden = true;
    } else botoEdita.hidden = true;
    barra.hidden = false;
    botoDesa.disabled = true;
    estat('Carregant…');
    var titols, ocults, apartats;
    llegeix(TITOLS).then(function (d) {
      titols = d.dades;
      ocults = titols._ocults || [];
      quantsOcults = ocults.length;
      apartats = titols._apartats || {};
      if (carpeta || !ocults.length) return;
      var falten = ocults.slice();
      return llegeix(VIDEOS).then(function (v) {
        var llista = [];
        ['anys', 'tvbe'].forEach(function (fons) {
          (v.dades[fons] || []).forEach(function (c) {
            c.videos.forEach(function (x) {
              var i = falten.indexOf(x.id);
              if (i < 0) return;
              falten.splice(i, 1);
              x.carpeta = c.any;
              x.fons = fons;
              llista.push(x);
            });
          });
        });
        if (llista.length) { carpeta = carpetaOcults(llista); carpeta.querySelector('summary').after(barra); }
      });
    }).then(function () {
      if (!carpeta) { estat('No hi ha cap vídeo ocult.'); return; }
      carpeta.querySelectorAll('li').forEach(function (li) {
        var s = li.querySelector('.vt'), id = li.querySelector('a[data-video]').dataset.video;
        var c = crea('textarea'), et = crea('label', 'vteca-oculta'), o = crea('input');
        s.textContent = titols[id] || s.dataset.auto;
        c.value = c.dataset.abans = s.textContent;
        c.rows = 2;
        c.setAttribute('aria-label', 'Títol del vídeo');
        o.type = 'checkbox';
        o.checked = ocults.indexOf(id) >= 0;
        o.dataset.abans = o.checked ? '1' : '';
        et.appendChild(o);
        et.appendChild(document.createTextNode(' Oculta aquest vídeo'));
        s.hidden = true;
        s.after(c);
        li.hidden = false;
        li.classList.toggle('amagat', o.checked);
        if ('apartat' in li.dataset) {
          var ea = crea('label', 'vteca-apartat', 'Apartat'), sel = crea('select');
          APARTATS.forEach(function (x) { sel.add(new Option(x[1], x[0])); });
          sel.value = sel.dataset.abans = apartats[id] || 'actualitat';
          ea.appendChild(sel);
          li.querySelector('p').appendChild(ea);
        }
        li.querySelector('p').appendChild(et);
      });
      estat('Canvia títols, tria l\'apartat de cada vídeo o marca els que vulguis ocultar, i desa-ho tot de cop. Un títol buit torna a ser el de YouTube.');
      compta();
    }).catch(function (e) { estat('⚠️ ' + e.message); }).then(function () { bloqueja(false); });
  }
  function desa(intent) {
    var canvis = canviats().map(function (li) {
      var p = parts(li);
      p.li = li;
      p.titol = p.camp.value.replace(/\s+/g, ' ').trim() || p.vt.dataset.auto;
      p.amaga = p.ocult.checked;
      if (p.apartat) p.nou = p.apartat.value;
      return p;
    });
    if (!canvis.length) return;
    var nOcults = 0;
    botoDesa.disabled = true;
    estat('Desant…');
    llegeix(TITOLS).then(function (d) {
      var titols = d.dades, ocults = titols._ocults || [], apartats = titols._apartats || {};
      canvis.forEach(function (p) {
        if (p.titol === p.vt.dataset.auto) delete titols[p.id]; else titols[p.id] = p.titol;
        ocults = ocults.filter(function (id) { return id !== p.id; });
        if (p.amaga) ocults.push(p.id);
        if (p.apartat) {
          if (p.nou === 'actualitat') delete apartats[p.id]; else apartats[p.id] = p.nou;
        }
      });
      delete titols._ocults;
      nOcults = ocults.length;
      if (ocults.length) titols._ocults = ocults;
      delete titols._apartats;
      if (Object.keys(apartats).length) titols._apartats = apartats;
      var bytes = new TextEncoder().encode(JSON.stringify(titols, null, 1) + '\n'), s = '';
      bytes.forEach(function (b) { s += String.fromCharCode(b); });
      return demana(TITOLS, { method: 'PUT', body: JSON.stringify({ message: 'Videoteca: títols, apartats i vídeos ocults', content: btoa(s), sha: d.sha, branch: 'main' }) });
    }).then(function () {
      quantsOcults = nOcults;
      canvis.forEach(function (p) {
        p.vt.textContent = p.camp.value = p.camp.dataset.abans = p.titol;
        p.ocult.dataset.abans = p.amaga ? '1' : '';
        if (p.apartat) p.apartat.dataset.abans = p.nou;
        p.li.querySelector('a .ocult').textContent = 'Reprodueix: ' + p.titol;
      });
      estat('✅ Desat. D\'aquí a un parell de minuts ho veurà tothom, amb cada vídeo al seu apartat.');
      compta();
    }).catch(function (e) {
      if ((e.codi === 409 || e.codi === 422) && !intent) { desa(1); return; }
      estat('⚠️ No s\'ha desat: ' + e.message);
      compta();
    });
  }
  // Tanca l'edició; torna false si hi ha canvis sense desar i s'hi vol quedar
  function surt() {
    if (canviats().length && !confirm('Hi ha canvis sense desar. Vols sortir igualment?')) return false;
    barra.hidden = true;
    botoEdita.after(barra);
    var carpeta = document.querySelector('.vteca-ocults');
    if (carpeta) carpeta.remove();
    files().forEach(function (li) {
      var p = parts(li);
      if (p.ocult.dataset.abans === '1') { atura(li); li.hidden = true; }
      li.classList.remove('amagat');
      p.vt.hidden = false;
      p.camp.remove();
      if (p.apartat) p.apartat.parentNode.remove();
      p.ocult.parentNode.remove();
    });
    mostraOcults();
    botons.forEach(function (b) { b.hidden = false; });
    return true;
  }
  if (clau) {
    mostraOcults();
    botoEdita.addEventListener('click', function () { edita(null); });
    anys.forEach(function (d) {
      var b = crea('button', 'vteca-edita', '✏️ Edita');
      b.type = 'button';
      b.setAttribute('aria-label', 'Edita els vídeos de ' + d.dataset.any);
      b.addEventListener('click', function (e) { e.preventDefault(); edita(d); });
      d.querySelector('summary').appendChild(b);
      d.classList.add('editable');
      var llapis = crea('button', 'vteca-llapis', '✏️');   // el mateix, damunt del fotograma de l'any
      llapis.type = 'button';
      llapis.setAttribute('aria-label', 'Edita els vídeos de ' + d.dataset.any);
      llapis.addEventListener('click', function () { if (barra.hidden || !d.contains(barra)) edita(d); else d.open = true; });
      d.fitxa.appendChild(llapis);
      botons.push(b, llapis);
    });
    botoDesa.addEventListener('click', function () { desa(0); });
    $('vtecaSurt').addEventListener('click', surt);
    document.querySelector('.vteca').addEventListener('input', function (e) {
      if (e.target.type === 'checkbox') e.target.closest('li').classList.toggle('amagat', e.target.checked);
      compta();
    });
    window.addEventListener('beforeunload', function (e) { if (canviats().length) e.preventDefault(); });
  }

  // En plegar una carpeta, el vídeo que hi sonava s'atura
  anys.forEach(function (d) {
    d.addEventListener('toggle', function () { if (!d.open) d.querySelectorAll('li.obert').forEach(atura); });
  });
})();
