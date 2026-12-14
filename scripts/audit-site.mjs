import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'docs/.vitepress/dist');
const isIndexable = process.env.INDEXABLE !== 'false';

const issues = [];
function fail(level, file, msg) {
  issues.push({ level, file, msg });
}

function walkHtml(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.name === 'pagefind' || e.name === 'assets' || e.name === 'evidence' || e.name === 'brand' || e.name === 'og') continue;
    if (e.isDirectory()) out.push(...walkHtml(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const htmlFiles = walkHtml(distDir);
if (htmlFiles.length < 80) {
  fail('P0', 'dist/', `Expected >= 80 HTML pages, got ${htmlFiles.length}`);
}

const seenTitles = new Map();
const forbiddenAbsolutePathRe = new RegExp('/' + 'Users/[A-Za-z0-9._-]+');
const forbiddenIsoRe = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z/;
const forbiddenRawEnumRe = /\b(user_supplied|vendor_reported|one_time_total|monthly_reset)\b/;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file);
  const html = fs.readFileSync(file, 'utf8');
  const is404 = rel === '404.html';
  const isSearch = rel === 'search/index.html' || rel === 'search.html';

  // 1. Check absolute local path leakage
  if (forbiddenAbsolutePathRe.test(html)) {
    fail('P0', rel, 'Machine-local home path leaked into static HTML');
  }

  // 2. Robots meta matches INDEXABLE switch
  const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
  const expectedRobots = is404 || isSearch || !isIndexable ? 'noindex, nofollow' : 'index, follow';
  if (!robotsMatch || robotsMatch[1].toLowerCase() !== expectedRobots) {
    fail('P0', rel, `Robots meta mismatch: got "${robotsMatch?.[1]}", expected "${expectedRobots}"`);
  }

  // 3. Unique Title & Meta Description & Canonical
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    fail('P0', rel, 'Missing <title>');
  } else {
    const t = titleMatch[1].trim();
    if (seenTitles.has(t)) {
      fail('P1', rel, `Duplicate <title> "${t}" also in ${seenTitles.get(t)}`);
    } else {
      seenTitles.set(t, rel);
    }
  }

  if (!is404) {
    const canMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    if (!canMatch || !canMatch[1].startsWith('https://jichangn.homes/')) {
      fail('P0', rel, `Invalid or missing canonical: ${canMatch?.[1]}`);
    }
  }

  // 4. Single H1 check
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>/gi)];
  if (!is404 && h1Matches.length !== 1) {
    fail('P1', rel, `Expected exactly 1 <h1>, found ${h1Matches.length}`);
  }

  // 5. Duplicate H2 check within page body
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const bodyHtml = mainMatch ? mainMatch[1] : html;
  const h2Texts = [...bodyHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, '').replace(/\u200B/g, '').trim()
  );
  const h2Set = new Set();
  for (const h2 of h2Texts) {
    if (h2Set.has(h2)) {
      fail('P1', rel, `Duplicate <h2> in page: "${h2}"`);
    }
    h2Set.add(h2);
  }

  // 6. Unparsed ** check & ISO date leakage & raw English enum check in visible main content
  const visibleText = bodyHtml.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ');
  if (visibleText.includes('**')) {
    fail('P1', rel, 'Found unparsed ** markers in visible text');
  }
  if (forbiddenIsoRe.test(visibleText)) {
    fail('P1', rel, 'Found raw ISO T00:00:00Z timestamp in visible text');
  }
  if (forbiddenRawEnumRe.test(visibleText)) {
    fail('P1', rel, 'Found raw English internal enum in visible text');
  }

  // 7. FAQPage JSON-LD verbatim sync check
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const ldm of ldMatches) {
    try {
      const json = JSON.parse(ldm[1]);
      const graph = json['@graph'] || [json];
      for (const node of graph) {
        if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
          const h3Texts = [...bodyHtml.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map((m) =>
            m[1].replace(/<[^>]+>/g, '').replace(/\u200B/g, '').trim()
          );
          for (const qObj of node.mainEntity) {
            if (!h3Texts.includes(qObj.name.trim())) {
              fail('P0', rel, `FAQPage question "${qObj.name}" missing exact match in visible <h3>`);
            }
          }
        }
      }
    } catch (e) {
      fail('P0', rel, `Invalid JSON-LD block: ${e.message}`);
    }
  }

  // 8. Check <img> tags declare explicit width and height
  const imgTags = [...bodyHtml.matchAll(/<img\b([^>]*)>/gi)];
  for (const im of imgTags) {
    const attrs = im[1];
    if (!/\bwidth=/.test(attrs) || !/\bheight=/.test(attrs)) {
      fail('P1', rel, `<img> missing explicit width/height: ${attrs.slice(0, 80)}`);
    }
  }
}

