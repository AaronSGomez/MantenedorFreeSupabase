// public/components/footer.js
// Footer técnico estilo Swiss-Industrial

function renderFooter(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <footer class="tech-footer">
      <div class="max-w-7xl mx-auto space-y-6">
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6" style="border-bottom: 1px dashed var(--border-subtle);">
          <div>
            <div class="flex items-center gap-2.5">
              <span class="brand-logotype" style="font-size: 1.05rem;">SUPALIVE//CORE</span>
              <span class="tech-badge tech-badge-green">OPEN SOURCE</span>
            </div>
            <p class="text-xs mt-2 max-w-xl leading-relaxed font-mono" style="color: var(--ink-secondary);">
              Manual técnico y mantenedor autónomo para operar en la capa gratuita de Supabase sin suspensiones por inactividad.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <a href="https://aaronsgomez.es" target="_blank" rel="noopener noreferrer" class="btn-industrial btn-industrial-sm btn-primary-tech">
              <span>AaronSGomez</span>
              <span>↗</span>
            </a>

            <a href="https://github.com/AaronSGomez/MantenedorFreeSupabase" target="_blank" rel="noopener noreferrer" class="btn-industrial btn-industrial-sm btn-outline-tech">
              <span>GitHub Repo</span>
              <span>↗</span>
            </a>

            <a href="https://supabase.com/docs/guides/platform/pausing" target="_blank" rel="noopener noreferrer" class="btn-industrial btn-industrial-sm btn-outline-tech">
              <span>Docs Supabase</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono" style="color: var(--ink-muted);">
          <p>© 2026 Aarón Santiago Gómez Abella · Supalive Engineering.</p>
          <div class="flex items-center gap-4">
            <span>CRON PING: <code>0 */12 * * *</code></span>
            <span>•</span>
            <span>KEEPALIVE: <code>0 0 1 * *</code></span>
          </div>
        </div>
      </div>
    </footer>
  `;
}
