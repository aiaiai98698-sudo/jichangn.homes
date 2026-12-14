import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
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

const { server, port } = await startStaticServer();
const baseUrl = `http://127.0.0.1:${port}`;
const browser = await chromium.launch({ channel: 'chrome', headless: true });

const requiredQueries = [
  '光速云', 'Roxi', '机场推荐', '机场流量', '机场订阅', '续费',
  '247GB', '99元年付', 'Clash', 'Shadowrocket', 'IEPL', 'IPLC',
  'VLESS', '节点超时', 'AI短剧', '免费资源',
];

try {
  const page = await browser.newPage();
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  const results = await page.evaluate(async (queries) => {
    const pf = await import('/pagefind/pagefind.js');
    await pf.init();
    const out = [];
    for (const q of queries) {
      const r = await pf.search(q);
      const top = r.results.length > 0 ? await r.results[0].data() : null;
      out.push({
        query: q,
        hits: r.results.length,
        topUrl: top?.url || null,
        topTitle: top?.meta?.title || null,
      });
    }
    return out;
  }, requiredQueries);

  const filters = await page.evaluate(async () => {
    const pf = await import('/pagefind/pagefind.js');
    await pf.init();
    return await pf.filters();
  });
  console.log('Pagefind filters:', JSON.stringify(filters));
  if (!filters || !filters.category || Object.keys(filters.category).length < 5) {
    throw new Error(`Expected Pagefind category filter with >=5 buckets, got: ${JSON.stringify(filters)}`);
  }

  console.log('Pagefind search verification (16 queries):');
  let failures = 0;
  for (const row of results) {
    console.log(`  ${row.query}: ${row.hits} hits -> ${row.topUrl}`);
    if (row.hits === 0) failures++;
  }
  if (failures > 0) {
    throw new Error(`${failures} Pagefind queries returned 0 hits`);
  }
} finally {
  await browser.close();
  server.close();
}
