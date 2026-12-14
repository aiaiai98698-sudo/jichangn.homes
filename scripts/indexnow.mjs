#!/usr/bin/env node
/**
 * IndexNow 安全提交辅助脚本（V6.0 规范版）
 * - 默认 strictly --dry-run，绝不未经明确授权外发 HTTP 提交
 * - 支持全量 Sitemap 队列或 --url https://jichangn.homes/... 增量变更提交
 * - 实提交前置校验：INDEXABLE !== 'false' + 非占位 INDEXNOW_KEY + 对应公钥验证文件存在
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const identity = JSON.parse(fs.readFileSync(path.join(root, 'PROJECT_IDENTITY.json'), 'utf8'));
const baseDomain = identity.domain.replace(/\/$/, '');
const distDir = path.join(root, 'docs/.vitepress/dist');
const publicDir = path.join(root, 'docs/public');
const isSubmit = process.argv.includes('--submit');
const isIndexable = process.env.INDEXABLE !== 'false';

function parseSingleUrls(argv) {
  const list = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--url' && i + 1 < argv.length) {
      list.push(argv[++i].trim());
    }
  }
  return list;
}

const sitemapPath = path.join(distDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('sitemap.xml not found. Run npm run build first.');
  process.exit(1);
}

const customUrls = parseSingleUrls(process.argv.slice(2));
const xml = fs.readFileSync(sitemapPath, 'utf8');
const rawUrls = customUrls.length > 0 ? customUrls : [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const dedupUrls = [];
const seen = new Set();
for (const u of rawUrls) {
  if (!u.startsWith(`${baseDomain}/`)) {
    console.error(`Rejected non-canonical host URL: ${u}`);
    process.exit(1);
  }
  if (!seen.has(u)) {
    seen.add(u);
    dedupUrls.push(u);
  }
}

const envKey = (process.env.INDEXNOW_KEY || '').trim();
const hasRealKey = Boolean(envKey) && !envKey.startsWith('REPLACE_WITH');
const effectiveKey = hasRealKey ? envKey : 'REPLACE_WITH_PRODUCTION_INDEXNOW_KEY';

const payload = {
  host: identity.hostname,
  key: effectiveKey,
  keyLocation: `${baseDomain}/${effectiveKey}.txt`,
  urlList: dedupUrls,
};

if (!isSubmit || !isIndexable) {
  console.log('[IndexNow DRY-RUN]', {
    indexable: isIndexable,
    mode: customUrls.length > 0 ? 'incremental-url-queue' : 'full-sitemap-queue',
    totalUrls: dedupUrls.length,
    sample: dedupUrls.slice(0, 5),
    note: !isIndexable
      ? 'INDEXABLE is false; live submission is blocked.'
      : 'Dry-run mode active. Pass --submit with INDEXNOW_KEY set after deployment & user authorization.',
  });
  process.exit(0);
}

if (!hasRealKey) {
  console.error('Live IndexNow submission requires a real INDEXNOW_KEY environment variable.');
  process.exit(1);
}

const keyFileInPublic = path.join(publicDir, `${effectiveKey}.txt`);
const keyFileInDist = path.join(distDir, `${effectiveKey}.txt`);
if (!fs.existsSync(keyFileInPublic) && !fs.existsSync(keyFileInDist)) {
  console.error(`Missing verification file ${effectiveKey}.txt in docs/public/ or dist/.`);
  process.exit(1);
}

const resp = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(15000),
});
console.log('[IndexNow LIVE SUBMIT]', { status: resp.status, ok: resp.ok, submittedUrls: dedupUrls.length });
if (!resp.ok) process.exit(1);
