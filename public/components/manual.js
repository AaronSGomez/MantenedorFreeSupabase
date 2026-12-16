// public/components/manual.js
// Manual técnico fluido: títulos separados por capítulo + 2 columnas con estilos distintos

function renderManual(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <article class="max-w-7xl mx-auto">

      <!-- CABECERA EDITORIAL -->
      <header class="manual-intro-header space-y-4">
        <div class="flex items-center justify-between gap-3 flex-wrap">
          <span class="tech-badge tech-badge-green">Manual de Ingeniería · Keep-Alive Supabase Free</span>
          <a href="https://supabase.com/docs/guides/platform/pausing" target="_blank" rel="noopener noreferrer" class="text-xs font-mono font-bold underline flex items-center gap-1" style="color: var(--accent-tech-text);">
            <span>Política oficial en supabase.com</span>
            <span>↗</span>
          </a>
        </div>

        <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase" style="font-family: var(--font-display);">
          Cómo mantener tus bases de datos Supabase activas 24/7 sin coste
        </h2>

        <p class="text-sm sm:text-base leading-relaxed max-w-4xl" style="color: var(--ink-secondary);">
          Guía paso a paso sobre el ciclo de vida de la capa gratuita de Supabase, las políticas oficiales de hibernación por inactividad tras 7 días y cómo automatizar latidos HTTP seguros mediante GitHub Actions o Vercel.
        </p>
      </header>

      <!-- CAPÍTULO 01 -->
      <section class="chapter-block">
        <div class="chapter-header">
          <span class="chapter-kicker">01 // REGLA DE LOS 7 DÍAS</span>
          <h3 class="chapter-title">La Regla de los 7 Días y la Falacia de las Visitas Web</h3>
        </div>

        <div class="manual-split-grid">
          <div class="manual-col-prose space-y-4">
            <p>
              En la capa gratuita (Free Tier) de Supabase, cada proyecto corre en un contenedor dedicado de PostgreSQL. Para no mantener recursos de CPU/RAM asignados a proyectos sin uso, Supabase pausa el contenedor tras 7 días sin tráfico hacia la API o la base de datos.
            </p>
            <div class="space-y-2">
              <h4 class="text-sm font-bold uppercase tracking-wide flex items-center gap-2" style="font-family: var(--font-mono);">
                <span class="text-red-500">✕</span> El gran error de concepto
              </h4>
              <p>
                Si tu web es estática o usa caché (Astro, Next.js estático, React) y el visitante no dispara una petición directa a la API de Supabase, <strong>el temporizador de inactividad no se resetea</strong>. Al día 7 el proyecto se pausa y el siguiente usuario sufrirá un error o un <em>cold start</em> de hasta 40 segundos.
              </p>
            </div>
          </div>

          <div class="manual-col-aside space-y-4">
            <div class="space-y-1.5">
              <span class="tech-badge">REGLA OFICIAL SUPABASE</span>
              <p class="text-xs sm:text-sm font-mono leading-relaxed pt-1">
                168 horas (7 días) sin consultas reales en PostgreSQL, Auth o Storage ➔ estado <code>Paused</code>.
              </p>
            </div>
            <div class="pt-3 space-y-1.5" style="border-top: 1px dashed var(--border-subtle);">
              <span class="tech-badge tech-badge-green">✓ SOLUCIÓN SUPALIVE</span>
              <p class="text-xs sm:text-sm leading-relaxed pt-1" style="color: var(--ink-secondary);">
                Un latido programado cada 12 horas ejecuta una lectura ligera autenticada en Postgres, registrando actividad genuina y reiniciando el contador a <strong>0 días</strong> de forma continua.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- CAPÍTULO 02 -->
      <section class="chapter-block">
        <div class="chapter-header">
          <span class="chapter-kicker">02 // GITHUB ACTIONS (RECOMENDADA)</span>
          <h3 class="chapter-title">Automatización Autónoma en la Nube a Coste Cero</h3>
        </div>

        <div class="manual-split-grid">
          <div class="manual-col-prose space-y-5">
            <p>
              GitHub Actions ofrece <strong>2.000 minutos mensuales gratuitos</strong> y cada ejecución de Supalive consume apenas ~8 segundos. No necesitas servidor propio ni tener tu PC encendido.
            </p>

            <div class="space-y-4">
              <div class="flex items-start gap-3">
                <span class="tech-badge tech-badge-green shrink-0 mt-0.5">01</span>
                <div class="space-y-1 min-w-0">
                  <h4 class="font-bold text-sm sm:text-base">Haz un Fork o clona el repositorio</h4>
                  <p class="text-sm">Crea tu copia en GitHub desde <a href="https://github.com/AaronSGomez/MantenedorFreeSupabase" target="_blank" class="underline font-mono text-xs" style="color: var(--accent-tech-text);">github.com/AaronSGomez/MantenedorFreeSupabase ↗</a>.</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="tech-badge tech-badge-green shrink-0 mt-0.5">02</span>
                <div class="space-y-1 min-w-0">
                  <h4 class="font-bold text-sm sm:text-base">Guarda tu Secreto Cifrado</h4>
                  <p class="text-sm">En <strong>Settings ➔ Secrets and variables ➔ Actions</strong>, crea el secreto <code class="font-mono text-xs px-1.5 py-0.5 bg-slate-200/70 dark:bg-slate-800">SUPABASE_PROJECTS</code> con el JSON de tus bases (ver Capítulo 04).</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="tech-badge tech-badge-green shrink-0 mt-0.5">03</span>
                <div class="space-y-1 min-w-0">
                  <h4 class="font-bold text-sm sm:text-base">Workflow + Keepalive automático</h4>
                  <p class="text-sm"><code>supabase-keeper.yml</code> dispara pings cada 12h y <code>keepalive-repo.yml</code> registra actividad mensual para evitar la pausa de Actions a los 60 días.</p>
                </div>
              </div>
            </div>
          </div>

          <div class="w-full max-w-full manual-console-panel overflow-hidden">
            <div class="flex items-center justify-between px-3.5 py-2.5 bg-black/60 border-b border-slate-800 text-[11px] font-mono">
              <div class="flex items-center gap-2 min-w-0">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
                <span class="text-slate-200 font-bold truncate">.github/workflows/supabase-keeper.yml</span>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="text-[10px] text-emerald-400 uppercase font-bold hidden sm:inline">YAML // CONSOLE</span>
                <button onclick="copyCode(this, 'code-yaml-workflow')" class="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-emerald-400 border border-slate-600 text-[11px] flex items-center gap-1 transition-all active:scale-95">
                  <span>Copiar</span>
                </button>
              </div>
            </div>

            <div class="overflow-x-auto custom-scrollbar table-scroll-container w-full max-w-full p-4 font-mono text-xs leading-relaxed">
<pre id="code-yaml-workflow"><code class="text-slate-300"><span class="text-slate-500"># .github/workflows/supabase-keeper.yml</span>
<span class="text-cyan-400">name:</span> Supabase Keep-Alive Ping
<span class="text-cyan-400">on:</span>
  <span class="text-cyan-400">schedule:</span>
    <span class="text-slate-500"># Se ejecuta 2 veces al día (00:00 y 12:00 UTC)</span>
    - <span class="text-emerald-400">cron: '0 */12 * * *'</span>
  <span class="text-cyan-400">workflow_dispatch:</span>

<span class="text-cyan-400">jobs:</span>
  <span class="text-cyan-400">keep-alive:</span>
    <span class="text-cyan-400">runs-on:</span> ubuntu-latest
    <span class="text-cyan-400">steps:</span>
      - <span class="text-cyan-400">uses:</span> actions/checkout@v4
      - <span class="text-cyan-400">uses:</span> actions/setup-node@v4
        <span class="text-cyan-400">with:</span>
          <span class="text-cyan-400">node-version:</span> '22'
      - <span class="text-cyan-400">run:</span> npm ci
      - <span class="text-cyan-400">name:</span> Ejecutar Latidos a Supabase
        <span class="text-cyan-400">env:</span>
          <span class="text-emerald-400">SUPABASE_PROJECTS:</span> \${{ secrets.SUPABASE_PROJECTS }}
        <span class="text-cyan-400">run:</span> npm run ping</code></pre>
            </div>
          </div>
        </div>
      </section>

      <!-- CAPÍTULO 03 -->
      <section class="chapter-block">
        <div class="chapter-header">
          <span class="chapter-kicker">03 // DESPLIEGUE WEB EN VERCEL</span>
          <h3 class="chapter-title">Monitor Web en Tiempo Real con tu Dominio Propio</h3>
        </div>

        <div class="manual-split-grid">
          <div class="manual-col-prose space-y-3">
            <p>
              Si además del cron autónomo deseas una interfaz web accesible desde cualquier dispositivo para auditar latencias y disparar latidos manuales:
            </p>
            <ol class="list-decimal list-inside space-y-2 text-sm">
              <li>Entra en <strong>vercel.com</strong> e importa tu repositorio de GitHub.</li>
              <li>En <strong>Environment Variables</strong> registra la variable <code>SUPABASE_PROJECTS</code>.</li>
              <li>Haz clic en <strong>Deploy</strong> (compila la API serverless y la web en menos de 1 minuto).</li>
              <li><em>(Opcional)</em> En <strong>Settings ➔ Domains</strong> vincula tu subdominio (ej: <code>monitor.tudominio.es</code>).</li>
            </ol>
          </div>

          <div class="manual-col-aside space-y-3">
            <span class="tech-badge">VARIABLE EN VERCEL</span>
            <div class="font-mono text-xs p-3 bg-[#141519] text-slate-200 overflow-x-auto custom-scrollbar">
              <div><span class="text-emerald-400">KEY:</span> SUPABASE_PROJECTS</div>
              <div class="mt-1 text-slate-400 whitespace-nowrap"><span class="text-emerald-400">VAL:</span> [{"name":"Mi Base","url":"https://...supabase.co","key":"...","target":"table","customTable":"mantenedor"}]</div>
            </div>
            <p class="text-xs leading-relaxed" style="color: var(--ink-secondary);">
              <strong>Importante:</strong> Vercel y GitHub son independientes. Los Secrets de GitHub no se comparten con Vercel; debes añadir la variable en Vercel y hacer un <em>Redeploy</em>.
            </p>
          </div>
        </div>
      </section>

      <!-- CAPÍTULO 04 -->
      <section class="chapter-block">
        <div class="chapter-header">
          <span class="chapter-kicker">04 // CONFIGURACIÓN JSON & TABLA SEGURA</span>
          <h3 class="chapter-title">Estructura del JSON y Estrategia Segura en PostgreSQL</h3>
        </div>

        <div class="space-y-8">
          <div class="manual-split-grid">
            <div class="manual-col-prose space-y-3">
              <p>
                <code>SUPABASE_PROJECTS</code> acepta un arreglo JSON con todos los proyectos que quieras mantener activos simultáneamente.
              </p>
              <p class="text-sm">
                <strong>Regla crítica:</strong> Supabase mide la actividad real en <strong>PostgreSQL</strong>. Las peticiones a la raíz (<code>/rest/v1/</code>) son bloqueadas con HTTP 401 en el gateway y no reinician el contador. Configura siempre <code>"target": "table"</code> con <code>"customTable"</code> o <code>"target": "storage"</code>.
              </p>
              <div class="pt-1 space-y-1 text-xs font-mono">
                <div>1. En Supabase Dashboard ➔ <strong>Settings ⚙️ ➔ API</strong></div>
                <div>2. Copia <strong>Project URL</strong> y <strong>anon public key</strong></div>
              </div>
            </div>

            <div class="w-full max-w-full manual-console-panel overflow-hidden">
              <div class="flex items-center justify-between px-3.5 py-2.5 bg-black/60 border-b border-slate-800 text-[11px] font-mono">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0"></span>
                  <span class="text-slate-200 font-bold truncate">SUPABASE_PROJECTS.json</span>
                </div>
                <button onclick="copyCode(this, 'code-json-projects')" class="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-emerald-400 border border-slate-600 text-[11px] transition-all active:scale-95">
                  Copiar
                </button>
              </div>
              <div class="overflow-x-auto custom-scrollbar table-scroll-container w-full max-w-full p-4 font-mono text-xs leading-relaxed">
<pre id="code-json-projects"><code class="text-emerald-300">[
  {
    "name": "Proyecto Producción",
    "url": "https://xxxxxxxxxxxxxxxxxxxx.supabase.co",
    "key": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "target": "table",
    "customTable": "mantenedor"
  },
  {
    "name": "Backend App Móvil",
    "url": "https://yyyyyyyyyyyyyyyyyyyy.supabase.co",
    "key": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "target": "storage"
  }
]</code></pre>
              </div>
            </div>
          </div>

          <div class="manual-split-grid pt-4" style="border-top: 1px dashed var(--border-subtle);">
            <div class="manual-col-prose space-y-2.5">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="tech-badge tech-badge-green">MEJOR PRÁCTICA // RLS</span>
                <h4 class="font-bold text-base">Tabla aislada <code>mantenedor</code> de solo lectura</h4>
              </div>
              <p class="text-sm">
                Aísla el keep-alive al 100% de tus datos de negocio creando una tabla vacía con Row Level Security (RLS) habilitado y una política que solo permite <code>SELECT</code> al rol <code>anon</code>. Ejecuta consultas de <code>&lt;10ms</code> con impacto 0% en tu cuota.
              </p>
            </div>

            <div class="w-full manual-console-panel overflow-hidden">
              <div class="flex items-center justify-between px-3.5 py-2 bg-black/60 border-b border-slate-800 text-[10px] font-mono">
                <span class="text-slate-200 font-bold">Supabase SQL Editor</span>
                <button onclick="copyCode(this, 'code-sql-mantenedor')" class="px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-emerald-400 border border-slate-600 text-[10px] transition-all active:scale-95">
                  Copiar SQL
                </button>
              </div>
              <div class="p-3.5 overflow-x-auto custom-scrollbar font-mono text-[11px] leading-relaxed">
<pre id="code-sql-mantenedor"><code class="text-emerald-300">CREATE TABLE IF NOT EXISTS public.mantenedor (
    id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
    created_at timestamptz DEFAULT now()
);
ALTER TABLE public.mantenedor ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Permitir solo lectura para mantenedor"
ON public.mantenedor FOR SELECT TO anon USING (true);</code></pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CAPÍTULO 05 -->
      <section class="chapter-block">
        <div class="chapter-header">
          <span class="chapter-kicker">05 // SEGURIDAD & ARQUITECTURA</span>
          <h3 class="chapter-title">Claves Públicas Anon, Enmascaramiento y Peticiones Seguras</h3>
        </div>

        <div class="manual-split-grid">
          <div class="manual-col-prose space-y-3">
            <p>
              Supalive está diseñado para operar incluso desde repositorios públicos sin exponer tus datos ni comprometer la seguridad de tus proyectos:
            </p>
            <ul class="space-y-2 text-sm">
              <li><strong>• Claves anon públicas por diseño:</strong> La seguridad real reside en las políticas <em>Row Level Security (RLS)</em> de PostgreSQL, no en ocultar la clave <code>anon</code>.</li>
              <li><strong>• Peticiones idempotentes:</strong> Solo envía <code>GET ?select=*&amp;limit=1</code> o comprobaciones de Storage/Auth. Nunca inserta ni modifica registros.</li>
            </ul>
          </div>

          <div class="manual-col-aside space-y-2.5">
            <span class="tech-badge tech-badge-green">PRIVACIDAD EN VERCEL & GITHUB</span>
            <p class="text-xs sm:text-sm leading-relaxed" style="color: var(--ink-secondary);">
              • <strong>GitHub Secrets:</strong> Encriptados y ocultos en los logs públicos de Actions.<br>
              • <strong>Enmascaramiento en Web:</strong> El backend de Vercel ofusca las URLs antes de enviarlas al navegador (ej: <code>https://xyum••••••••.supabase.co</code>).
            </p>
          </div>
        </div>
      </section>

      <!-- CAPÍTULO 06 -->
      <section class="chapter-block">
        <div class="chapter-header">
          <span class="chapter-kicker">06 // MODO LITE</span>
          <h3 class="chapter-title">Cómo Usar Solo el Mantenedor (Sin Guía ni Textos)</h3>
        </div>

        <div class="manual-split-grid">
          <div class="manual-col-prose space-y-3">
            <p>
              Si clonas este repositorio para tu equipo o clientes y no quieres mostrar este manual técnico, el proyecto incluye la vista limpia <code>public/lite.html</code> con únicamente las tarjetas de monitoreo y la auditoría cloud.
            </p>
            <div class="pt-1">
              <a href="/lite.html" class="btn-industrial btn-industrial-sm btn-primary-tech">
                <span>Probar Versión Lite</span>
                <span>↗</span>
              </a>
            </div>
          </div>

          <div class="manual-col-aside space-y-2.5 font-mono text-xs">
            <span class="tech-badge">3 FORMAS DE DESPLIEGUE</span>
            <div class="space-y-2 pt-1" style="color: var(--ink-secondary);">
              <div><strong style="color: var(--ink-primary);">1. Ruta directa:</strong> <code>tudominio.vercel.app/lite.html</code></div>
              <div><strong style="color: var(--ink-primary);">2. Como portada:</strong> Renombra <code>lite.html</code> ➔ <code>index.html</code></div>
              <div><strong style="color: var(--ink-primary);">3. Sin web:</strong> Configura solo <code>SUPABASE_PROJECTS</code> en GitHub Actions</div>
            </div>
          </div>
        </div>
      </section>

    </article>
  `;
}
