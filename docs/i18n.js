(function () {
  var STORAGE_KEY = 'site_lang';

  function resolveInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('lang');
      if (q === 'ru' || q === 'en') {
        localStorage.setItem(STORAGE_KEY, q);
        return q;
      }
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ru' || saved === 'en') {
        return saved;
      }
    } catch (_) {}

    return 'en';
  }

  function applyLang(lang) {
    var normalized = lang === 'ru' ? 'ru' : 'en';
    document.documentElement.setAttribute('data-lang', normalized);
    document.documentElement.setAttribute('lang', normalized);
    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.textContent = normalized === 'en' ? 'RU' : 'EN';
      btn.setAttribute(
        'aria-label',
        normalized === 'en' ? 'Переключить на русский' : 'Switch to English'
      );
    }
  }

  var initial = resolveInitialLang();
  applyLang(initial);

  window.addEventListener('storage', function (event) {
    if (event.key === STORAGE_KEY && (event.newValue === 'en' || event.newValue === 'ru')) {
      applyLang(event.newValue);
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    applyLang(document.documentElement.getAttribute('data-lang') || initial);
    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-lang') === 'ru' ? 'ru' : 'en';
        var next = current === 'en' ? 'ru' : 'en';
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch (_) {}
        applyLang(next);
      });
    }
  });
})();
