// Shared by every effect page: fills in the "want this" link and switches the page chrome to Spanish when opened from the Spanish gallery.
(function () {
  var s = document.currentScript, name = s.getAttribute('data-effect'), es = /[?&]lang=es(&|$)/.test(location.search);
  var start = (es ? '/es/empezar/' : '/start/') + '?effect=' + encodeURIComponent(name);
  var want = document.querySelector('.want'), go = document.querySelector('.bar .go'), back = document.querySelector('.bar a:not(.go)');
  [].forEach.call(document.querySelectorAll('a[href*="/start/?effect="]'), function (a) { a.href = start; });
  if (es) {
    document.documentElement.lang = 'es';
    if (back) { back.href = '/es/efectos/'; back.textContent = '← Todos los efectos'; }
    if (go) go.innerHTML = 'Quiero este <span>en mi página</span>';
    if (want) want.textContent = '¿Quieres esto en tu página? Pide tu diseño de inicio gratis →';
  }
  if (want) setTimeout(function () { want.classList.add('on'); var h = document.querySelector('.hint'); if (h && !want.classList.contains('top')) h.classList.add('gone'); }, 7000);
})();
