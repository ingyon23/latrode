/**
 * latrode — control del tema claro/oscuro.
 * El atributo data-theme inicial lo pone snippets/theme-mode-init.liquid (antes del primer pintado).
 * Aquí solo: alternar, persistir, sincronizar pestañas y seguir al sistema si no hay preferencia guardada.
 */
(function () {
  var KEY = 'latrode-theme';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0f1115' : meta.dataset.ltLight || meta.getAttribute('content'));
    syncButtons(theme);
    document.dispatchEvent(new CustomEvent('latrode:theme-change', { detail: { theme: theme } }));
  }

  function syncButtons(theme) {
    document.querySelectorAll('[data-lt-theme-toggle]').forEach(function (btn) {
      var toLight = theme === 'dark';
      btn.setAttribute('aria-label', toLight ? btn.dataset.labelToLight : btn.dataset.labelToDark);
      btn.setAttribute('aria-pressed', String(toLight));
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-lt-theme-toggle]');
    if (!btn) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, next); } catch (err) { /* modo privado: solo sesión */ }
    apply(next);
  });

  // Si la persona nunca eligió, seguimos los cambios del sistema.
  if (mq) {
    var onSystem = function (ev) { if (!read()) apply(ev.matches ? 'dark' : 'light'); };
    if (mq.addEventListener) mq.addEventListener('change', onSystem);
    else if (mq.addListener) mq.addListener(onSystem);
  }

  // Sincroniza entre pestañas.
  window.addEventListener('storage', function (e) {
    if (e.key === KEY && (e.newValue === 'light' || e.newValue === 'dark')) apply(e.newValue);
  });

  // Los botones pueden renderizarse después (secciones dinámicas del editor / header re-hidratado).
  syncButtons(root.getAttribute('data-theme') || 'light');
  document.addEventListener('shopify:section:load', function () {
    syncButtons(root.getAttribute('data-theme') || 'light');
  });
})();
