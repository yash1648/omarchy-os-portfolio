import { chromium } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, '../public/og-image.png');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px; height: 630px;
    background: #0B0F0E;
    color: #E7EDE9;
    font-family: Inter, ui-sans-serif, system-ui, sans-serif;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 68px 76px;
    position: relative;
    overflow: hidden;
  }
  .glow {
    position: absolute;
    width: 680px; height: 680px;
    top: -220px; right: -160px;
    background: radial-gradient(circle, rgba(52, 211, 153, 0.16), transparent 65%);
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(231,237,233,0.035) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(231,237,233,0.035) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .top { display: flex; align-items: center; justify-content: space-between; position: relative; z-index: 2; }
  .brand { display: flex; align-items: center; gap: 18px; }
  .mono { font-family: "JetBrains Mono", ui-monospace, monospace; }
  .badge {
    border: 1px solid rgba(52,211,153,0.35);
    background: rgba(52,211,153,0.1);
    color: #34D399;
    padding: 8px 16px;
    border-radius: 999px;
    font-size: 16px;
  }
  .center { position: relative; z-index: 2; max-width: 960px; }
  h1 { font-size: 72px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.04; margin-bottom: 18px; }
  .role { font-size: 28px; color: #34D399; margin-bottom: 22px; }
  .desc { font-size: 24px; color: #9AA8A0; line-height: 1.45; max-width: 820px; }
  .bottom {
    position: relative; z-index: 2;
    display: flex; align-items: center; justify-content: space-between;
    border-top: 1px solid rgba(231,237,233,0.12);
    padding-top: 24px;
    font-size: 18px;
    color: #9AA8A0;
  }
</style>
</head>
<body>
  <div class="glow"></div>
  <div class="grid"></div>
  <div class="top">
    <div class="brand">
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
        <rect x="2" y="2" width="60" height="60" rx="14" fill="#141C19" stroke="#34D399" stroke-opacity="0.45" stroke-width="2.5"/>
        <path d="M16 19L24.5 33V45M33 19L24.5 33" stroke="#E7EDE9" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M35.5 19H43.5C47.366 19 50 21.3 50 24.8C50 27.4 48.5 29.4 46.2 30.3C49.2 31.1 51 33.4 51 36.7C51 41.2 47.7 44 43 44H35.5V19Z" stroke="#34D399" stroke-width="4.2" stroke-linejoin="round"/>
        <path d="M35.5 31H43.5" stroke="#34D399" stroke-width="3.8" stroke-linecap="round"/>
      </svg>
      <span class="mono" style="font-size:18px;color:#E7EDE9;">yashbagalportfolio.vercel.app</span>
    </div>
    <span class="badge mono">Portfolio 2.0 · Omarchy OS</span>
  </div>
  <div class="center">
    <h1>Yash Ambarraj Bagal</h1>
    <p class="role mono">Software Engineer — Backend, Systems &amp; AI Infrastructure</p>
    <p class="desc">Reliable backend systems, native Rust software and local-first AI developer tools — featuring an interactive Linux-inspired workstation.</p>
  </div>
  <div class="bottom mono">
    <span>Omawall · Career Scout MCP · ReelForge · Brain MCP</span>
    <span style="color:#E7EDE9;">github.com/yash1648</span>
  </div>
</body>
</html>`;

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/chromium',
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.screenshot({ path: outPath });
await browser.close();
console.log('Generated OG image at', outPath);
