// public/components/header.js
// Masthead técnico estilo Swiss-Industrial con indicador de sistema y verde tech

function renderHeader(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <header class="masthead-bar">
      <div class="system-status-indicator">
        <span class="status-dot"></span>
        <span class="hidden md:inline">SYSTEM ONLINE // SUPABASE KEEP-ALIVE // CRON 0 */12 * * *</span>
        <span class="md:hidden">SUPALIVE // ONLINE</span>
      </div>

      <div class="masthead-controls">
        <button onclick="toggleTheme()" id="theme-btn" class="theme-toggle-btn" title="Alternar modo de lectura (Claro / Oscuro)">
          <svg id="theme-sun-icon" class="w-3.5 h-3.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
          <svg id="theme-moon-icon" class="w-3.5 h-3.5 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
          <span class="hidden sm:inline">[ TEMA ]</span>
        </button>

        <button onclick="pingAllProjects()" id="btn-ping-all" class="btn-industrial btn-industrial-sm btn-primary-tech">
          <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          <span class="hidden sm:inline" id="btn-ping-all-text">Latido a Todos</span>
          <span class="sm:hidden" id="btn-ping-all-text-mobile">Latido</span>
        </button>
      </div>
    </header>
  `;
}
