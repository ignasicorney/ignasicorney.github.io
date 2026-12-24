// Videoteca per anys: selector, carpetes i reproducció dins de la pàgina
(function () {
  var anys = Array.prototype.slice.call(document.querySelectorAll('.vteca-any'));

  // Cada fons (arxiu personal i TVBE) té el seu selector; /videos/#any-2009 o #tvbe-1993 obren aquella carpeta
  var hash = decodeURIComponent(location.hash.slice(1));
  document.querySelectorAll('.vteca-fons').forEach(function (fons) {
    var tria = fons.querySelector('select');
    var seves = Array.prototype.slice.call(fons.querySelectorAll('.vteca-any'));
    function mostra(a) {
      seves.forEach(function (d) {
        d.hidden = !!a && d.dataset.any !== a;
        d.open = !!a && d.dataset.any === a;
      });
    }
    tria.addEventListener('change', function () { mostra(tria.value); });
    var desti = seves.filter(function (d) { return tria.dataset.prefix + '-' + d.dataset.any === hash; })[0];
    if (desti) tria.value = desti.dataset.any;
    if (tria.value) mostra(tria.value);
    if (desti) fons.scrollIntoView();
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
  // ---- Edició dels títols i vídeos ocults (només en els navegadors on l'Ignasi té desada la clau de /editor/) ----
  // Els títols corregits es desen a _data/videoteca_titols.json {id: títol} i manen sobre els de YouTube.
  // Els vídeos ocults són al mateix fitxer, a la clau "_ocults" [ids]: la pàgina publicada no els porta.
  var API = 'https://api.github.com/repos/ignasicorney/ignasicorney.github.io/contents/_data/';
  var TITOLS = 'videoteca_titols.json', VIDEOS = 'videoteca.json';
  var clau = '';
  try { clau = localStorage.getItem('editorWebClau') || ''; } catch (e) {}
  var $ = function (id) { return document.getElementById(id); };
  var barra = $('vtecaBarra'), botoEdita = $('vtecaEdita'), botoDesa = $('vtecaDesa');
  function estat(t) { $('vtecaEstat').textContent = t; }
  function demana(fitxer, opcions) {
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
    return { id: li.querySelector('a[data-video]').dataset.video, vt: li.querySelector('.vt'), camp: li.querySelector('textarea'), ocult: li.querySelector('input') };
  }
  function canviats() {
    return files().filter(function (li) {
      var p = parts(li);
      return p.camp.value.trim() !== p.camp.dataset.abans || p.ocult.checked !== (p.ocult.dataset.abans === '1');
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
    barra.after(d);
  }

  function edita() {
    botoEdita.disabled = true;
    var titols, ocults;
    llegeix(TITOLS).then(function (d) {
      titols = d.dades;
      ocults = titols._ocults || [];
      var aLaPagina = Array.prototype.map.call(document.querySelectorAll('.vteca-any a[data-video]'), function (a) { return a.dataset.video; });
      var falten = ocults.filter(function (id) { return aLaPagina.indexOf(id) < 0; });
      if (!falten.length) return;
      return llegeix(VIDEOS).then(function (v) {
        var llista = [];
        ['anys', 'tvbe'].forEach(function (fons) {
          (v.dades[fons] || []).forEach(function (c) {
            c.videos.forEach(function (x) {
              var i = falten.indexOf(x.id);
              if (i < 0) return;
              falten.splice(i, 1);
              x.carpeta = c.any;
              llista.push(x);
            });
          });
        });
        if (llista.length) carpetaOcults(llista);
      });
    }).then(function () {
      document.querySelectorAll('.vteca-any li').forEach(function (li) {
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
        li.querySelector('p').appendChild(et);
      });
      barra.hidden = false;
      botoEdita.hidden = true;
      estat('Canvia títols o marca els vídeos que vulguis ocultar, i desa-ho tot de cop. Un títol buit torna a ser el de YouTube.');
      compta();
      if (!anys.some(function (x) { return x.open; }) && anys[0]) anys[0].open = true;
    }).catch(function (e) { barra.hidden = false; estat('⚠️ ' + e.message); }).then(function () { botoEdita.disabled = false; });
  }
  function desa(intent) {
    var canvis = canviats().map(function (li) {
      var p = parts(li);
      p.li = li;
      p.titol = p.camp.value.replace(/\s+/g, ' ').trim() || p.vt.dataset.auto;
      p.amaga = p.ocult.checked;
      return p;
    });
    if (!canvis.length) return;
    botoDesa.disabled = true;
    estat('Desant…');
    llegeix(TITOLS).then(function (d) {
      var titols = d.dades, ocults = titols._ocults || [];
      canvis.forEach(function (p) {
        if (p.titol === p.vt.dataset.auto) delete titols[p.id]; else titols[p.id] = p.titol;
        ocults = ocults.filter(function (id) { return id !== p.id; });
        if (p.amaga) ocults.push(p.id);
      });
      delete titols._ocults;
      if (ocults.length) titols._ocults = ocults;
      var bytes = new TextEncoder().encode(JSON.stringify(titols, null, 1) + '\n'), s = '';
      bytes.forEach(function (b) { s += String.fromCharCode(b); });
      return demana(TITOLS, { method: 'PUT', body: JSON.stringify({ message: 'Videoteca: títols i vídeos ocults', content: btoa(s), sha: d.sha, branch: 'main' }) });
    }).then(function () {
      canvis.forEach(function (p) {
        p.vt.textContent = p.camp.value = p.camp.dataset.abans = p.titol;
        p.ocult.dataset.abans = p.amaga ? '1' : '';
        p.li.querySelector('a .ocult').textContent = 'Reprodueix: ' + p.titol;
      });
      estat('✅ Desat. Tothom ho veurà d\'aquí a un parell de minuts.');
      compta();
    }).catch(function (e) {
      if ((e.codi === 409 || e.codi === 422) && !intent) { desa(1); return; }
      estat('⚠️ No s\'ha desat: ' + e.message);
      compta();
    });
  }
  function surt() {
    if (canviats().length && !confirm('Hi ha canvis sense desar. Vols sortir igualment?')) return;
    var carpeta = document.querySelector('.vteca-ocults');
    if (carpeta) carpeta.remove();
    files().forEach(function (li) {
      var p = parts(li);
      if (p.ocult.dataset.abans === '1') { atura(li); li.hidden = true; }
      li.classList.remove('amagat');
      p.vt.hidden = false;
      p.camp.remove();
      p.ocult.parentNode.remove();
    });
    barra.hidden = true;
    botoEdita.hidden = false;
  }
  if (clau) {
    botoEdita.hidden = false;
    botoEdita.addEventListener('click', edita);
    botoDesa.addEventListener('click', function () { desa(0); });
    $('vtecaSurt').addEventListener('click', surt);
    document.querySelector('.vteca').addEventListener('input', function (e) {
      if (e.target.type === 'checkbox') e.target.closest('li').classList.toggle('amagat', e.target.checked);
      if (e.target.tagName !== 'SELECT') compta();
    });
    window.addEventListener('beforeunload', function (e) { if (canviats().length) e.preventDefault(); });
  }

  // En plegar una carpeta, el vídeo que hi sonava s'atura
  anys.forEach(function (d) {
    d.addEventListener('toggle', function () { if (!d.open) d.querySelectorAll('li.obert').forEach(atura); });
  });
})();
