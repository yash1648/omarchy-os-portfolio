(function () {
  try {
    var stored = localStorage.getItem('yb-theme');
    var theme = stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'dark';
    var resolved =
      theme === 'system'
        ? window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark'
        : theme;
    var root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(resolved);
    root.style.colorScheme = resolved;
  } catch (e) {
    document.documentElement.classList.add('dark');
  }

  var fontLink = document.getElementById('google-fonts-css');
  if (fontLink) {
    var activateFonts = function () {
      fontLink.rel = 'stylesheet';
    };
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      activateFonts();
    } else {
      window.addEventListener('DOMContentLoaded', activateFonts, { once: true });
    }
  }
})();