// 9. Check robots.txt, sitemap.xml, rss.xml, _headers, Apache configs
const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
if (isIndexable) {
  if (!robots.includes('Allow: /') || !robots.includes('Sitemap: https://jichangn.homes/sitemap.xml')) {
    fail('P0', 'robots.txt', 'indexable:true requires Allow: / and Sitemap: https://jichangn.homes/sitemap.xml');
  }
} else if (!robots.includes('Disallow: /')) {
  fail('P0', 'robots.txt', 'indexable:false requires Disallow: /');
}
const headersFile = fs.readFileSync(path.join(distDir, '_headers'), 'utf8');
if (headersFile.includes('X-Robots-Tag: noindex')) {
  fail('P0', '_headers', '_headers must NEVER contain X-Robots-Tag: noindex');
}
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
if (sitemap.includes('/404') || sitemap.includes('/search/')) {
  fail('P0', 'sitemap.xml', 'sitemap.xml must exclude 404 and /search/');
}

// 10. Verify zero machine-local home path in source code & scripts & data & reports
function scanTreeForLocalPath(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'dist', 'cache', 'evidence', '.vitepress'].includes(e.name)) {
      if (e.name === '.vitepress') {
        const sub = path.join(dir, e.name);
        for (const se of fs.readdirSync(sub, { withFileTypes: true })) {
          if (se.name === 'dist' || se.name === 'cache') continue;
          const sp = path.join(sub, se.name);
          if (se.isDirectory()) scanTreeForLocalPath(sp);
          else if (/\.(ts|js|mjs|vue|md|json|css)$/.test(se.name)) {
            if (forbiddenAbsolutePathRe.test(fs.readFileSync(sp, 'utf8'))) {
              fail('P0', path.relative(root, sp), 'Machine-local home path found in project source');
            }
          }
        }
      }
      continue;
    }
    const p = path.join(dir, e.name);
    if (e.isDirectory()) scanTreeForLocalPath(p);
    else if (/\.(ts|js|mjs|vue|md|json|css|htaccess|conf)$/.test(e.name)) {
      if (forbiddenAbsolutePathRe.test(fs.readFileSync(p, 'utf8'))) {
        fail('P0', path.relative(root, p), 'Machine-local home path found in project file');
      }
    }
  }
}
// 11 & 12. 45-page L1/L2 Han character count gate & cross-page long-paragraph dedup check
const L1_SLUGS = ['recommend', 'journey', 'brands', 'workspace', 'traffic', 'clients', 'knowledge', 'ai'];
const L2_SLUGS = [
  'ranking', 'offers', 'backup',
  'journey/getting-started', 'journey/choosing', 'journey/device-setup', 'journey/daily-use',
  'journey/management', 'journey/troubleshooting', 'journey/renewal',
  'compare', 'scenarios',
  'traffic/calculator', 'traffic/budget', 'traffic/multiplier', 'traffic/multi-device',
  'pricing', 'pricing/history', 'pricing/one-time',
  'connect', 'clients/windows', 'clients/macos', 'clients/android', 'clients/ios', 'clients/linux', 'clients/openwrt',
  'network', 'observe', 'diagnostics', 'intel', 'guides',
  'ai/network-guide', 'ai/short-drama', 'ai/short-drama/workflow', 'ai/short-drama/cost', 'ai/short-drama/rights', 'resources',
];

