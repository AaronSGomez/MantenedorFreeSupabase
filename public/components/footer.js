// public/components/footer.js
// Colofón editorial estilo PRINT//CORE con datos del autor, documentación, repositorio y políticas

function renderFooter(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <footer class="colophon-footer">
      <div class="footer-inner-grid">
        <div>
          <a href="#" class="brand-logotype" style="margin-bottom: 1rem; display: inline-flex;">
            SUPALIVE//CORE
            <span class="brand-badge">OPEN SOURCE</span>
          </a>
          <p class="footer-colophon-text">
            Sistema de automatización y mantenedor autónomo para operar en la capa gratuita de Supabase (PostgreSQL) sin suspensiones por inactividad. Diseñado con tipografía editorial suiza y rigor de ingeniería.
          </p>
          <p style="font-family: var(--font-mono); font-size: 0.78rem; color: var(--ink-muted); margin-top: 1.25rem;">
            Licencia MIT &bull; Desarrollado por
            <a href="https://aaronsgomez.es" target="_blank" rel="noopener noreferrer" style="color: var(--accent-tech-text); font-weight: 700; text-decoration: underline; display: inline-flex; align-items: center; gap: 0.35rem;">
              <img src="/favicon.png" alt="Bandera Pirata Aarón Gómez" style="width: 16px; height: 16px; object-fit: contain; vertical-align: middle;">
              <span>Aarón Gómez</span>
            </a>
            &bull; 2026
          </p>
        </div>

        <div>
          <h4 class="footer-col-title">Documentación</h4>
          <ul class="footer-link-list">
            <li><a href="javascript:void(0)" onclick="if(typeof switchTab==='function') switchTab('manual', true); else location.href='/';">Manual Técnico &rarr;</a></li>
            <li><a href="javascript:void(0)" onclick="if(typeof switchTab==='function') switchTab('showcase', true); else location.href='/';">Monitor en Vivo &rarr;</a></li>
            <li><a href="javascript:void(0)" onclick="if(typeof switchTab==='function') switchTab('cloud', true); else location.href='/';">Auditoría Cloud &rarr;</a></li>
            <li><a href="/lite.html">Versión Lite (Solo Monitor) &rarr;</a></li>
            <li><a href="https://supabase.com/docs/guides/platform/pausing" target="_blank" rel="noopener noreferrer">Política de Pausas Supabase &rarr;</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-col-title">Repositorio & Políticas</h4>
          <ul class="footer-link-list">
            <li><a href="https://github.com/AaronSGomez/MantenedorFreeSupabase" target="_blank" rel="noopener noreferrer">GitHub Oficial &rarr;</a></li>
            <li><a href="https://github.com/AaronSGomez/MantenedorFreeSupabase/blob/main/DOCUMENTACION.md" target="_blank" rel="noopener noreferrer">Documentación Técnica &rarr;</a></li>
            <li><a href="https://github.com/AaronSGomez/MantenedorFreeSupabase/blob/main/.github/workflows/supabase-keeper.yml" target="_blank" rel="noopener noreferrer">Workflow Keep-Alive &rarr;</a></li>
            <li><a href="https://github.com/AaronSGomez/MantenedorFreeSupabase/blob/main/README.md" target="_blank" rel="noopener noreferrer">Licencia MIT & Uso &rarr;</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-col-title">Autor & Contacto</h4>
          <ul class="footer-link-list">
            <li>
              <a href="https://aaronsgomez.es" target="_blank" rel="noopener noreferrer">
                <img src="/favicon.png" alt="Bandera Pirata Aarón Gómez" style="width: 18px; height: 18px; object-fit: contain;">
                <span>aaronsgomez.es &rarr;</span>
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/aaronsgomez/" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.54a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z"/></svg>
                <span>LinkedIn Perfil &rarr;</span>
              </a>
            </li>
            <li>
              <a href="https://github.com/AaronSGomez" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                <span>GitHub @AaronSGomez &rarr;</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-legal-bar">
        <span>Privacidad: Sin cookies de rastreo · Credenciales cifradas en GitHub Secrets / Vercel Env · URLs enmascaradas en API pública.</span>
        <span>CRON PING: 0 */12 * * * &bull; KEEPALIVE: 0 0 1 * *</span>
      </div>
    </footer>
  `;
}
