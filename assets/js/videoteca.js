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
  // ---- Edició dels títols (només en els navegadors on l'Ignasi té desada la clau de /editor/) ----
  // Els títols corregits es desen a _data/videoteca_titols.json {id: títol} i manen sobre els de YouTube.
  var API = 'https://api.github.com/repos/ignasicorney/ignasicorney.github.io/contents/_data/videoteca_titols.json';
  var clau = '';
  try { clau = localStorage.getItem('editorWebClau') || ''; } catch (e) {}
  var $ = function (id) { return document.getElementById(id); };
  var barra = $('vtecaBarra'), botoEdita = $('vtecaEdita'), botoDesa = $('vtecaDesa');
  function estat(t) { $('vtecaEstat').textContent = t; }
  function demana(opcions) {
    opcions = opcions || {};
    opcions.cache = 'no-store';
    opcions.headers = { 'Authorization': 'Bearer ' + clau, 'Accept': 'application/vnd.github+json' };
    return fetch(API + (opcions.method ? '' : '?ref=main'), opcions).then(function (r) {
      if (r.status === 404 && !opcions.method) return null;
      if (r.ok) return r.json();
      var err = new Error(r.status === 401 ? 'La clau ha caducat: torna-la a posar a l\'editor.'
        : r.status === 403 || r.status === 404 ? 'La clau no té permís per desar.' : 'Error ' + r.status + ' de GitHub.');
      err.codi = r.status;
      throw err;
    });
  }
  function llegeixTitols() {
    return demana().then(function (d) {
      if (!d) return { titols: {}, sha: undefined };
      var b = Uint8Array.from(atob(d.content.replace(/\n/g, '')), function (c) { return c.charCodeAt(0); });
      return { titols: JSON.parse(new TextDecoder().decode(b)), sha: d.sha };
    });
  }
  function camps() { return Array.prototype.slice.call(document.querySelectorAll('.vteca-any textarea')); }
  function canviats() { return camps().filter(function (c) { return c.value.trim() !== c.dataset.abans; }); }
  function compta() { var n = canviats().length; botoDesa.disabled = !n; botoDesa.textContent = n ? 'Desa (' + n + ')' : 'Desa'; }
  function idDe(el) { return el.closest('li').querySelector('a[data-video]').dataset.video; }

  function edita() {
    botoEdita.disabled = true;
    llegeixTitols().then(function (d) {
      document.querySelectorAll('.vt').forEach(function (s) {
        var c = document.createElement('textarea');
        s.textContent = d.titols[idDe(s)] || s.dataset.auto;
        c.value = c.dataset.abans = s.textContent;
        c.rows = 2;
        c.setAttribute('aria-label', 'Títol del vídeo');
        s.hidden = true;
        s.after(c);
      });
      barra.hidden = false;
      botoEdita.hidden = true;
      estat('Canvia els títols que vulguis i desa\'ls tots de cop. Si en deixes un de buit, torna el de YouTube.');
      compta();
      if (!anys.some(function (x) { return x.open; }) && anys[0]) anys[0].open = true;
    }).catch(function (e) { barra.hidden = false; estat('⚠️ ' + e.message); }).then(function () { botoEdita.disabled = false; });
  }
  function desa(intent) {
    var canvis = canviats();
    if (!canvis.length) return;
    botoDesa.disabled = true;
    estat('Desant…');
    llegeixTitols().then(function (d) {
      canvis.forEach(function (c) {
        var t = c.value.replace(/\s+/g, ' ').trim(), auto = c.parentNode.querySelector('.vt').dataset.auto;
        if (!t || t === auto) delete d.titols[idDe(c)]; else d.titols[idDe(c)] = t;
      });
      var bytes = new TextEncoder().encode(JSON.stringify(d.titols, null, 1) + '\n'), s = '';
      bytes.forEach(function (b) { s += String.fromCharCode(b); });
      return demana({ method: 'PUT', body: JSON.stringify({ message: 'Videoteca: títols corregits', content: btoa(s), sha: d.sha, branch: 'main' }) });
    }).then(function () {
      canvis.forEach(function (c) {
        var s = c.parentNode.querySelector('.vt'), t = c.value.replace(/\s+/g, ' ').trim() || s.dataset.auto;
        s.textContent = c.value = c.dataset.abans = t;
        c.closest('li').querySelector('a .ocult').textContent = 'Reprodueix: ' + t;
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
    if (canviats().length && !confirm('Hi ha títols sense desar. Vols sortir igualment?')) return;
    camps().forEach(function (c) { c.parentNode.querySelector('.vt').hidden = false; c.remove(); });
    barra.hidden = true;
    botoEdita.hidden = false;
  }
  if (clau) {
    botoEdita.hidden = false;
    botoEdita.addEventListener('click', edita);
    botoDesa.addEventListener('click', function () { desa(0); });
    $('vtecaSurt').addEventListener('click', surt);
    document.querySelector('.vteca').addEventListener('input', function (e) { if (e.target.tagName === 'TEXTAREA') compta(); });
    window.addEventListener('beforeunload', function (e) { if (canviats().length) e.preventDefault(); });
  }

  // En plegar una carpeta, el vídeo que hi sonava s'atura
  anys.forEach(function (d) {
    d.addEventListener('toggle', function () { if (!d.open) d.querySelectorAll('li.obert').forEach(atura); });
  });
})();
