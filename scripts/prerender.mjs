import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const siteUrl = 'https://yashbagalportfolio.vercel.app';

function escapeAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteHtml(template, meta, bodyHtml) {
  const canonical =
    meta.route === '/__not_found__'
      ? `${siteUrl}/404`
      : `${siteUrl}${meta.route === '/' ? '/' : meta.route}`;
  const ogType = meta.type || 'website';

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );

  if (meta.jsonLd) {
    const ldTag = `    <script id="route-json-ld" type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>\n`;
    html = html.replace('</head>', `${ldTag}  </head>`);
  }

  return html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
}

// Build SSR bundle cleanly into dist-ssr/
execFileSync(
  process.platform === 'win32' ? 'npx.cmd' : 'npx',
  ['vite', 'build', '--ssr', 'src/entry-prerender.tsx', '--outDir', 'dist-ssr', '--logLevel', 'warn'],
  { cwd: rootDir, stdio: 'inherit' }
);

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const { getPrerenderRoutes, renderRoute } = await import(path.join(ssrDir, 'entry-prerender.js'));

const routes = getPrerenderRoutes();
for (const meta of routes) {
  const bodyHtml = renderRoute(meta.route);
  const fullHtml = injectRouteHtml(template, meta, bodyHtml);
  const outPath = path.join(distDir, meta.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, fullHtml, 'utf8');
  console.log(`Pre-rendered ${meta.route} -> dist/${meta.outFile}`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
