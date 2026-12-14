#!/usr/bin/env node
/**
 * 机场鸟（jichangn.homes）VitePress 构建后处理脚本：
 * 1. 按 INDEXABLE !== 'false' 动态生成 robots.txt（生产就绪默认开启，传 INDEXABLE=false 锁定预发布）
 * 2. 提取每页真实 dateModified 生成 sitemap.xml（排除 404、/search/ 及 noindex 页）
 * 3. 生成 rss.xml
 * 4. 生成 Cloudflare Pages _headers（绝不含 X-Robots-Tag: noindex）
 * 5. 生成 Pagefind 中文全文搜索索引
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
const publicDir = path.join(docsDir, 'public');
const distDir = path.join(docsDir, '.vitepress/dist');
const identity = JSON.parse(fs.readFileSync(path.join(root, 'PROJECT_IDENTITY.json'), 'utf8'));
const baseUrl = identity.domain.replace(/\/$/, '');
const isIndexable = process.env.INDEXABLE !== 'false';

if (!fs.existsSync(distDir)) {
  console.error('Build output missing:', distDir);
  process.exit(1);
}

// 1. robots.txt
const robotsTxt = isIndexable
  ? `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n\n# Development indexable:false mode. Set INDEXABLE=true when ready for production.\n`;

fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

// 2. Collect all markdown frontmatter metadata
function walkMd(dir) {
  const res = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.vitepress' || entry.name === 'public' || entry.name === 'node_modules') continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) res.push(...walkMd(p));
    else if (entry.name.endsWith('.md')) res.push(p);
  }
  return res;
}

function parseFrontmatter(mdText) {
  const m = mdText.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const fm = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.+)$/);
    if (!kv) continue;
    let val = kv[2].trim();
    if (val === 'true') val = true;
    else if (val === 'false') val = false;
    else if (val.startsWith('"') && val.endsWith('"')) {
      try {
        val = JSON.parse(val);
      } catch {
        val = val.slice(1, -1);
      }
    }
    fm[kv[1]] = val;
  }
  return fm;
}

function mdToRoute(mdPath) {
  const rel = path.relative(docsDir, mdPath).replace(/\\/g, '/').replace(/\.md$/, '');
  if (rel === 'index') return '/';
  if (rel.endsWith('/index')) return `/${rel.slice(0, -'/index'.length)}/`;
  return `/${rel}/`;
}

const mdFiles = walkMd(docsDir);
const publicUrls = [];

for (const file of mdFiles) {
  const rel = path.relative(docsDir, file).replace(/\\/g, '/');
  if (rel === '404.md' || rel === 'search/index.md') continue;
  const raw = fs.readFileSync(file, 'utf8');
  const fm = parseFrontmatter(raw);
  if (fm.noindex === true) continue;
  const route = mdToRoute(file);
  const lastmod = String(fm.dateModified || fm.date || '2026-12-14').slice(0, 10);
  publicUrls.push({
    route,
    loc: `${baseUrl}${route}`,
    lastmod,
    title: fm.seoTitle || fm.title || identity.brandNameZh,
    description: fm.description || identity.subtitle,
  });
}

publicUrls.sort((a, b) => a.route.localeCompare(b.route));

// 3. sitemap.xml (per-URL lastmod)
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicUrls.map(
    (u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

// 4. rss.xml
function xmlEsc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
const rssItems = publicUrls
  .filter((u) => u.route === '/' || u.route.startsWith('/brands/') || u.route.startsWith('/journey/') || u.route.startsWith('/pricing/'))
  .slice(0, 40);

const rssXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0">',
  '  <channel>',
  `    <title>${xmlEsc(identity.brandNameZh)}｜${xmlEsc(identity.tagline)}</title>`,
  `    <link>${baseUrl}/</link>`,
  `    <description>${xmlEsc(identity.subtitle)}</description>`,
  '    <language>zh-CN</language>',
  ...rssItems.map(
    (item) => `    <item>
      <title>${xmlEsc(item.title)}</title>
      <link>${item.loc}</link>
      <guid>${item.loc}</guid>
      <pubDate>${new Date(`${item.lastmod}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${xmlEsc(item.description)}</description>
    </item>`
  ),
  '  </channel>',
  '</rss>',
  '',
].join('\n');
fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf8');

// 5. Cloudflare Pages _headers（绝不含 X-Robots-Tag: noindex）
const headersContent = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/robots.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=300, must-revalidate

/sitemap.xml
  Content-Type: application/xml; charset=utf-8
  Cache-Control: public, max-age=0, must-revalidate

/rss.xml
  Content-Type: application/xml; charset=utf-8
  Cache-Control: public, max-age=0, must-revalidate

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/brand/*
  Cache-Control: public, max-age=2592000

/og/*
  Cache-Control: public, max-age=2592000

/evidence/*
  Cache-Control: public, max-age=2592000
`;
fs.writeFileSync(path.join(publicDir, '_headers'), headersContent, 'utf8');
fs.writeFileSync(path.join(distDir, '_headers'), headersContent, 'utf8');

// 6. Run Pagefind Chinese indexing
const pagefindBin = path.join(root, 'node_modules/.bin/pagefind');
execFileSync(pagefindBin, ['--site', distDir, '--force-language', 'zh-cn'], { stdio: 'inherit' });

console.log(`Postbuild complete: indexable=${isIndexable}, sitemap_urls=${publicUrls.length}`);
