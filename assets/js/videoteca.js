// Videoteca per anys: selector, carpetes i reproducció dins de la pàgina
(function () {
  var tria = document.getElementById('vtecaAny');
  var anys = Array.prototype.slice.call(document.querySelectorAll('.vteca-any'));

  function mostra(a) {
    anys.forEach(function (d) {
      d.hidden = !!a && d.dataset.any !== a;
      d.open = !!a && d.dataset.any === a;
    });
  }
  tria.addEventListener('change', function () { mostra(tria.value); });
  // El navegador pot recordar l'any triat en tornar enrere; /videos/#any-2009 obre aquell any
  var m = location.hash.match(/^#any-(\d{4})$/);
  if (m && document.getElementById('any-' + m[1])) tria.value = m[1];
  if (tria.value) mostra(tria.value);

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
    f.title = li.querySelector('p').firstChild.textContent.trim();
    f.allow = 'autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    caixa.appendChild(f);
    a.style.display = 'none';
    li.insertBefore(caixa, a);
    li.classList.add('obert');
    li.scrollIntoView({ block: 'nearest' });
  });
  // En plegar una carpeta, el vídeo que hi sonava s'atura
  anys.forEach(function (d) {
    d.addEventListener('toggle', function () { if (!d.open) d.querySelectorAll('li.obert').forEach(atura); });
  });
})();
