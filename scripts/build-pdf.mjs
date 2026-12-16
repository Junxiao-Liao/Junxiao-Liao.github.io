#!/usr/bin/env node
/**
 * Zero-dependency build script to export exact 1-page A4 PDFs
 * (dist/Junxiao_Liao_CV.pdf, dist/Junxiao_Liao_CV_CN.pdf)
 * from the rendered HTML/CSS/Markdown site using headless Chrome/Edge over CDP.
 *
 * Usage:
 *   node scripts/build-pdf.mjs
 *   node scripts/build-pdf.mjs --margin 8 --out-dir dist
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

// A4 dimensions in mm and inches
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const MM_PER_INCH = 25.4;
const CSS_PX_PER_INCH = 96;

// Parse CLI flags
const args = process.argv.slice(2);
function getFlag(name, defaultValue) {
  const idx = args.indexOf(name);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  return defaultValue;
}

const MARGIN_MM = Number(getFlag('--margin', '8')); // minimal readable border (8mm)
const OUT_DIR = path.resolve(ROOT_DIR, getFlag('--out-dir', 'dist'));
const PREVIEW_DIR = getFlag('--preview', '');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
};

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Could not find Chrome/Edge executable. Set CHROME_PATH environment variable.');
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      const relPath = urlPath === '/' ? 'index.html' : decodeURIComponent(urlPath.replace(/^\/+/, ''));
      const fullPath = path.resolve(rootDir, relPath);
      if (!fullPath.startsWith(rootDir) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function launchBrowser(browserPath, userDataDir) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      browserPath,
      [
        '--headless=new',
        '--remote-debugging-port=0',
        '--no-sandbox',
        '--disable-gpu',
        '--disable-crash-reporter',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        '--disable-background-networking',
        `--user-data-dir=${userDataDir}`,
        'about:blank',
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] }
    );

    let stderrBuf = '';
    let settled = false;

    const timeout = setTimeout(() => {
      if (!settled) {
        settled = true;
        proc.kill();
        reject(new Error(`Timed out waiting for DevTools endpoint. stderr:\n${stderrBuf}`));
      }
    }, 15000);

    proc.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString();
      const match = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match && !settled) {
        settled = true;
        clearTimeout(timeout);
        const wsUrl = match[1];
        const port = new URL(wsUrl).port;
        resolve({ proc, wsUrl, debugPort: port });
      }
    });

    proc.on('exit', (code) => {
      if (!settled) {
        settled = true;
        clearTimeout(timeout);
        reject(new Error(`Browser exited early with code ${code}. stderr:\n${stderrBuf}`));
      }
    });
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.addEventListener('open', () => resolve());
      this.ws.addEventListener('error', (err) => reject(err));
      this.ws.addEventListener('message', (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id) {
          const entry = this.pending.get(msg.id);
          if (entry) {
            this.pending.delete(msg.id);
            if (msg.error) entry.reject(new Error(JSON.stringify(msg.error)));
            else entry.resolve(msg.result);
          }
        } else if (msg.method) {
          const handlers = this.listeners.get(msg.method);
          if (handlers) {
            for (const fn of handlers) fn(msg.params);
          }
        }
      });
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.close();
    }
  }
}

function countPdfPages(pdfBuffer) {
  const text = pdfBuffer.toString('latin1');
  // Chromium writes /Type /Pages ... /Count N
  const pagesDictMatch = text.match(/\/Type\s*\/Pages\b[\s\S]*?\/Count\s+(\d+)/);
  if (pagesDictMatch) return Number(pagesDictMatch[1]);
  // Fallback: count individual /Type /Page objects (not /Pages)
  const pageMatches = text.match(/\/Type\s*\/Page(?!s)\b/g);
  return pageMatches ? pageMatches.length : 0;
}

async function waitForPageReady(cdp, lang) {
  const deadline = Date.now() + 20000;
  let ready = false;
  while (Date.now() < deadline) {
    const res = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        const h1 = document.querySelector('#cv-content h1');
        const cssLink = document.querySelector('link[href^="cv.css"]');
        const cssLoaded = Boolean(cssLink && cssLink.sheet);
        const expectedLang = ${JSON.stringify(lang === 'cn' ? 'zh' : 'en')};
        const langMatches = document.documentElement.lang === expectedLang;
        return Boolean(h1 && cssLoaded && langMatches);
      })()`,
      returnByValue: true,
    });
    if (res.result?.value === true) {
      ready = true;
      break;
    }
    await new Promise((r) => setTimeout(r, 100));
  }

  if (!ready) {
    const diag = await cdp.send('Runtime.evaluate', {
      expression: `JSON.stringify({
        lang: document.documentElement.lang,
        hasMarked: typeof window.marked !== 'undefined',
        cvText: (document.getElementById('cv-content')?.innerText || '').slice(0, 120),
        cssLoaded: Boolean(document.querySelector('link[href^="cv.css"]')?.sheet)
      })`,
      returnByValue: true,
    });
    throw new Error(`Page failed to render CV for lang=${lang}: ${diag.result?.value}`);
  }

  // Wait for web fonts (e.g. Noto Serif SC) to finish loading
  await cdp.send('Runtime.evaluate', {
    expression: `Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 6000))])`,
    awaitPromise: true,
  });
  await new Promise((r) => setTimeout(r, 200));
}

async function exportLanguagePdf(debugPort, serverPort, { lang, outFile, marginMm, previewDir }) {
  const targetsResp = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
  const targets = await targetsResp.json();
  let pageTarget = targets.find((t) => t.type === 'page');
  if (!pageTarget) {
    const newResp = await fetch(`http://127.0.0.1:${debugPort}/json/new?about:blank`, { method: 'PUT' });
    pageTarget = await newResp.json();
  }

  const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
  await cdp.connect();

  try {
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    const url = `http://127.0.0.1:${serverPort}/index.html?lang=${lang}`;
    await cdp.send('Page.navigate', { url });
    await waitForPageReady(cdp, lang);

    // Inject clean PDF print layout overrides so margins are exact and uniform
    await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        const existing = document.getElementById('pdf-export-overrides');
        if (existing) existing.remove();
        const style = document.createElement('style');
        style.id = 'pdf-export-overrides';
        style.textContent = \`
          @media print {
            @page {
              size: ${A4_WIDTH_MM}mm ${A4_HEIGHT_MM}mm;
              margin: ${marginMm}mm;
            }
            #language-selector { display: none !important; }
            html, body {
              margin: 0 !important;
              padding: 0 !important;
              background: #ffffff !important;
            }
            #cv-content > h1:first-child {
              margin-top: 0 !important;
            }
            #cv-content > :last-child {
              margin-bottom: 0 !important;
            }
            #cv-content:lang(zh),
            #cv-content:lang(zh) * {
              font-family: 'Noto Serif SC', 'NotoSerifSC', 'SimSun', 'Microsoft YaHei', serif !important;
            }
          }
        \`;
        document.head.appendChild(style);
      })()`,
    });

    await cdp.send('Emulation.setEmulatedMedia', { media: 'print' });

    const paperWidthIn = A4_WIDTH_MM / MM_PER_INCH;
    const paperHeightIn = A4_HEIGHT_MM / MM_PER_INCH;
    const marginIn = marginMm / MM_PER_INCH;

    const printableWidthPx = ((A4_WIDTH_MM - 2 * marginMm) / MM_PER_INCH) * CSS_PX_PER_INCH;
    const printableHeightPx = ((A4_HEIGHT_MM - 2 * marginMm) / MM_PER_INCH) * CSS_PX_PER_INCH;

    async function measureHeightAtScale(scale) {
      const viewportWidth = Math.max(200, Math.round(printableWidthPx / scale));
      const viewportHeight = Math.max(200, Math.round(printableHeightPx / scale));
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: viewportWidth,
        height: viewportHeight,
        deviceScaleFactor: 1,
        mobile: false,
      });
      const res = await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          const cv = document.getElementById('cv-content');
          const rect = cv.getBoundingClientRect();
          return Math.max(rect.bottom, document.body.scrollHeight, document.documentElement.scrollHeight);
        })()`,
        returnByValue: true,
      });
      return Number(res.result.value);
    }

    // Binary search for the largest scale that fits cleanly inside 1 A4 page
    let lo = 0.4;
    let hi = 2.0;
    const TARGET_FILL = 0.99; // 1% safety margin against subpixel overflow

    for (let i = 0; i < 20; i++) {
      const mid = (lo + hi) / 2;
      const contentHeight = await measureHeightAtScale(mid);
      const scaledHeight = contentHeight * mid;
      if (scaledHeight <= printableHeightPx * TARGET_FILL) {
        lo = mid;
      } else {
        hi = mid;
      }
    }

    let finalScale = Math.round(lo * 1000) / 1000;
    let pdfBuffer = null;
    let pageCount = 0;

    // Print and guarantee exact 1-page PDF (step down slightly if Chromium rounds onto 2 pages)
    for (let attempt = 0; attempt < 15; attempt++) {
      const printRes = await cdp.send('Page.printToPDF', {
        landscape: false,
        displayHeaderFooter: false,
        printBackground: true,
        scale: finalScale,
        paperWidth: paperWidthIn,
        paperHeight: paperHeightIn,
        marginTop: marginIn,
        marginBottom: marginIn,
        marginLeft: marginIn,
        marginRight: marginIn,
        preferCSSPageSize: true,
      });
      pdfBuffer = Buffer.from(printRes.data, 'base64');
      pageCount = countPdfPages(pdfBuffer);
      if (pageCount === 1) break;
      finalScale = Math.round((finalScale - 0.005) * 1000) / 1000;
    }

    if (pageCount !== 1) {
      throw new Error(`Expected 1 page for ${lang}, got ${pageCount} pages (scale=${finalScale})`);
    }

    // Try nudging upward slightly if still 1 page, so we get maximal readable fill
    while (finalScale + 0.004 <= 2.0) {
      const probeScale = Math.round((finalScale + 0.004) * 1000) / 1000;
      const probeRes = await cdp.send('Page.printToPDF', {
        landscape: false,
        displayHeaderFooter: false,
        printBackground: true,
        scale: probeScale,
        paperWidth: paperWidthIn,
        paperHeight: paperHeightIn,
        marginTop: marginIn,
        marginBottom: marginIn,
        marginLeft: marginIn,
        marginRight: marginIn,
        preferCSSPageSize: true,
      });
      const probeBuf = Buffer.from(probeRes.data, 'base64');
      if (countPdfPages(probeBuf) === 1) {
        finalScale = probeScale;
        pdfBuffer = probeBuf;
      } else {
        break;
      }
    }

    fs.mkdirSync(OUT_DIR, { recursive: true });
    const outPath = path.join(OUT_DIR, outFile);
    fs.writeFileSync(outPath, pdfBuffer);

    const finalHeight = await measureHeightAtScale(finalScale);
    const fillPct = ((finalHeight * finalScale) / printableHeightPx) * 100;
    console.log(
      `[OK] ${outFile}: 1 page A4 | margin=${marginMm}mm | scale=${finalScale.toFixed(3)} | fill=${fillPct.toFixed(1)}% | size=${(pdfBuffer.length / 1024).toFixed(1)} KB`
    );

    if (previewDir) {
      fs.mkdirSync(previewDir, { recursive: true });
      // Render an A4-proportioned preview with the exact margin and scale
      const previewW = Math.round((A4_WIDTH_MM / MM_PER_INCH) * CSS_PX_PER_INCH);
      const previewH = Math.round((A4_HEIGHT_MM / MM_PER_INCH) * CSS_PX_PER_INCH);
      const marginPx = (marginMm / MM_PER_INCH) * CSS_PX_PER_INCH;

      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: previewW,
        height: previewH,
        deviceScaleFactor: 2,
        mobile: false,
      });
      await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          const s = document.createElement('style');
          s.textContent = \`
            @media print {
              html { width: ${previewW}px !important; height: ${previewH}px !important; overflow: hidden !important; background: #fff !important; }
              body { padding: ${marginPx}px !important; box-sizing: border-box !important; }
              #cv-content {
                width: ${printableWidthPx / finalScale}px !important;
                transform: scale(${finalScale});
                transform-origin: top left;
              }
            }
          \`;
          document.head.appendChild(s);
        })()`,
      });
      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      const pngPath = path.join(previewDir, `${outFile.replace(/\.pdf$/, '')}.png`);
      fs.writeFileSync(pngPath, Buffer.from(shot.data, 'base64'));
      console.log(`     Preview saved: ${pngPath}`);
    }
  } finally {
    cdp.close();
  }
}

async function main() {
  const browserPath = findBrowser();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-pdf-chrome-'));
  const { server, port: serverPort } = await startStaticServer(ROOT_DIR);

  let browserProc = null;
  try {
    const { proc, debugPort } = await launchBrowser(browserPath, userDataDir);
    browserProc = proc;

    const jobs = [
      { lang: 'en', outFile: 'Junxiao_Liao_CV.pdf', marginMm: MARGIN_MM, previewDir: PREVIEW_DIR },
      { lang: 'cn', outFile: 'Junxiao_Liao_CV_CN.pdf', marginMm: MARGIN_MM, previewDir: PREVIEW_DIR },
    ];

    for (const job of jobs) {
      await exportLanguagePdf(debugPort, serverPort, job);
    }
  } finally {
    if (browserProc) {
      try {
        browserProc.kill();
      } catch {}
    }
    server.close();
    // Wait briefly for Windows file locks on Chrome profile dir to release
    await new Promise((r) => setTimeout(r, 300));
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {}
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
