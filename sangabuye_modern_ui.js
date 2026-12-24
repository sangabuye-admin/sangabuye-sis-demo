// SANGABUYE SIS - SELF-INJECTING MODERN EYE-COMFORT UI/UX DESIGN SYSTEM (V2)
(function() {
  const MODERN_CSS = `
    :root {
      --sgb-bg-main: #eef3f9;
      --sgb-bg-surface: #ffffff;
      --sgb-bg-subtle: #f8fafc;
      --sgb-text-primary: #1e293b;
      --sgb-text-secondary: #475569;
      --sgb-border-soft: #cbd5e1;
      --sgb-brand-navy: #0f294a;
      --sgb-shadow-sm: 0 3px 10px rgba(15, 41, 74, 0.06);
      --sgb-shadow-md: 0 12px 26px rgba(15, 41, 74, 0.11);
    }

    body.sgb-dark-mode {
      --sgb-bg-main: #0b1120;
      --sgb-bg-surface: #111827;
      --sgb-bg-subtle: #1e293b;
      --sgb-text-primary: #f1f5f9;
      --sgb-text-secondary: #cbd5e1;
      --sgb-border-soft: #334155;
      --sgb-shadow-sm: 0 3px 12px rgba(0, 0, 0, 0.4);
      --sgb-shadow-md: 0 12px 28px rgba(0, 0, 0, 0.55);
    }

    html, body {
      font-family: 'Segoe UI', system-ui, -apple-system, Roboto, sans-serif !important;
      background-color: var(--sgb-bg-main) !important;
      color: var(--sgb-text-primary) !important;
      line-height: 1.55 !important;
      transition: background-color 0.25s ease, color 0.25s ease !important;
    }

    /* Kadi & Paneli za Kisasa */
    .panel, .card, .box, .stat-card, .kpi-card {
      background: var(--sgb-bg-surface) !important;
      color: var(--sgb-text-primary) !important;
      border: 1px solid var(--sgb-border-soft) !important;
      border-radius: 14px !important;
      box-shadow: var(--sgb-shadow-sm) !important;
      transition: transform 0.2s ease, box-shadow 0.2s ease !important;
    }

    .card:hover, .stat-card:hover, .kpi-card:hover {
      transform: translateY(-3px) !important;
      box-shadow: var(--sgb-shadow-md) !important;
    }

    .panel h3, .panel h4, .card h4 {
      color: #0f294a !important;
      font-weight: 700 !important;
    }

    body.sgb-dark-mode .panel h3,
    body.sgb-dark-mode .panel h4,
    body.sgb-dark-mode .card h4,
    body.sgb-dark-mode label,
    body.sgb-dark-mode p,
    body.sgb-dark-mode span {
      color: var(--sgb-text-primary) !important;
    }

    /* Upau wa Pembeni (Sidebar) */
    .sidebar, aside {
      background: linear-gradient(180deg, #0a1d37 0%, #12335e 55%, #08162b 100%) !important;
      box-shadow: 4px 0 22px rgba(10, 29, 55, 0.2) !important;
    }

    .menu-btn, .sidebar button, aside button {
      border-radius: 10px !important;
      font-weight: 600 !important;
      font-size: 13px !important;
      padding: 10px 13px !important;
      margin-bottom: 4px !important;
      transition: all 0.2s ease !important;
    }

    .menu-btn:hover, .sidebar button:hover {
      transform: translateX(4px) !important;
      background: rgba(255, 255, 255, 0.15) !important;
    }

    .menu-btn.active {
      background: linear-gradient(90deg, #1d4ed8 0%, #0284c7 100%) !important;
      color: #ffffff !important;
      box-shadow: 0 4px 14px rgba(29, 78, 216, 0.45) !important;
    }

    /* Upau wa Juu (Topbar) */
    .topbar, header {
      background: var(--sgb-bg-surface) !important;
      border-bottom: 1.5px solid var(--sgb-border-soft) !important;
      box-shadow: var(--sgb-shadow-sm) !important;
    }

    /* Visanduku vya Kuandikia */
    input[type="text"],
    input[type="number"],
    input[type="date"],
    input[type="tel"],
    input[type="email"],
    input[type="password"],
    select,
    textarea {
      background-color: var(--sgb-bg-subtle) !important;
      color: var(--sgb-text-primary) !important;
      border: 1.5px solid var(--sgb-border-soft) !important;
      border-radius: 9px !important;
      padding: 8px 11px !important;
      font-size: 13px !important;
      transition: border-color 0.2s ease, box-shadow 0.2s ease !important;
    }

    input:focus, select:focus, textarea:focus {
      outline: none !important;
      border-color: #2563eb !important;
      background-color: var(--sgb-bg-surface) !important;
      box-shadow: 0 0 0 3.5px rgba(37, 99, 235, 0.18) !important;
    }

    /* Vitufe vya Kisasa */
    .btn {
      border-radius: 9px !important;
      font-weight: 600 !important;
      padding: 8px 14px !important;
      transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease !important;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1) !important;
    }

    .btn:hover {
      transform: translateY(-1.5px) !important;
      filter: brightness(1.06) !important;
      box-shadow: 0 5px 14px rgba(0, 0, 0, 0.16) !important;
    }

    .btn-blue { background: linear-gradient(135deg, #1d4ed8, #2563eb) !important; color: #fff !important; }
    .btn-green { background: linear-gradient(135deg, #059669, #10b981) !important; color: #fff !important; }
    .btn-amber { background: linear-gradient(135deg, #d97706, #f59e0b) !important; color: #fff !important; }
    .btn-red { background: linear-gradient(135deg, #dc2626, #ef4444) !important; color: #fff !important; }

    /* Majedwali ya Kisasa */
    table {
      border-collapse: separate !important;
      border-spacing: 0 !important;
      border-radius: 10px !important;
      overflow: hidden !important;
      border: 1px solid var(--sgb-border-soft) !important;
    }

    table thead th {
      background: linear-gradient(180deg, #0f294a 0%, #173d6b 100%) !important;
      color: #ffffff !important;
      font-weight: 600 !important;
      font-size: 12px !important;
      padding: 10px 9px !important;
      border: none !important;
      letter-spacing: 0.03em !important;
    }

    table tbody td {
      padding: 9px 9px !important;
      border-bottom: 1px solid var(--sgb-border-soft) !important;
      border-right: 1px solid var(--sgb-border-soft) !important;
      font-size: 12.8px !important;
    }

    table tbody tr:nth-child(even) {
      background-color: var(--sgb-bg-subtle) !important;
    }

    table tbody tr:hover {
      background-color: rgba(37, 99, 235, 0.07) !important;
    }
  `;

  function injectStyleTag() {
    if (document.getElementById('sgbModernUiAutoStyle')) return;
    const style = document.createElement('style');
    style.id = 'sgbModernUiAutoStyle';
    style.textContent = MODERN_CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  function applySavedTheme() {
    const isDark = localStorage.getItem('sgb_ui_dark_mode') === '1';
    if (document.body) {
      document.body.classList.toggle('sgb-dark-mode', isDark);
    }
    const btn = document.getElementById('sgbThemeToggleBtn');
    if (btn) {
      btn.innerHTML = isDark ? '☀️ Mwanga wa Mchana' : '🌙 Hali ya Usiku (Eye-Care)';
      btn.style.background = isDark ? '#f59e0b' : '#0f294a';
      btn.style.color = isDark ? '#0f172a' : '#ffffff';
    }
  }

  window.toggleSgbEyeCareTheme = function() {
    const next = !(localStorage.getItem('sgb_ui_dark_mode') === '1');
    localStorage.setItem('sgb_ui_dark_mode', next ? '1' : '0');
    applySavedTheme();
  };

  function initModernUi() {
    injectStyleTag();
    applySavedTheme();
    if (document.getElementById('sgbThemeToggleBtn')) return;

    const btn = document.createElement('button');
    btn.id = 'sgbThemeToggleBtn';
    btn.type = 'button';
    btn.onclick = toggleSgbEyeCareTheme;
    btn.style.cssText = 'border:1.5px solid #93c5fd;padding:6px 12px;border-radius:20px;font-weight:700;font-size:11.5px;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,0.18);transition:all 0.2s ease;margin-left:8px;';

    const topTarget = document.querySelector('.topbar, header, .nav-actions');
    if (topTarget) {
      topTarget.appendChild(btn);
    } else if (document.body) {
      btn.style.position = 'fixed';
      btn.style.top = '10px';
      btn.style.right = '14px';
      btn.style.zIndex = '2147482000';
      document.body.appendChild(btn);
    }
    applySavedTheme();
  }

  injectStyleTag();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initModernUi);
  } else {
    initModernUi();
  }
})();
