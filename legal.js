// VJTech — navegación mínima para páginas legales (sin dependencias)
'use strict';
(function () {
  var btn = document.getElementById('menuBtn');
  var menu = document.getElementById('mobileMenu');
  var I18N = window.VJTECH_I18N;
  if (!btn || !menu) return;

  function label() {
    return I18N.t(menu.classList.contains('open') ? 'common.nav.close' : 'common.nav.open');
  }
  function setMenu(open, restoreFocus) {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', label());
    if (!open && restoreFocus !== false) btn.focus({ preventScroll: true });
  }

  document.addEventListener('vjtech:langchange', function () {
    btn.setAttribute('aria-label', label());
  });

  btn.addEventListener('click', function () {
    setMenu(!menu.classList.contains('open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
  });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !btn.contains(e.target)) setMenu(false);
  });
  matchMedia('(min-width:901px)').addEventListener('change', function (e) {
    if (e.matches) setMenu(false, false);
  });
})();
