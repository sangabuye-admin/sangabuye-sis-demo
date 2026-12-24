// SANGABUYE SIS - INTERACTIVE EYE-CARE THEME SWITCHER & MODERN UX ENHANCER
(function() {
  function applySavedTheme() {
    const isDark = localStorage.getItem('sgb_ui_dark_mode') === '1';
    document.body.classList.toggle('sgb-dark-mode', isDark);
    const btn = document.getElementById('sgbThemeToggleBtn');
    if (btn) {
      btn.innerHTML = isDark ? '☀️ Mwanga wa Mchana' : '🌙 Hali ya Usiku (Eye-Care)';
      btn.style.background = isDark ? '#f59e0b' : '#1e293b';
      btn.style.color = isDark ? '#0f172a' : '#ffffff';
    }
  }

  window.toggleSgbEyeCareTheme = function() {
    const next = !(localStorage.getItem('sgb_ui_dark_mode') === '1');
    localStorage.setItem('sgb_ui_dark_mode', next ? '1' : '0');
    applySavedTheme();
  };

  function injectModernUiControls() {
    applySavedTheme();
    if (document.getElementById('sgbThemeToggleBtn')) return;

    const topTarget = document.querySelector('.topbar, header, .nav-actions');
    const btn = document.createElement('button');
    btn.id = 'sgbThemeToggleBtn';
    btn.type = 'button';
    btn.onclick = toggleSgbEyeCareTheme;
    btn.style.cssText = 'border:none;padding:6px 12px;border-radius:20px;font-weight:700;font-size:11.5px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.15);transition:all 0.2s ease;margin-left:8px;';

    if (topTarget) {
      topTarget.appendChild(btn);
    } else {
      btn.style.position = 'fixed';
      btn.style.top = '10px';
      btn.style.right = '14px';
      btn.style.zIndex = '2147482000';
      document.body.appendChild(btn);
    }
    applySavedTheme();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectModernUiControls);
  } else {
    injectModernUiControls();
  }
})();
