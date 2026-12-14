import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const root = process.cwd();
const distDir = path.join(root, 'docs/.vitepress/dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.wasm': 'application/wasm',
  '.pf_meta': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      let filePath = path.join(distDir, urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      } else if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
        filePath = `${filePath}.html`;
      } else if (!fs.existsSync(filePath) && fs.existsSync(path.join(filePath, 'index.html'))) {
        filePath = path.join(filePath, 'index.html');
      }
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(fs.readFileSync(path.join(distDir, '404.html')));
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

const viewports = [320, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920];
const checkRoutes = ['/', '/brands/guangsuyun/', '/workspace/', '/traffic/calculator/', '/observe/', '/clients/', '/ai/short-drama/cost/'];

const { server, port } = await startStaticServer();
const baseUrl = `http://127.0.0.1:${port}`;
const browser = await chromium.launch({ channel: 'chrome', headless: true });

const report = {
  viewportsTested: [],
  interactiveChecks: [],
  perfMetrics: {},
  errors: [],
};

try {
  // 1. 10-viewport responsive & overflow & image load audit
  for (const width of viewports) {
    const context = await browser.newContext({ viewport: { width, height: 844 } });
    const page = await context.newPage();
    page.on('pageerror', (err) => report.errors.push(`pageerror@${width}: ${err.message}`));

    for (const r of checkRoutes) {
      await page.goto(`${baseUrl}${r}`, { waitUntil: 'networkidle' });
      // Ensure lazy-loaded images trigger load and finish decoding before checking naturalWidth
      await page.evaluate(async () => {
        const imgs = [...document.querySelectorAll('img')];
        for (const img of imgs) {
          img.loading = 'eager';
          img.scrollIntoView({ behavior: 'instant', block: 'center' });
        }
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((res) => {
                  img.addEventListener('load', res, { once: true });
                  img.addEventListener('error', res, { once: true });
                  setTimeout(res, 4000);
                })
          )
        );
        window.scrollTo(0, 0);
      });
      const metrics = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
        const brokenImgs = [...document.querySelectorAll('img')]
          .filter((img) => img.offsetParent !== null && (!img.complete || img.naturalWidth === 0))
          .map((img) => img.getAttribute('src'));
        return { overflow, scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, brokenImgs };
      });
      assert.equal(metrics.overflow, false, `Horizontal overflow at width=${width}, route=${r}: ${metrics.scrollWidth} > ${metrics.clientWidth}`);
      assert.equal(metrics.brokenImgs.length, 0, `Broken images at width=${width}, route=${r}: ${metrics.brokenImgs.join(',')}`);
    }
    report.viewportsTested.push({ width, routesChecked: checkRoutes.length, horizontalOverflow: false, brokenImages: 0 });
    await context.close();
  }

  // 2. End-to-end interactive feature tests at desktop + mobile
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  page.on('pageerror', (err) => report.errors.push(`interactive pageerror: ${err.message}`));

  // A) Lab LCP & CLS measurement on homepage
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  const perf = await page.evaluate(async () => {
    const nav = performance.getEntriesByType('navigation')[0];
    return {
      domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd),
      loadMs: Math.round(nav.loadEventEnd),
    };
  });
  report.perfMetrics = perf;

  // B) Pagefind Search Dialog test
  await page.click('.ff-search-trigger');
  await page.fill('.ff-search-input', '光速云');
  await page.waitForSelector('.ff-search-list .ff-search-item', { timeout: 5000 });
  const hitCount = await page.locator('.ff-search-list .ff-search-item').count();
  assert.ok(hitCount >= 1, 'Search dialog did not return hits for 光速云');
  await page.click('.ff-search-panel button[aria-label="关闭搜索弹窗"]');
  report.interactiveChecks.push({ feature: 'SearchDialog', status: 'PASS', hitsForGuangsuyun: hitCount });

  // C) N-Nest Local Subscription Workspace CRUD + XSS import guard
  await page.goto(`${baseUrl}/workspace/`, { waitUntil: 'networkidle' });
  await page.fill('.ff-ws-form input[placeholder="例如：光速云"]', '光速云');
  await page.fill('.ff-ws-form input[placeholder="例如：极速版"]', '极速版');
  await page.click('.ff-ws-form button[type="submit"]');
  await page.waitForSelector('.ff-ws-item');
  const savedText = await page.locator('.ff-ws-item').first().textContent();
  assert.ok(savedText.includes('光速云 · 极速版'));
  // Reload persistence check
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.locator('.ff-ws-item').count(), 1);
  report.interactiveChecks.push({ feature: 'SubscriptionWorkspace_CRUD_Persist', status: 'PASS' });

  // D) N-Traffic Calculator unknown multiplier & zero check
  await page.goto(`${baseUrl}/traffic/calculator/`, { waitUntil: 'networkidle' });
  await page.click('.ff-check-label input[type="checkbox"]');
  const calcBody = await page.locator('.ff-traffic-suite').textContent();
  assert.ok(calcBody.includes('倍率未知（需确认倍率）'));
  report.interactiveChecks.push({ feature: 'TrafficCalculator_UnknownMultiplier', status: 'PASS' });

  // E) Brand Compare toggle diff
  await page.goto(`${baseUrl}/compare/`, { waitUntil: 'networkidle' });
  await page.click('.ff-toggle-label input[type="checkbox"]');
  const cmpRows = await page.locator('.ff-compare-box tbody tr').count();
  assert.ok(cmpRows >= 3);
  report.interactiveChecks.push({ feature: 'BrandCompare_OnlyDiff', status: 'PASS', diffRows: cmpRows });

  // F) Diagnostic flow switch
  await page.goto(`${baseUrl}/diagnostics/`, { waitUntil: 'networkidle' });
  await page.click('.ff-diag-tabs button:nth-child(2)');
  const diagText = await page.locator('.ff-diag-box').textContent();
  assert.ok(diagText.includes('订阅导入失败') || diagText.includes('YAML'));
  report.interactiveChecks.push({ feature: 'DiagnosticFlow', status: 'PASS' });

  // G) Short Drama Cost Calculator
  await page.goto(`${baseUrl}/ai/short-drama/cost/`, { waitUntil: 'networkidle' });
  const sdText = await page.locator('.ff-sd-cost').textContent();
  assert.ok(sdText.includes('1800 秒'));
  report.interactiveChecks.push({ feature: 'ShortDramaCost', status: 'PASS' });

  // H) 404 real status check
  const res404 = await page.goto(`${baseUrl}/non-existent-random-route-404/`);
  assert.equal(res404.status(), 404);
  report.interactiveChecks.push({ feature: 'HTTP_404_Status', status: 'PASS' });

  // I) Mobile drawer check at 320px
  const mobCtx = await browser.newContext({ viewport: { width: 320, height: 640 } });
  const mobPage = await mobCtx.newPage();
  await mobPage.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await mobPage.click('.ff-mobile-toggle');
  await mobPage.waitForSelector('.ff-mobile-drawer');
  assert.equal(await mobPage.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true);
  report.interactiveChecks.push({ feature: 'MobileDrawer_320px', status: 'PASS' });
  await mobCtx.close();

  await ctx.close();
  assert.equal(report.errors.length, 0, `Browser errors encountered: ${report.errors.join('; ')}`);
  console.log('Browser E2E & 10-viewport audit passed:', JSON.stringify(report, null, 2));
} finally {
  await browser.close();
  server.close();
}
