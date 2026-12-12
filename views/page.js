const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const isReal = (url) => url && !url.includes('TU_USUARIO');

const ICONS = {
  push: '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
  check: '<polyline points="4 12 10 18 20 6"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  upload: '<path d="M12 17V4M6 10l6-6 6 6"/><path d="M4 21h16"/>',
};
const icon = (name) =>
  `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

function renderPage(cfg, runtime) {
  const { estudiante: e, curso: c, examen: x, proyecto: p } = cfg;
  const sha = String(runtime.commit || 'local').slice(0, 7);
  const courseLabel = `${c.nivel} · ${c.asignatura}`;
  const stepIcons = ['push', 'check', 'box', 'upload'];

  const steps = cfg.pasos
    .map(
      (s, i) => `
        <div class="stat">
          <span class="ic">${icon(stepIcons[i % 4])}</span>
          <span class="n">${String(i + 1).padStart(2, '0')}</span>
          <span class="t">${esc(s.titulo).replace(/\n/g, '<br>')}</span>
        </div>`
    )
    .join('');

  const links = [
    isReal(p.repositorio) ? `<a href="${esc(p.repositorio)}" target="_blank" rel="noopener">Repositorio</a>` : '',
    isReal(p.dockerhub) ? `<a href="${esc(p.dockerhub)}" target="_blank" rel="noopener">Docker Hub</a>` : '',
  ]
    .filter(Boolean)
    .join('<span class="sep">/</span>');

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hola Mundo | ${esc(x.titulo)} - ${esc(e.nombre)}</title>
<meta name="description" content="${esc(p.descripcion)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
  :root { --blue: #1F33C8; --ink: #111111; --paper: #FAF9F6; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body {
    font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    background: var(--paper); color: var(--ink); line-height: 1.5; overflow-x: hidden;
  }
  .hero { position: relative; overflow: hidden; min-height: 100vh; display: flex; }
  .wrap {
    position: relative; width: 100%; max-width: 1180px; margin: 0 auto; padding: 0 28px;
    display: grid; grid-template-columns: 1.05fr .95fr; align-items: center; min-height: 100vh;
  }

  /* Izquierda */
  .pill {
    display: inline-block; background: var(--ink); color: #fff; font-size: .72rem; font-weight: 800;
    letter-spacing: .2em; text-transform: uppercase; padding: 11px 22px; border-radius: 999px;
  }
  h1 { font-size: clamp(3.4rem, 9vw, 6.6rem); font-weight: 900; color: var(--blue); letter-spacing: -.055em; line-height: .92; margin: 26px 0 16px; }
  .lead { font-size: 1.45rem; font-weight: 700; letter-spacing: -.02em; line-height: 1.25; max-width: 460px; }
  .lead span { color: var(--blue); }

  .name-card {
    display: inline-block; margin-top: 30px; background: #fff; color: var(--ink);
    border: 3px solid var(--blue); box-shadow: 8px 8px 0 var(--blue); padding: 16px 26px 18px;
  }
  .name-card .label { font-size: .7rem; font-weight: 800; letter-spacing: .2em; text-transform: uppercase; color: var(--blue); }
  .name-card .name { font-size: clamp(1.5rem, 3.4vw, 2rem); font-weight: 900; letter-spacing: -.03em; line-height: 1.1; color: var(--ink); margin-top: 2px; }
  .name-card .mat { font-size: 1.05rem; font-weight: 700; color: var(--ink); margin-top: 4px; }

  .status { margin-top: 28px; display: flex; align-items: center; gap: 12px; flex-wrap: wrap; font-size: .85rem; font-weight: 600; }
  .live { display: inline-flex; align-items: center; gap: 8px; background: #fff; border: 2px solid var(--ink); border-radius: 999px; padding: 6px 14px; }
  .live i { width: 10px; height: 10px; border-radius: 50%; background: var(--blue); display: inline-block; }
  .status a { color: var(--blue); font-weight: 800; text-decoration: none; }
  .status a:hover { text-decoration: underline; }
  .sep { margin: 0 8px; color: var(--ink); opacity: .4; }

  /* Derecha */
  .right { position: relative; z-index: 2; padding: 40px 0 40px 90px; align-self: stretch; display: flex; align-items: center; }
  .orb { position: absolute; z-index: 0; width: 800px; height: 800px; border-radius: 50%; background: var(--blue); right: -190px; top: 50%; transform: translateY(-50%); }
  .stats { position: relative; z-index: 3; color: #fff; width: 100%; }
  .stats-title { font-size: .85rem; font-weight: 800; letter-spacing: .2em; text-transform: uppercase; padding-bottom: 16px; border-bottom: 3px solid rgba(255,255,255,.35); }
  .stat { display: flex; align-items: center; gap: 22px; padding: 16px 0; border-bottom: 3px solid rgba(255,255,255,.35); }
  .stat:last-child { border-bottom: 0; }
  .ic { flex: none; width: 60px; height: 60px; border-radius: 50%; background: #fff; color: var(--blue); display: grid; place-items: center; }
  .n { font-size: 3.6rem; font-weight: 900; line-height: 1; letter-spacing: -.05em; }
  .t { font-weight: 800; font-size: 1.1rem; line-height: 1.2; }

  /* Formas decorativas */
  .deco { position: absolute; z-index: 1; }
  .ring { width: 140px; height: 140px; border: 4px solid var(--ink); border-radius: 50%; top: 22px; left: 51%; z-index: 4; }
  .dot { width: 56px; height: 56px; border-radius: 50%; background: var(--ink); top: 46px; right: 5%; z-index: 4; }
  .corner { right: 0; bottom: 0; width: 420px; height: 300px; background: var(--ink); clip-path: polygon(100% 0, 100% 100%, 0 100%); z-index: 4; }
  .sq { width: 46px; height: 46px; background: var(--blue); transform: rotate(18deg); right: 5%; bottom: 72px; z-index: 5; }
  .ring-b { width: 76px; height: 76px; border: 4px solid var(--blue); border-radius: 50%; left: 46%; bottom: 34px; z-index: 4; }
  .tri-b { width: 42px; height: 38px; background: var(--blue); clip-path: polygon(50% 0, 100% 100%, 0 100%); left: calc(46% + 110px); bottom: 36px; z-index: 4; }

  @media (max-width: 980px) {
    .hero, .wrap { min-height: 0; }
    .wrap { grid-template-columns: 1fr; padding-top: 44px; padding-bottom: 130px; }
    .orb, .ring, .ring-b, .tri-b, .dot { display: none; }
    .right { margin-top: 34px; padding: 6px 26px; background: var(--blue); border-radius: 28px; }
    .n { font-size: 3.2rem; }
    .corner { width: 220px; height: 150px; }
    .sq { bottom: 36px; }
  }
</style>
</head>
<body>
<main class="hero">
  <span class="deco ring"></span>
  <span class="deco dot"></span>
  <span class="deco corner"></span>
  <span class="deco sq"></span>
  <span class="deco ring-b"></span>
  <span class="deco tri-b"></span>

  <div class="wrap">
    <div>
      <span class="pill">${esc(courseLabel)} &middot; Proyecto final</span>
      <h1>Hola<br>Mundo,</h1>
      <p class="lead">${esc(x.titulo)} <span>${esc(x.subtitulo)}</span></p>

      <div class="name-card">
        <p class="label">Estudiante</p>
        <p class="name">${esc(e.nombre)}</p>
        <p class="mat">Matrícula ${esc(e.matricula)}</p>
      </div>

      <div class="status">
        <span class="live"><i></i> En línea &middot; commit ${esc(sha)}</span>
        ${links}
      </div>
    </div>

    <div class="right">
      <div class="orb"></div>
      <div class="stats">
        <p class="stats-title">Pipeline CI/CD &middot; GitHub Actions</p>
        ${steps}
      </div>
    </div>
  </div>
</main>
</body>
</html>`;
}

module.exports = { renderPage };
