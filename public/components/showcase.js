// public/components/showcase.js
// Monitor en vivo con estética Swiss-Industrial y acento Verde Tech

function renderShowcase(containerId, projects, storedPings) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!projects || projects.length === 0) {
    container.innerHTML = `
      <div class="tech-card text-center py-14">
        <p class="text-sm font-mono text-slate-500 dark:text-slate-400">No se detectaron proyectos configurados en la variable SUPABASE_PROJECTS.</p>
      </div>
    `;
    return;
  }

  const cardsHtml = projects.map((p) => {
    const nameKey = 'name_' + (p.name || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '');
    const lastPing = storedPings[p.id] || storedPings[nameKey] || p.lastPing;
    const hasPing = Boolean(lastPing);
    const latency = hasPing ? lastPing.latencyMs : null;
    const latencyText = latency !== null ? `${latency} ms` : '—';
    const httpStatus = hasPing ? (lastPing.httpStatus || 200) : null;
    const timestampText = hasPing
      ? new Date(lastPing.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      : 'Esperando primer latido';

    let latencyBadgeColor = 'tech-badge';
    if (latency !== null) {
      if (latency < 600) latencyBadgeColor = 'tech-badge tech-badge-green';
    }

    const targetLabel = p.target === 'auth'
      ? 'Auth Health'
      : (p.target === 'table'
        ? (p.customTable ? `Tabla: ${escapeHtml(p.customTable)}` : 'Table Query')
        : (p.target === 'storage' ? 'Storage Buckets' : 'REST Root'));

    return `
      <div class="tech-card flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-start justify-between gap-2.5 mb-3">
            <div class="space-y-1 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <h3 class="text-base sm:text-lg font-bold tracking-tight truncate" style="font-family: var(--font-display);">${escapeHtml(p.name)}</h3>
                <span class="tech-badge tech-badge-green">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  WARM
                </span>
              </div>
              <div class="flex items-center gap-1.5 text-xs font-mono" style="color: var(--ink-secondary);">
                <svg class="w-3.5 h-3.5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                <span class="truncate font-medium" title="Endpoint protegido con SSL">${escapeHtml(p.urlMasked || p.url || 'https://••••••••.supabase.co')}</span>
              </div>
            </div>

            <span class="tech-badge shrink-0">${targetLabel}</span>
          </div>

          <div class="grid grid-cols-2 gap-3 my-4 tech-subpanel">
            <div>
              <span class="text-[10px] font-mono uppercase tracking-wider block" style="color: var(--ink-muted);">Latencia de Red</span>
              <div class="flex items-center gap-1.5 mt-1.5 flex-wrap">
                <span class="${latencyBadgeColor} font-bold" id="lat-${p.id}">${latencyText}</span>
                ${httpStatus ? `<span class="text-[10px] font-mono" style="color: var(--ink-muted);">HTTP ${httpStatus}</span>` : ''}
              </div>
            </div>

            <div>
              <span class="text-[10px] font-mono uppercase tracking-wider block" style="color: var(--ink-muted);">Último Latido</span>
              <p class="text-xs font-mono font-bold mt-1.5" id="time-${p.id}">
                ${timestampText}
              </p>
            </div>
          </div>
        </div>

        <div class="pt-3 flex items-center justify-between gap-2" style="border-top: 1px dashed var(--border-subtle);">
          <span class="text-[11px] font-mono flex items-center gap-1.5" style="color: var(--ink-secondary);">
            <span class="w-2 h-2 bg-emerald-500"></span>
            Inactividad evitada
          </span>

          <button onclick="pingSingleProject('${p.id}', this)" class="btn-industrial btn-industrial-sm btn-outline-tech shrink-0">
            <svg class="w-3.5 h-3.5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            <span>Enviar Latido</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 class="text-lg sm:text-2xl font-extrabold uppercase tracking-tight flex items-center gap-2 flex-wrap" style="font-family: var(--font-display);">
            <span>Bases de Datos en Monitoreo Continuo</span>
            <span class="tech-badge tech-badge-green">SSL ENCRYPTED</span>
          </h2>
          <p class="text-xs font-mono mt-1" style="color: var(--ink-secondary);">Demostración en vivo de los proyectos protegidos. Pulsa "Enviar Latido" para comprobar la latencia.</p>
        </div>

        <div class="tech-badge shrink-0">
          <svg class="w-3.5 h-3.5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <span>Credenciales Privadas</span>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        ${cardsHtml}
      </div>
    </div>
  `;
}