function countHan(text) {
  return (text.match(/[\u4e00-\u9fff]/g) || []).length;
}

function summarizeCounts(arr) {
  return {
    min: Math.min(...arr),
    max: Math.max(...arr),
    avg: Math.round(arr.reduce((a, b) => a + b, 0) / arr.length),
  };
}

const l1Counts = [];
const l2Counts = [];
const longParagraphs = new Map();

for (const [group, slugs, minHan] of [
  ['L1', L1_SLUGS, 9500],
  ['L2', L2_SLUGS, 7500],
]) {
  for (const slug of slugs) {
    const mdRel = `docs/${slug}/index.md`;
    const mdPath = path.join(root, mdRel);
    if (!fs.existsSync(mdPath)) {
      fail('P1', mdRel, `${group} markdown file missing`);
      continue;
    }
    const mdRaw = fs.readFileSync(mdPath, 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
    const hanCount = countHan(mdRaw);
    if (group === 'L1') l1Counts.push(hanCount);
    else l2Counts.push(hanCount);
    if (hanCount < minHan) {
      fail('P1', mdRel, `${group} Han character count ${hanCount} < ${minHan}`);
    }

    const htmlFile = path.join(distDir, slug, 'index.html');
    if (fs.existsSync(htmlFile)) {
      const pageHtml = fs.readFileSync(htmlFile, 'utf8');
      const mainStart = pageHtml.indexOf('<div class="ff-doc-main">');
      let docSlice = pageHtml;
      if (mainStart !== -1) {
        const endCandidates = ['<aside', '</main>', '<footer']
          .map((tag) => pageHtml.indexOf(tag, mainStart))
          .filter((idx) => idx !== -1);
        const mainEnd = endCandidates.length > 0 ? Math.min(...endCandidates) : pageHtml.length;
        docSlice = pageHtml.slice(mainStart, mainEnd);
      } else {
        const m = pageHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
        docSlice = m ? m[1] : pageHtml;
      }
      docSlice = docSlice.replace(/<details class="ff-mobile-toc">[\s\S]*?<\/details>/gi, '');
      for (const pm of docSlice.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
        const text = pm[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
        if (countHan(text) >= 120) {
          if (!longParagraphs.has(text)) longParagraphs.set(text, new Set());
          longParagraphs.get(text).add(slug);
        }
      }
    }
  }
}

let dupParagraphCount = 0;
for (const [text, slugs] of longParagraphs.entries()) {
  if (slugs.size > 1) {
    dupParagraphCount++;
    fail('P1', [...slugs].join(', '), `Cross-page duplicate paragraph (>=120 Han chars): ${text.slice(0, 60)}...`);
  }
}

const l1Stats = l1Counts.length ? summarizeCounts(l1Counts) : { min: 0, max: 0, avg: 0 };
const l2Stats = l2Counts.length ? summarizeCounts(l2Counts) : { min: 0, max: 0, avg: 0 };
console.log(
  `Cluster audit: L1(${l1Counts.length}/8 min=${l1Stats.min} max=${l1Stats.max} avg=${l1Stats.avg}), ` +
  `L2(${l2Counts.length}/37 min=${l2Stats.min} max=${l2Stats.max} avg=${l2Stats.avg}), ` +
  `dupParagraphs=${dupParagraphCount}`
);

scanTreeForLocalPath(root);

const p0 = issues.filter((i) => i.level === 'P0');
const p1 = issues.filter((i) => i.level === 'P1');
console.log(`Audit checked ${htmlFiles.length} HTML files. P0=${p0.length}, P1=${p1.length}`);
if (issues.length > 0) {
  console.log(JSON.stringify(issues.slice(0, 30), null, 2));
}
if (p0.length > 0 || p1.length > 0) {
  process.exit(1);
}
