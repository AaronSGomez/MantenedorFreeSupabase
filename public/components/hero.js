// public/components/hero.js
// Hero editorial de 2 columnas con panel de telemetría en vivo estilo server_print (Verde Tech)

function renderHero(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <section class="hero-editorial-wrap">
      <div class="hero-editorial">
        <div class="hero-left-column">
          <a href="#" class="brand-logotype">
            SUPALIVE//CORE
            <span class="brand-badge">FREE TIER</span>
          </a>

          <h1 class="hero-main-title">
            CERO PAUSAS POR INACTIVIDAD.<br>
            <span class="tech-highlight">SUPABASE ACTIVA</span><br>
            24/7 EN LA NUBE.
          </h1>

          <p class="hero-abstract">
            Manual técnico abierto y mantenedor autónomo para operar en la capa gratuita de <strong>Supabase (PostgreSQL)</strong> sin suspensiones tras 7 días. Automatizado con <strong>GitHub Actions</strong> cada 12 horas, renovación mensual de actividad y monitor web desplegable en <strong>Vercel</strong>.
          </p>

          <div class="hero-cta-group">
            <a href="https://supabase.com/docs/guides/platform/pausing" target="_blank" rel="noopener noreferrer" class="btn-industrial btn-primary-tech">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              <span>DOCS OFICIALES</span>
              <span>&rarr;</span>
            </a>
            <a href="/lite.html" class="btn-industrial btn-outline-tech">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              <span>MODO LITE</span>
            </a>
          </div>
        </div>

        <!-- Panel de Telemetría en Vivo -->
        <div class="telemetry-board">
          <div class="telemetry-board-header">
            <span>ESTADO DEL MANTENEDOR</span>
            <span>TELEMETRÍA // LIVE</span>
          </div>

          <div class="telemetry-row">
            <span class="telemetry-label">Bases Protegidas:</span>
            <span class="telemetry-value" id="hero-total-count">4</span>
          </div>
          <div class="telemetry-row">
            <span class="telemetry-label">Frecuencia Cron:</span>
            <span class="telemetry-value accent-tech">0 */12 * * * (Cada 12h)</span>
          </div>
          <div class="telemetry-row">
            <span class="telemetry-label">Margen de Seguridad:</span>
            <span class="telemetry-value accent-tech">14 latidos / semana</span>
          </div>
          <div class="telemetry-row">
            <span class="telemetry-label">Keepalive Repo GH:</span>
            <span class="telemetry-value accent-tech">0 0 1 * * (Mensual)</span>
          </div>
          <div class="telemetry-row">
            <span class="telemetry-label">Último Latido Cloud:</span>
            <span class="telemetry-value" id="hero-cloud-last">Consultando...</span>
          </div>
        </div>
      </div>
    </section>
  `;
}
