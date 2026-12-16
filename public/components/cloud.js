// public/components/cloud.js
// Auditoría en vivo desde GitHub Actions con estética Swiss-Industrial

function renderCloud(containerId, cloudState) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let rowsHtml = `<tr><td colspan="6" class="px-4 py-8 text-center font-mono" style="color: var(--ink-muted);">Consultando ejecuciones en la nube...</td></tr>`;

  if (cloudState && cloudState.runs && cloudState.runs.length > 0) {
    rowsHtml = cloudState.runs.map(r => {
      const isSuccess = r.conclusion === 'success';
      const badge = isSuccess
        ? `<span class="tech-badge tech-badge-green">ÉXITO ✓</span>`
        : `<span class="tech-badge">${(r.conclusion || r.status || 'EN CURSO').toUpperCase()}</span>`;

      return `
        <tr class="transition-colors hover:bg-emerald-500/5" style="border-bottom: 1px solid var(--border-subtle);">
          <td class="px-4 py-3 font-bold">${escapeHtml(r.name)}</td>
          <td class="px-4 py-3" style="color: var(--ink-secondary);">${escapeHtml(r.event)}</td>
          <td class="px-4 py-3">${escapeHtml(r.status)}</td>
          <td class="px-4 py-3">${badge}</td>
          <td class="px-4 py-3" style="color: var(--ink-secondary);">${new Date(r.created_at).toLocaleString()}</td>
          <td class="px-4 py-3 text-right">
            <a href="${r.html_url}" target="_blank" class="btn-industrial btn-industrial-sm btn-outline-tech">
              Registro GH ↗
            </a>
          </td>
        </tr>
      `;
    }).join('');
  } else if (cloudState && (!cloudState.available || !cloudState.runs)) {
    rowsHtml = `<tr><td colspan="6" class="px-4 py-8 text-center font-mono" style="color: var(--ink-muted);">No se pudieron consultar ejecuciones de GitHub Actions.</td></tr>`;
  }

  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 class="text-lg sm:text-2xl font-extrabold uppercase tracking-tight flex items-center gap-2 flex-wrap" style="font-family: var(--font-display);">
            <span>Historial en Tiempo Real de GitHub Actions</span>
            <span class="tech-badge tech-badge-green">LIVE API</span>
          </h2>
          <p class="text-xs font-mono mt-1" style="color: var(--ink-secondary);">Auditoría pública e inmutable consultada directamente desde GitHub.</p>
        </div>

        <button onclick="fetchCloudStatus()" class="btn-industrial btn-industrial-sm btn-outline-tech shrink-0">
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 11-.57-8.38l5.67-5.67"/></svg>
          <span>Actualizar Registros</span>
        </button>
      </div>

      <div class="tech-table-wrap">
        <div class="sm:hidden flex items-center justify-between px-3.5 py-2.5 text-[11px] font-mono" style="background: var(--accent-tech-soft); border-bottom: 1px solid var(--border-strong);">
          <span class="font-bold">Desliza la tabla para ver columnas</span>
          <span class="tech-badge tech-badge-green">↔ SCROLL</span>
        </div>

        <div class="relative w-full max-w-full">
          <div class="overflow-x-auto custom-scrollbar table-scroll-container w-full" id="cloud-scroll-container" onscroll="handleTableScroll(this)">
            <table class="w-full text-left text-xs font-mono min-w-[640px]">
              <thead class="uppercase text-[10px] tracking-wider whitespace-nowrap" style="background: var(--bg-secondary); border-bottom: 2px solid var(--border-strong);">
                <tr>
                  <th class="px-4 py-3">Flujo de Trabajo</th>
                  <th class="px-4 py-3">Disparador</th>
                  <th class="px-4 py-3">Estado</th>
                  <th class="px-4 py-3">Resultado</th>
                  <th class="px-4 py-3">Fecha y Hora</th>
                  <th class="px-4 py-3 text-right">Verificación</th>
                </tr>
              </thead>
              <tbody id="cloud-tbody" class="whitespace-nowrap">
                ${rowsHtml}
              </tbody>
            </table>
          </div>

          <div id="cloud-scroll-shadow" class="pointer-events-none absolute top-0 bottom-0 right-0 w-10 sm:hidden transition-opacity duration-300 flex items-center justify-end pr-1">
            <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          </div>
        </div>
      </div>
    </div>
  `;
}

function handleTableScroll(el) {
  const shadow = document.getElementById('cloud-scroll-shadow');
  if (!shadow) return;
  const isEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 12;
  shadow.style.opacity = isEnd ? '0' : '1';
}
