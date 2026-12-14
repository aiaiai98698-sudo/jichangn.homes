#!/usr/bin/env node
/**
 * 机场鸟（jichangn.homes）九份核心资料 & 实测图集只读导入脚本
 * 参数化接收外部资料目录，源码与产物绝不写入本机绝对路径。
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--') && i + 1 < argv.length) {
      args[argv[i].slice(2)] = argv[++i];
    }
  }
  return args;
}

const args = parseArgs(process.argv.slice(2));
const rootDir = process.cwd();
const docsDir = args['docs-dir'] || process.env.JCN_DOCS_DIR;
const speedtestDir = args['speedtest-dir'] || process.env.JCN_SPEEDTEST_DIR;
const gsyDir = args['gsy-dir'] || process.env.JCN_GSY_DIR;

if (!docsDir || !speedtestDir || !gsyDir) {
  console.error('Usage: node scripts/ingest-sources.mjs --docs-dir <dir> --speedtest-dir <dir> --gsy-dir <dir>');
  process.exit(1);
}

const dataDir = path.join(rootDir, 'data');
const rawEvidenceDir = path.join(rootDir, 'docs/public/evidence/raw');
const webpEvidenceDir = path.join(rootDir, 'docs/public/evidence/webp');
fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(rawEvidenceDir, { recursive: true });
fs.mkdirSync(webpEvidenceDir, { recursive: true });

function readTxt(namePart) {
  const files = fs.readdirSync(docsDir);
  const found = files.find((f) => f.includes(namePart) && f.endsWith('.txt'));
  if (!found) throw new Error(`Missing source TXT matching: ${namePart}`);
  return {
    filename: found,
    content: fs.readFileSync(path.join(docsDir, found), 'utf8').replace(/\r\n/g, '\n'),
  };
}

function writeJson(name, obj) {
  fs.writeFileSync(path.join(dataDir, name), JSON.stringify(obj, null, 2) + '\n', 'utf8');
}

function sha256File(filePath) {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex').toUpperCase();
}

function cleanStr(s) {
  return (s || '').replace(/\*\*/g, '').replace(/`/g, '').trim();
}

function extractLineField(block, labelRegex) {
  for (const line of block.split('\n')) {
    const m = line.match(labelRegex);
    if (m) return m[1].trim();
  }
  return '';
}

function parseKeywordsList(str) {
  return str
    .split(/[；;、,，\n]/)
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith('（') && !s.includes('关键词'));
}

// =====================================================================
// 1. 解析《推广机场品牌清单_SEO_GEO_AEO全品牌增强版_V2.2.txt》与《主推光速云品牌信息.txt》
// =====================================================================
const brandsTxt = readTxt('推广机场品牌清单');
const gsyTxt = readTxt('主推光速云品牌信息');
const appendixIdx = brandsTxt.content.indexOf('## 附录 A');
const formalBrandsPart = appendixIdx !== -1 ? brandsTxt.content.slice(0, appendixIdx) : brandsTxt.content;

const rawBrandChunks = formalBrandsPart
  .split(/(?=^## \d{2}｜)/m)
  .filter((c) => /^## \d{2}｜(?!品牌总索引|全站读取)/.test(c));
if (rawBrandChunks.length !== 34) {
  throw new Error(`Expected 34 brands, got ${rawBrandChunks.length}`);
}

const BRAND_SLUG_FROM_MAP = {};
const brands = [];
const rawPriceRecords = [];
const dedupPlans = [];
const affiliateLinks = [];
const brandFacts = [];
const brandQuestions = [];
const brandKeywords = [];
const dataConflicts = [];

function parseBillingCycle(text) {
  if (/一次|永久|不限时|不限时长/.test(text)) return 'one_time';
  if (/多年|两年|2年|三年|3年/.test(text)) return 'multi_year';
  if (/年付|\/年|每年|年$/.test(text)) return 'yearly';
  if (/半年/.test(text)) return 'half_yearly';
  if (/季付|\/季|每季/.test(text)) return 'quarterly';
  if (/月付|\/月|每月/.test(text)) return 'monthly';
  if (/免费|试用|体验/.test(text)) return 'free_or_trial';
  return 'unknown';
}

function parsePriceCell(cell) {
  const s = cleanStr(cell);
  const m = s.match(/(¥|￥|\$)?\s*([0-9]+(?:\.[0-9]+)?)\s*(元|USD|美元)?/);
  if (!m) {
    if (/免费/.test(s)) return { price: 0, currency: 'CNY', raw: s };
    return { price: null, currency: 'CNY', raw: s };
  }
  const currency = m[1] === '$' || /USD|美元/.test(s) ? 'USD' : 'CNY';
  return { price: Number(m[2]), currency, raw: s };
}

function parseTrafficCell(cell) {
  const s = cleanStr(cell);
  const m = s.match(/([0-9]+(?:\.[0-9]+)?)\s*(TB|GB|MB)/i);
  if (!m) return { amount: null, unit: null, cycle: /一次|永久|不限时|总/.test(s) ? 'total' : 'unknown', raw: s };
  let amount = Number(m[1]);
  let unit = m[2].toUpperCase();
  if (unit === 'TB') {
    amount = Number((amount * 1024).toFixed(2));
    unit = 'GB';
  }
  let cycle = 'unknown';
  if (/\/月|每月|月/.test(s)) cycle = 'monthly_reset';
  else if (/\/年|每年/.test(s)) cycle = 'yearly';
  else if (/一次|永久|总|不限时/.test(s)) cycle = 'one_time_total';
  else if (/\/日|每天|每日/.test(s)) cycle = 'daily';
  return { amount, unit, cycle, raw: s };
}

function parseHPriceTableRows(hSection, brandId, brandName) {
  const rows = [];
  const lines = hSection.split('\n');
  let currentHeader = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|')) {
      if (trimmed === '') currentHeader = [];
      continue;
    }
    if (/^\|[\s:-]+\|/.test(trimmed)) continue;
    const cells = trimmed.split('|').slice(1, -1).map((c) => cleanStr(c));
    if (cells.some((c) => /^(套餐|档位|名称|价格|费用|周期)$/.test(c))) {
      currentHeader = cells;
      continue;
    }
    if (/[¥￥$]/.test(trimmed)) {
      rows.push({ cells, header: currentHeader, rawLine: trimmed });
    }
  }
  return rows;
}

for (let idx = 0; idx < rawBrandChunks.length; idx++) {
  const chunk = rawBrandChunks[idx];
  const headerLine = chunk.split('\n')[0];
  const hm = headerLine.match(/^## (\d{2})｜(.+?)\s*·\s*(.+)$/);
  const rankOrder = Number(hm[1]);
  const brandName = hm[2].trim();
  const tierLabel = hm[3].trim();
  const isCommercial = rankOrder <= 15;
  const isFlagship = rankOrder === 1;

  const idMatch = chunk.match(/\*\*实体 ID：\*\*\s*`([^`]+)`/);
  const brandId = idMatch ? idMatch[1].trim() : `brand-${rankOrder}`;
  BRAND_SLUG_FROM_MAP[brandName] = brandId;

  const title = extractLineField(chunk, /- \*\*Title 候选：\*\*\s*(.+)/).replace('{{SITE_NAME}}', '机场鸟');
  const h1 = extractLineField(chunk, /- \*\*H1 候选：\*\*\s*(.+)/);
  const description = extractLineField(chunk, /- \*\*Meta Description 候选：\*\*\s*(.+)/);
  const infoGap = extractLineField(chunk, /- \*\*信息增量：\*\*\s*(.+)/);

  // Extract Section B Answer-First paragraphs
  const bStart = chunk.indexOf('### B.');
  const cStart = chunk.indexOf('### C.');
  const answerFirstText = bStart !== -1 && cStart !== -1
    ? chunk.slice(bStart, cStart).split('\n').slice(1).join('\n').trim()
    : '';

  // Extract C facts table
  const dStart = chunk.indexOf('### D.');
  const cPart = cStart !== -1 && dStart !== -1 ? chunk.slice(cStart, dStart) : '';
  const cFacts = [];
  let rawAffiliateUrls = [];
  for (const line of cPart.split('\n')) {
    const t = line.trim();
    if (!t.startsWith('|') || t.startsWith('|---') || t.includes('事实 ID')) continue;
    const cols = t.split('|').slice(1, -1).map((c) => c.trim());
    if (cols.length >= 4) {
      const fid = cleanStr(cols[0]);
      const rel = cleanStr(cols[1]);
      const val = cleanStr(cols[2]);
      const status = cleanStr(cols[3]);
      cFacts.push({ factId: fid, entityId: brandId, attribute: rel, value: val, status });
      if (fid.endsWith('-entry')) {
        const urls = cols[2].match(/https?:\/\/[^\s`；;]+/g) || [];
        rawAffiliateUrls.push(...urls);
      }
    }
  }

  // Extract D keywords
  const eStart = chunk.indexOf('### E.');
  const dPart = dStart !== -1 && eStart !== -1 ? chunk.slice(dStart, eStart) : '';
  const brandKwList = [];
  for (const line of dPart.split('\n')) {
    const t = line.trim();
    if (!t.startsWith('|') || t.startsWith('|---') || t.includes('搜索意图')) continue;
    const cols = t.split('|').slice(1, -1).map((c) => cleanStr(c));
    if (cols.length >= 3) {
      const kws = parseKeywordsList(cols[1]);
      for (const kw of kws) {
        brandKwList.push({
          keyword: kw,
          intent: cols[0],
          target: cols[2],
          canonicalUrl: `/brands/${brandId}/`,
          entityIds: [brandId],
          searchVolume: null,
        });
      }
    }
  }

  // Extract E price highlights
  const fStart = chunk.indexOf('### F.');
  const ePart = eStart !== -1 && fStart !== -1 ? chunk.slice(eStart, fStart) : '';
  const priceNotes = ePart
    .split('\n')
    .filter((l) => l.trim().startsWith('- '))
    .map((l) => l.trim().slice(2).trim());

  // Extract F FAQ
  const gStart = chunk.indexOf('### G.');
  const fPart = fStart !== -1 && gStart !== -1 ? chunk.slice(fStart, gStart) : '';
  const faqs = [];
  const faqBlocks = fPart.split(/\*\*Q\d+[\.．、]\s*/).slice(1);
  for (const fb of faqBlocks) {
    const lines = fb.split('\n');
    const q = cleanStr(lines[0]);
    const a = lines.slice(1).join(' ').trim();
    if (q && a) {
      faqs.push({ q, a });
      brandQuestions.push({
        id: `${brandId}-q${faqs.length}`,
        entityId: brandId,
        domain: 'brand',
        question: q,
        answer: a,
        canonicalUrl: `/brands/${brandId}/`,
      });
    }
  }

  // Extract G editorial guidance
  const hStart = chunk.indexOf('### H.');
  const gPart = gStart !== -1 && hStart !== -1 ? chunk.slice(gStart, hStart) : '';
  const thesis = extractLineField(gPart, /- \*\*文章独立论点：\*\*\s*(.+)/);
  const recommendedReaders = extractLineField(gPart, /- \*\*推荐读者：\*\*\s*(.+)/);
  const cautionNotes = extractLineField(gPart, /- \*\*不宜直接推荐的情况：\*\*\s*(.+)/);
  const compareTargets = extractLineField(gPart, /- \*\*横向研究：\*\*\s*(.+)/);

  // Extract H raw section
  const hPart = hStart !== -1 ? chunk.slice(hStart) : '';
  const regLineMatch = hPart.match(/\*\*注册链接：\*\*\s*`([^`]+)`/);
  const primaryAffUrl = rawAffiliateUrls[0] || (regLineMatch ? regLineMatch[1].trim() : '');

  // Fix Roxi & duplicate https edge case noted in V2.2
  const validAffUrl = primaryAffUrl.startsWith('https://https://')
    ? primaryAffUrl.replace('https://https://', 'https://')
    : primaryAffUrl;

  const couponMatch = hPart.match(/优惠码[：:\s]*`?([A-Za-z0-9_-]{2,20})`?/) || cPart.match(/优惠码\s*([A-Za-z0-9_-]{2,20})/);
  const couponCode = couponMatch ? couponMatch[1].trim() : null;

  const operatingSinceMatch = hPart.match(/(20\d{2})\s*年(?:开始)?运营/);
  const operatingSince = operatingSinceMatch ? operatingSinceMatch[1] : null;

  const priceRowObjs = parseHPriceTableRows(hPart, brandId, brandName);
  const brandPlans = [];
  priceRowObjs.forEach((rowObj, rIdx) => {
    const cells = rowObj.cells;
    const planName = cells[0] || `套餐 ${rIdx + 1}`;
    // Find which cell holds price
    const priceCell = cells.find((c) => /[¥￥$]/.test(c)) || cells[1] || '';
    const parsedPrice = parsePriceCell(priceCell);
    const trafficCell = cells.find((c) => /[0-9]+\s*(?:GB|TB|MB)/i.test(c)) || '';
    const parsedTraffic = parseTrafficCell(trafficCell);
    const cycleSource = [planName, ...cells].join(' ');
    const billingCycle = parseBillingCycle(cycleSource);

    // Try extracting device limit
    let deviceLimit = null;
    const devCell = cells.find((c) => /不限设备|\d+\s*台|\d+\s*设备|限制/.test(c));
    if (devCell) deviceLimit = devCell;

    const record = {
      planId: `${brandId}-raw-${rIdx + 1}`,
      brandId,
      brandName,
      name: planName,
      price: parsedPrice.price,
      currency: parsedPrice.currency,
      rawPriceText: parsedPrice.raw,
      billingCycle,
      trafficAmount: parsedTraffic.amount,
      trafficUnit: parsedTraffic.unit,
      trafficCycle: parsedTraffic.cycle === 'unknown' && billingCycle === 'monthly'
        ? 'monthly_reset'
        : parsedTraffic.cycle === 'unknown' && billingCycle === 'one_time'
          ? 'one_time_total'
          : parsedTraffic.cycle,
      rawTrafficText: parsedTraffic.raw || null,
      resetRules: billingCycle === 'one_time' ? '一次性总量，不按月重置' : billingCycle === 'monthly' || billingCycle === 'yearly' ? '按计费资料周期重置（具体以官网为准）' : '待核实',
      deviceLimit,
      trafficMultiplier: /全节点\s*1\s*倍|1\s*倍/.test(cycleSource) ? '1x（资料记载部分套餐）' : null,
      protocols: [],
      clientConditions: null,
      entitlements: cells.slice(2).join('；') || null,
      couponRules: couponCode ? `资料记录代码 ${couponCode}（适用条件待核对）` : null,
      sourceId: 'src-brand-list-v2-2',
      sourceDate: '2026-12-09',
      checkedAt: null,
      saleStatus: 'unverified_vendor_record',
      verificationStatus: 'user_supplied',
      limitations: '源自品牌档案原始价格行，尚未执行外网实时下单核验。',
      rawCells: cells,
    };
    rawPriceRecords.push(record);
    brandPlans.push(record);
  });

  // Extract feature bullets from H
  const features = [];
  for (const line of hPart.split('\n')) {
    const lm = line.trim().match(/^-\s+(.+)/);
    if (lm) features.push(cleanStr(lm[1]));
  }

  const networkFact = cFacts.find((f) => f.factId.endsWith('-network'))?.value || '';
  const clientFact = cFacts.find((f) => f.factId.endsWith('-client'))?.value || '';
  const limitsFact = cFacts.find((f) => f.factId.endsWith('-limits'))?.value || '';
  const availFact = cFacts.find((f) => f.factId.endsWith('-availability'))?.value || '';
  const perfFact = cFacts.find((f) => f.factId.endsWith('-performance'))?.value || '';

  // Compute deduplicated entry metrics cleanly
  const monthlyPlans = brandPlans.filter((p) => p.billingCycle === 'monthly' && p.price !== null);
  const yearlyPlans = brandPlans.filter((p) => p.billingCycle === 'yearly' && p.price !== null);
  const oneTimePlans = brandPlans.filter((p) => p.billingCycle === 'one_time' && p.price !== null);

  brands.push({
    brandId,
    slug: brandId,
    name: brandName,
    rankOrder,
    tier: isFlagship ? 'flagship' : isCommercial ? 'commercial' : 'listed',
    tierLabel,
    isCommercial,
    isFlagship,
    operatingSince,
    canonicalUrl: `/brands/${brandId}/`,
    seoTitle: title,
    h1,
    metaDescription: description,
    infoGap,
    thesis,
    answerFirst: answerFirstText,
    networkSummary: networkFact,
    clientSummary: clientFact,
    limitations: limitsFact,
    availabilitySummary: availFact,
    performanceSummary: perfFact,
    recommendedReaders,
    cautionNotes,
    compareTargets,
    priceNotes,
    features,
    couponCode,
    affiliateUrl: validAffUrl,
    rawAffiliateUrls,
    planCountRaw: brandPlans.length,
    minMonthlyPrice: monthlyPlans.length ? Math.min(...monthlyPlans.map((p) => p.price)) : null,
    minYearlyPrice: yearlyPlans.length ? Math.min(...yearlyPlans.map((p) => p.price)) : null,
    minOneTimePrice: oneTimePlans.length ? Math.min(...oneTimePlans.map((p) => p.price)) : null,
    facts: cFacts,
    faqs,
    sourceId: 'src-brand-list-v2-2',
    sourceDate: '2026-12-09',
  });

  affiliateLinks.push({
    brandId,
    brandName,
    rankOrder,
    isCommercial,
    primaryUrl: validAffUrl,
    allRawUrls: rawAffiliateUrls,
    couponCode,
    rel: 'nofollow sponsored noopener',
    disclosureRequired: true,
    verificationStatus: 'preserved_from_source_unverified_live',
  });

  brandFacts.push(...cFacts);
  brandKeywords.push(...brandKwList);
}

if (rawPriceRecords.length !== 231) {
  throw new Error(`Expected 231 raw price records, got ${rawPriceRecords.length}`);
}

// 光速云完整七档标准化去重套餐（与 V34.0 第 11.1 节及品牌清单 V2.2 对齐，并登记与主推TXT 4档记录的差异）
const guangsuyunCanonicalPlans = [
  {
    planId: 'guangsuyun-speed',
    brandId: 'guangsuyun',
    brandName: '光速云',
    name: '极速版',
    price: 25,
    currency: 'CNY',
    billingCycle: 'monthly',
    trafficAmount: 168,
    trafficUnit: 'GB',
    trafficCycle: 'monthly_reset',
    resetRules: '按月度计费周期重置',
    deviceLimit: '不限设备（资料记载）',
    trafficMultiplier: '全节点 1x（极速版专项资料）',
    protocols: ['VLESS', 'Shadowsocks'],
    clientConditions: '自研客户端及第三方 Clash / Shadowrocket 订阅',
    entitlements: '全球 IPLC、单节点标称最高 2.5Gbps；支持半年9折/年付8折/两年75折/三年7折（待核验）',
    couponRules: '新人优惠码 AMM（具体条件待核验）',
    homeFixedSlot: 1,
    sourceId: 'src-gsy-special',
    sourceDate: '2026-12-09',
    checkedAt: null,
    saleStatus: 'unverified_vendor_record',
    verificationStatus: 'user_supplied',
    limitations: '2.5Gbps 为标称上限规格，非实测保障速度。',
  },
  {
    planId: 'guangsuyun-light-yearly',
    brandId: 'guangsuyun',
    brandName: '光速云',
    name: '轻量版',
    price: 99,
    currency: 'CNY',
    billingCycle: 'yearly',
    equivalentMonthlyPrice: 8.25,
    trafficAmount: 69,
    trafficUnit: 'GB',
    trafficCycle: 'monthly_reset',
    resetRules: '按月发放 69GB/月（全年按 12 个月周期计，不可跨月累计）',
    deviceLimit: '不限设备（资料记载）',
    trafficMultiplier: null,
    protocols: ['VLESS'],
    clientConditions: '自研客户端及第三方订阅',
    entitlements: '轻量入门年付档；99元/年为实际年付金额，8.25元/月仅作折算参考',
    couponRules: '原资料注明轻量版不打折',
    homeFixedSlot: 2,
    sourceId: 'src-gsy-special',
    sourceDate: '2026-12-09',
    checkedAt: null,
    saleStatus: 'unverified_vendor_record',
    verificationStatus: 'user_supplied',
    limitations: '不可将 8.25 元折算价写作实际月付售价。',
  },
  {
    planId: 'guangsuyun-snooker-147',
    brandId: 'guangsuyun',
    brandName: '光速云',
    name: '致敬斯诺克147永久套餐',
    price: 147,
    currency: 'CNY',
    billingCycle: 'one_time',
    trafficAmount: 247,
    trafficUnit: 'GB',
    trafficCycle: 'one_time_total',
    resetRules: '247GB 总流量一次性额度，用完即止，不按月重置',
    deviceLimit: '不限设备（资料记载）',
    trafficMultiplier: null,
    protocols: ['VLESS'],
    clientConditions: '自研客户端及第三方订阅',
    entitlements: '不限时一次性总流量包；“永久”为原始产品名称，不代表无限流量或品牌永久运营保证',
    couponRules: '原资料注明 147 元一次性套餐不打折',
    homeFixedSlot: 3,
    sourceId: 'src-gsy-special',
    sourceDate: '2026-12-09',
    checkedAt: null,
    saleStatus: 'unverified_vendor_record',
    verificationStatus: 'user_supplied',
    limitations: '247GB 为总流量而非每月 247GB。',
  },
  {
    planId: 'guangsuyun-stream',
    brandId: 'guangsuyun',
    brandName: '光速云',
    name: '流光版',
    price: 34,
    currency: 'CNY',
    billingCycle: 'monthly',
    trafficAmount: 268,
    trafficUnit: 'GB',
    trafficCycle: 'monthly_reset',
    resetRules: '按月度计费周期重置',
    deviceLimit: null,
    trafficMultiplier: null,
    protocols: ['VLESS'],
    clientConditions: '自研客户端及第三方订阅',
    entitlements: 'V2.2 品牌清单记录月付档，具体倍率与设备限制需购买页核实',
    couponRules: '新人优惠码 AMM（适用条件待核验）',
    homeFixedSlot: null,
    sourceId: 'src-brand-list-v2-2',
    sourceDate: '2026-12-09',
    checkedAt: null,
    saleStatus: 'unverified_vendor_record',
    verificationStatus: 'user_supplied',
    limitations: '主推专项 TXT 未列此档，V2.2 清单保留该档位；已登记资料差异。',
  },
  {
    planId: 'guangsuyun-quantum',
    brandId: 'guangsuyun',
    brandName: '光速云',
    name: '量子版',
    price: 68,
    currency: 'CNY',
    billingCycle: 'monthly',
    trafficAmount: 568,
    trafficUnit: 'GB',
    trafficCycle: 'monthly_reset',
    resetRules: '按月度计费周期重置',
    deviceLimit: null,
    trafficMultiplier: null,
    protocols: ['VLESS'],
    clientConditions: '自研客户端及第三方订阅',
    entitlements: 'V2.2 品牌清单记录高流量月付档',
    couponRules: '新人优惠码 AMM（适用条件待核验）',
    homeFixedSlot: null,
    sourceId: 'src-brand-list-v2-2',
    sourceDate: '2026-12-09',
    checkedAt: null,
    saleStatus: 'unverified_vendor_record',
    verificationStatus: 'user_supplied',
    limitations: '主推专项 TXT 未列此档，V2.2 清单保留该档位；已登记资料差异。',
  },
  {
    planId: 'guangsuyun-unlimited',
    brandId: 'guangsuyun',
    brandName: '光速云',
    name: '无界版',
    price: 138,
    currency: 'CNY',
    billingCycle: 'monthly',
    trafficAmount: 900,
    trafficUnit: 'GB',
    trafficCycle: 'monthly_reset',
    resetRules: '按月度计费周期重置',
    deviceLimit: null,
    trafficMultiplier: null,
    protocols: ['VLESS'],
    clientConditions: '自研客户端及第三方订阅',
    entitlements: 'V2.2 品牌清单记录大流量月付档',
    couponRules: '新人优惠码 AMM（适用条件待核验）',
    homeFixedSlot: null,
    sourceId: 'src-brand-list-v2-2',
    sourceDate: '2026-12-09',
    checkedAt: null,
    saleStatus: 'unverified_vendor_record',
    verificationStatus: 'user_supplied',
    limitations: '主推专项 TXT 未列此档，V2.2 清单保留该档位；已登记资料差异。',
  },
  {
    planId: 'guangsuyun-custom',
    brandId: 'guangsuyun',
    brandName: '光速云',
    name: '定制套餐',
    price: 680,
    currency: 'CNY',
    billingCycle: 'monthly',
    trafficAmount: 500,
    trafficUnit: 'GB',
    trafficCycle: 'monthly_reset',
    resetRules: '按月度计费周期重置',
    deviceLimit: '不限客户端数量，多端同时在线（资料记载）',
    trafficMultiplier: '独享原生 IP / 独立带宽（线下确认）',
    protocols: ['VLESS', 'IPLC'],
    clientConditions: '按需独立部署，客服一对一确认线路类型与覆盖地区',
    entitlements: '全 IPLC 专线接入与独享原生 IP；专属定制权益不可外推至普通套餐',
    couponRules: '半年9折 / 年付8折 / 两年75折 / 三年7折（资料记载）',
    homeFixedSlot: null,
    sourceId: 'src-gsy-special',
    sourceDate: '2026-12-09',
    checkedAt: null,
    saleStatus: 'unverified_vendor_record',
    verificationStatus: 'user_supplied',
    limitations: '独立部署特性仅适用于本档，不适用于极速版/轻量版/147元套餐。',
  },
];

// 构建其余品牌去重套餐集合（按 brandId + name + billingCycle + price 去重）
const dedupKeyMap = new Map();
for (const gp of guangsuyunCanonicalPlans) {
  dedupKeyMap.set(`${gp.brandId}::${gp.name}::${gp.billingCycle}::${gp.price}`, gp);
}
for (const r of rawPriceRecords) {
  if (r.brandId === 'guangsuyun') continue;
  const k = `${r.brandId}::${r.name}::${r.billingCycle}::${r.price}`;
  if (!dedupKeyMap.has(k)) {
    dedupKeyMap.set(k, { ...r, planId: `${r.brandId}-plan-${dedupKeyMap.size + 1}` });
  }
}
for (const p of dedupKeyMap.values()) dedupPlans.push(p);

dataConflicts.push(
  {
    conflictId: 'conflict-gsy-plan-count',
    entityId: 'guangsuyun',
    field: 'plans',
    sourceA: { name: '主推光速云品牌信息.txt', value: '详细列出 4 档（147元永久/99元年付/25元月付/680元定制）' },
    sourceB: { name: '推广机场品牌清单 V2.2', value: '列出全部 7 档（含流光版 34元、量子版 68元、无界版 138元）' },
    resolution: '全品牌评测页保留全部 7 档完整记录，首页按 V34.0 固定展示 3 档代表套餐（极速版/轻量版/147元一次性），并标注各档来源。',
  },
  {
    conflictId: 'conflict-gsy-speed-records',
    entityId: 'guangsuyun',
    field: 'performance',
    sourceA: { name: '品牌文字历史记录（2026-10-19）', value: '香港 22ms/529Mbps 等文字记录，无截图与完整测试环境' },
    sourceB: { name: '2026-08-11 & 2026-08-19 实测截图集', value: 'MAI-TEST-BOT 截图（2026-08-11）与 MiaoKo 5张解锁测速截图（2026-08-19，含三网SS与70节点Vless）' },
    resolution: '两者分栏单独展示，严禁混同，并均注明采集日期、工具版本与单日快照局限。',
  },
  {
    conflictId: 'conflict-kexinyun-date',
    entityId: 'kexinyun',
    field: 'measurementDate',
    sourceA: { name: '可信云-节点测速实测.png 图像底部', value: '仅显示 15:32:35 CST，完整年月日被裁切或未清晰显示' },
    sourceB: { name: 'speedtest-manifest.json', value: 'dateConfidence: date-inferred-from-batch-time-visible-in-image (暂记 2026-08-11)' },
    resolution: '按原始说明标注为“按批次暂记 2026-08-11，正式发布前需复核原始测试记录”。',
  },
  {
    conflictId: 'conflict-package-extra-images',
    entityId: 'worryfree / breezenet',
    field: 'evidencePackageScope',
    sourceA: { name: 'speedtest-manifest.json', value: '清单登记 16 张 PNG' },
    sourceB: { name: '测速资料包目录实际文件', value: '另含 微风-节点测速实测.png（2026-07-19）、无忧链接.jpg 与 无忧链接2.jpg（2026-07-18）共 3 张' },
    resolution: '按用户确认方案全部纳入只读证据库，并在元数据明确标注“目录实存补充文件（非2026-08-11清单16图批次）”。',
  }
);

// =====================================================================
// 2. 解析 28 份代理客户端档案
// =====================================================================
const clientsTxt = readTxt('通用机场代理客户端大全');
const clientBlocks = clientsTxt.content.split(/(?=^04\.\d{2}｜)/m).filter((b) => /^04\.\d{2}｜/.test(b));
if (clientBlocks.length !== 28) {
  throw new Error(`Expected 28 clients, got ${clientBlocks.length}`);
}

const clients = [];
const clientQuestions = [];
const clientKeywords = [];

for (const cb of clientBlocks) {
  const firstLine = cb.split('\n')[0];
  const cm = firstLine.match(/^04\.(\d{2})｜(.+)$/);
  const order = Number(cm[1]);
  const name = cm[2].trim();
  const clientId = extractLineField(cb, /^客户端ID：(.+)$/);
  const aliases = extractLineField(cb, /^名称\/别名：(.+)$/);
  const platformsRaw = extractLineField(cb, /^平台范围：(.+)$/);
  const officialUrl = extractLineField(cb, /^官方项目\/产品入口：(.+)$/);
  const checkedNote = extractLineField(cb, /^资料检查：(.+)$/);
  const factsText = extractLineField(cb, /^功能事实与更新：(.+)$/);
  const researchFocus = extractLineField(cb, /^独立研究方向：(.+)$/);
  const answerFirst = extractLineField(cb, /^Answer-First介绍：(.+)$/);
  const seoTitle = extractLineField(cb, /^SEO Title：(.+)$/);
  const h1 = extractLineField(cb, /^H1：(.+)$/);
  const metaDescription = extractLineField(cb, /^Meta Description：(.+)$/);
  const kwLine = extractLineField(cb, /^搜索关键词（12组候选）：(.+)$/);
  const kws = parseKeywordsList(kwLine);

  const platforms = [];
  if (/Windows/i.test(platformsRaw)) platforms.push('windows');
  if (/macOS/i.test(platformsRaw)) platforms.push('macos');
  if (/Android/i.test(platformsRaw)) platforms.push('android');
  if (/iOS|iPadOS/i.test(platformsRaw)) platforms.push('ios');
  if (/Linux/i.test(platformsRaw)) platforms.push('linux');
  if (/OpenWrt|ImmortalWrt/i.test(platformsRaw)) platforms.push('openwrt');

  const cores = [];
  if (/Mihomo/i.test(cb)) cores.push('Mihomo');
  if (/sing-box/i.test(cb)) cores.push('sing-box');
  if (/Xray|V2Ray/i.test(cb)) cores.push('Xray-core');
  if (/Clash/i.test(cb) && !cores.includes('Mihomo')) cores.push('Clash系内核');

  const protocols = [];
  for (const p of ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC', 'AnyTLS']) {
    if (cb.includes(p)) protocols.push(p);
  }

  // Extract 3 AEO Q&A
  const qaMatches = [...cb.matchAll(/AEO问答[一二三]：([^\n]+)\n答：([^\n]+)/g)];
  const faqs = qaMatches.map((m, i) => {
    const q = m[1].trim();
    const a = m[2].trim();
    clientQuestions.push({
      id: `${clientId}-q${i + 1}`,
      entityId: clientId,
      domain: 'client',
      question: q,
      answer: a,
      canonicalUrl: `/clients/#${clientId}`,
    });
    return { q, a };
  });

  for (const kw of kws) {
    clientKeywords.push({
      keyword: kw,
      intent: 'client',
      canonicalUrl: `/clients/#${clientId}`,
      entityIds: [clientId],
      searchVolume: null,
    });
  }

  clients.push({
    clientId,
    order,
    name,
    aliases,
    platformsRaw,
    platforms,
    cores,
    protocols,
    officialUrl,
    checkedNote,
    factsText,
    researchFocus,
    answerFirst,
    seoTitle,
    h1,
    metaDescription,
    keywords: kws,
    faqs,
    sourceId: 'src-clients-v2',
    sourceDate: '2026-12-09',
  });
}

// =====================================================================
// 3. 解析 45 份通用 AI 工具档案
// =====================================================================
const aiTxt = readTxt('通用AI工具大全');
const aiBlocks = aiTxt.content.split(/(?=^===== AI-\d{3}｜)/m).filter((b) => /^===== AI-\d{3}｜/.test(b));
if (aiBlocks.length !== 45) {
  throw new Error(`Expected 45 AI tools, got ${aiBlocks.length}`);
}

const aiTools = [];
const aiQuestions = [];
const aiKeywords = [];

for (const ab of aiBlocks) {
  const hm = ab.split('\n')[0].match(/^===== (AI-\d{3})｜(.+?) =====$/);
  const code = hm[1].trim();
  const name = hm[2].trim();
  const category = extractLineField(ab, /^分类：(.+)$/);
  const entityId = extractLineField(ab, /^实体ID：(.+)$/);
  const provider = extractLineField(ab, /^提供方：(.+)$/);
  const entryUrl = extractLineField(ab, /^入口：(.+)$/);
  const status = extractLineField(ab, /^状态：(.+)$/);
  const sourceUrls = extractLineField(ab, /^来源：(.+)$/);
  const seoTitle = extractLineField(ab, /^Title：(.+)$/);
  const h1 = extractLineField(ab, /^H1：(.+)$/);
  const metaDescription = extractLineField(ab, /^Description：(.+)$/);
  const kwLine = extractLineField(ab, /^关键词候选（12组）：(.+)$/);
  const kws = parseKeywordsList(kwLine);

  const bMatch = ab.match(/B｜Answer-First原创介绍\n([\s\S]*?)\nC｜GEO实体及关系/);
  const answerFirst = bMatch ? bMatch[1].trim() : '';
  const mainTask = extractLineField(ab, /^主要研究任务：(.+)$/);
  const limits = extractLineField(ab, /^实际限制：(.+)$/);
  const compareWith = extractLineField(ab, /^比较对象：(.+)$/) || extractLineField(ab, /比较对象：([^。；]+)/);

  const qaMatches = [...ab.matchAll(/Q\d+：([^\n]+)\nA：([^\n]+)/g)];
  const faqs = qaMatches.map((m, i) => {
    const q = m[1].trim();
    const a = m[2].trim();
    aiQuestions.push({
      id: `${entityId}-q${i + 1}`,
      entityId,
      domain: 'ai',
      question: q,
      answer: a,
      canonicalUrl: `/ai/#${entityId}`,
    });
    return { q, a };
  });

  for (const kw of kws) {
    aiKeywords.push({
      keyword: kw,
      intent: 'ai_tool',
      canonicalUrl: `/ai/#${entityId}`,
      entityIds: [entityId],
      searchVolume: null,
    });
  }

  aiTools.push({
    code,
    entityId,
    name,
    category,
    provider,
    entryUrl,
    status,
    sourceUrls: sourceUrls.split(';').map((s) => s.trim()).filter(Boolean),
    seoTitle,
    h1,
    metaDescription,
    answerFirst,
    mainTask,
    limits,
    compareWith,
    keywords: kws,
    faqs,
    sourceId: 'src-ai-tools-v1',
    sourceDate: '2026-12-09',
  });
}

// =====================================================================
// 4. 解析 48 份免费资源档案
// =====================================================================
const resTxt = readTxt('通用免费资源分享大全');
const resBlocks = resTxt.content.split(/(?=^### FR-\d{3}｜)/m).filter((b) => /^### FR-\d{3}｜/.test(b));
if (resBlocks.length !== 48) {
  throw new Error(`Expected 48 free resources, got ${resBlocks.length}`);
}

const resources = [];
const resourceQuestions = [];
const resourceKeywords = [];

for (const rb of resBlocks) {
  const hm = rb.split('\n')[0].match(/^### (FR-\d{3})｜(.+)$/);
  const code = hm[1].trim();
  const name = hm[2].trim();
  const line2 = rb.split('\n')[1] || '';
  const idMatch = line2.match(/资源ID：([^；]+)/);
  const provMatch = line2.match(/提供方：([^；]+)/);
  const catMatch = line2.match(/所属分类：([^；]+)/);
  const platMatch = line2.match(/访问平台：([^。]+)/);

  const entityId = idMatch ? idMatch[1].trim() : code.toLowerCase();
  const provider = provMatch ? provMatch[1].trim() : '';
  const category = catMatch ? catMatch[1].trim() : '';
  const platform = platMatch ? platMatch[1].trim() : '';
  const officialUrl = extractLineField(rb, /^官方入口：(.+)$/) || extractLineField(rb, /^来源或待核验入口：(.+)$/);
  const verifyState = extractLineField(rb, /^资料核验状态：(.+)$/);
  const freeType = extractLineField(rb, /^免费类型：(.+)$/).replace(/。$/, '');
  const answerFirst = extractLineField(rb, /^Answer-First介绍：(.+)$/);
  const limits = extractLineField(rb, /^使用条件与限制：(.+)$/);
  const seoTitle = extractLineField(rb, /^SEO Title候选：(.+)$/);
  const h1 = extractLineField(rb, /^H1候选：(.+)$/);
  const metaDescription = extractLineField(rb, /^Meta Description候选：(.+)$/);
  const kwLine = extractLineField(rb, /^SEO候选词（不代表实际搜索量）：(.+)$/);
  const kws = parseKeywordsList(kwLine);

  const qaMatches = [...rb.matchAll(/AEO Q\d+：([^\n]+)\nA\d+：([^\n]+)/g)];
  const faqs = qaMatches.map((m, i) => {
    const q = m[1].trim();
    const a = m[2].trim();
    resourceQuestions.push({
      id: `${entityId}-q${i + 1}`,
      entityId,
      domain: 'resource',
      question: q,
      answer: a,
      canonicalUrl: `/resources/#${entityId}`,
    });
    return { q, a };
  });

  for (const kw of kws) {
    resourceKeywords.push({
      keyword: kw,
      intent: 'free_resource',
      canonicalUrl: `/resources/#${entityId}`,
      entityIds: [entityId],
      searchVolume: null,
    });
  }

  resources.push({
    code,
    entityId,
    name,
    provider,
    category,
    platform,
    officialUrl,
    verifyState,
    freeType,
    answerFirst,
    limits,
    seoTitle,
    h1,
    metaDescription,
    keywords: kws,
    faqs,
    sourceId: 'src-free-resources-v1',
    sourceDate: '2026-12-09',
  });
}

// =====================================================================
// 5. 解析 40 份 AI 短剧与 AI 漫剧工具 + 20 条专题问答
// =====================================================================
const sdTxt = readTxt('通用AI短剧与AI漫剧制作大全');
const sdBlocks = sdTxt.content.split(/(?=^SD-\d{3}｜)/m).filter((b) => /^SD-\d{3}｜/.test(b));
if (sdBlocks.length !== 40) {
  throw new Error(`Expected 40 short drama tools, got ${sdBlocks.length}`);
}

const shortDramaTools = [];
const sdToolQuestions = [];
const sdKeywords = [];

// 跨库实体对齐表（严格禁止错误合并即梦与Seedance、Flow与Veo、剪映与CapCut）
const CANONICAL_AI_BY_NAME = new Map(aiTools.map((t) => [t.name.toLowerCase(), t.entityId]));
const DEDUP_ALIAS_MAP = {
  'ChatGPT': 'ai-chatgpt',
  'Claude': 'ai-claude',
  'Gemini': 'ai-gemini',
  'DeepSeek': 'ai-deepseek',
  'Kimi': 'ai-kimi',
  '豆包': 'ai-doubao',
  'Midjourney': 'ai-midjourney',
  'ChatGPT Image': 'ai-chatgpt-image',
  'Adobe Firefly': 'ai-adobe-firefly',
  'Canva': 'ai-canva',
  'FLUX': 'ai-flux',
  '可灵AI': 'ai-keling',
  'Runway': 'ai-runway',
  'ElevenLabs': 'ai-elevenlabs',
  'Suno': 'ai-suno',
  'Udio': 'ai-udio',
  'Audacity': 'audacity',
};

for (const sb of sdBlocks) {
  const hm = sb.split('\n')[0].match(/^(SD-\d{3})｜(.+)$/);
  const code = hm[1].trim();
  const name = hm[2].trim();
  const rawId = extractLineField(sb, /^实体ID：([^\n（(]+)/);
  const catLine = extractLineField(sb, /^分类：(.+)$/);
  const [roleCat, productType] = catLine.split('；产品类型：').map((s) => (s || '').trim());
  const officialUrl = extractLineField(sb, /^官方或候选入口：(.+)$/);
  const status = extractLineField(sb, /^资料状态：(.+)$/);
  const coreFocus = extractLineField(sb, /^核心定位：(.+)$/);
  const seoTitle = extractLineField(sb, /^SEO Title候选：(.+)$/);
  const h1 = extractLineField(sb, /^H1候选：(.+)$/);
  const metaDescription = extractLineField(sb, /^Meta Description候选：(.+)$/);
  const kwLine = extractLineField(sb, /^关键词候选（12组）：(.+)$/);
  const kws = parseKeywordsList(kwLine);
  const testTask = extractLineField(sb, /^原创教程与测试任务：(.+)$/);
  const limits = extractLineField(sb, /^使用条件与限制：(.+)$/);

  const canonicalEntityId = DEDUP_ALIAS_MAP[name] || CANONICAL_AI_BY_NAME.get(name.toLowerCase()) || rawId;
  const reusedPrimary = Boolean(DEDUP_ALIAS_MAP[name] || CANONICAL_AI_BY_NAME.get(name.toLowerCase()));

  const qaMatches = [...sb.matchAll(/AEO Q\d+：([^\n]+)\nA\d+：([^\n]+)/g)];
  const faqs = qaMatches.map((m, i) => {
    const q = m[1].trim();
    const a = m[2].trim();
    sdToolQuestions.push({
      id: `${rawId}-q${i + 1}`,
      entityId: canonicalEntityId,
      domain: 'short_drama_tool',
      question: q,
      answer: a,
      canonicalUrl: `/ai/short-drama/#${rawId}`,
    });
    return { q, a };
  });

  for (const kw of kws) {
    sdKeywords.push({
      keyword: kw,
      intent: 'short_drama',
      canonicalUrl: `/ai/short-drama/#${rawId}`,
      entityIds: [canonicalEntityId],
      searchVolume: null,
    });
  }

  shortDramaTools.push({
    code,
    shortDramaId: rawId,
    canonicalEntityId,
    reusedPrimary,
    name,
    shortDramaRole: roleCat,
    productType: productType || '',
    officialUrl,
    status,
    coreFocus,
    seoTitle,
    h1,
    metaDescription,
    testTask,
    limits,
    keywords: kws,
    faqs,
    sourceId: 'src-short-drama-v1',
    sourceDate: '2026-12-11',
  });
}

// 提取 20 条专题级 AEO 问答
const sec15Start = sdTxt.content.indexOf('15｜专题级AEO问答');
const sec16Start = sdTxt.content.indexOf('16｜网站实施');
const sec15Text = sec15Start !== -1 && sec16Start !== -1 ? sdTxt.content.slice(sec15Start, sec16Start) : '';
const sdTopicQuestions = [...sec15Text.matchAll(/^Q\d+\s+([^\n]+?)\s*A：([^\n]+)/gm)].map((m, i) => ({
  id: `sd-topic-q${i + 1}`,
  entityId: 'short-drama-topic',
  domain: 'short_drama_topic',
  question: m[1].trim(),
  answer: m[2].trim(),
  canonicalUrl: '/ai/short-drama/',
}));

// 九步制作工作流（依据第05节与V34.0第22.2节）
const shortDramaWorkflows = [
  { step: 1, id: 'story', name: '故事策划', tools: ['ChatGPT', 'Claude', 'Gemini', 'DeepSeek', 'Kimi', '豆包'], input: '题材定位、目标集数、人物设定', output: '分集大纲与冲突结构', review: '人工审查故事逻辑与原创版权边界' },
  { step: 2, id: 'script', name: '剧本编写', tools: ['Claude', 'ChatGPT', 'DeepSeek'], input: '分集大纲与对白风格', output: '分场剧本、台词与旁白', review: '核对人物动机与单集时长节奏' },
  { step: 3, id: 'character', name: '角色资产与定妆', tools: ['Midjourney', 'ChatGPT Image', 'FLUX', 'ComfyUI'], input: '人物外貌描述与服装规范', output: '三视图定妆照与固定风格参考', review: '检查五官服装一致性与肖像合规性' },
  { step: 4, id: 'storyboard', name: '分镜图像', tools: ['Midjourney', 'Adobe Firefly', 'Canva', 'FLUX'], input: '剧本分场与景别要求', output: '关键帧分镜序列图', review: '核对构图连贯性与文字/手部畸变' },
  { step: 5, id: 'video', name: '视频生成', tools: ['可灵AI', 'Seedance', 'Vidu', '海螺AI', 'Runway', 'Google Flow'], input: '分镜参考图与运动提示词', output: '分镜视频片段（I2V/T2V/参考生视频）', review: '记录返工次数、剔除穿帮片段' },
  { step: 6, id: 'audio', name: '配音与音乐', tools: ['ElevenLabs', 'MiniMax Audio', 'Suno', 'Udio', 'Adobe Podcast'], input: '台词表与情绪标签', output: '角色配音音轨与背景音乐', review: '核对声音授权与BGM商用许可' },
  { step: 7, id: 'edit', name: '剪辑与画质交付', tools: ['剪映', 'CapCut', 'DaVinci Resolve', 'Adobe Premiere', 'Whisper', 'Topaz Video'], input: '筛选后的视频、音频与字幕文件', output: '成片成集与多平台分辨率版本', review: '校验音画同步、错别字与分辨率' },
  { step: 8, id: 'rights', name: '权利审核与合规发行', tools: [], input: '全部素材授权与平台规则', output: 'AI内容标识声明与发行档案', review: '核验小说/剧本/音乐/字体/肖像商用权' },
  { step: 9, id: 'retrospective', name: '数据复盘', tools: [], input: '真实生成时长、返工率、费用明细', output: '成本与生产效率复盘记录', review: '区分实测记录与估算模型，不虚构收益' },
];

// =====================================================================
// 6. 导入全部 24 张实测与解锁图（16 manifest + 3 补充实测 + 5 光速云解锁测速图）
// =====================================================================
const manifest = JSON.parse(fs.readFileSync(path.join(speedtestDir, 'speedtest-manifest.json'), 'utf8'));
const evidenceImages = [];

async function registerEvidenceImage({
  id,
  srcPath,
  originalName,
  slugFile,
  brandId,
  brandName,
  testedAt,
  protocolDisplayed,
  toolFamily,
  batchType,
  dateConfidence,
  reviewStatus,
  caption,
  alt,
  limitations,
  notes,
}) {
  const ext = path.extname(originalName).toLowerCase();
  const rawDest = path.join(rawEvidenceDir, `${slugFile}${ext}`);
  const webpDest = path.join(webpEvidenceDir, `${slugFile}.webp`);

  fs.copyFileSync(srcPath, rawDest);
  const sha256 = sha256File(srcPath);
  const meta = await sharp(srcPath).metadata();
  await sharp(srcPath).webp({ quality: 84, effort: 4 }).toFile(webpDest);
  const webpMeta = await sharp(webpDest).metadata();

  evidenceImages.push({
    id,
    brandId,
    brandName,
    originalFilename: originalName,
    rawUrl: `/evidence/raw/${slugFile}${ext}`,
    webpUrl: `/evidence/webp/${slugFile}.webp`,
    width: meta.width,
    height: meta.height,
    webpBytes: fs.statSync(webpDest).size,
    rawBytes: fs.statSync(rawDest).size,
    sha256,
    testedAt,
    testedDate: testedAt ? testedAt.slice(0, 10) : '2026-08-11',
    protocolDisplayed,
    toolFamily,
    batchType,
    dataStatus: 'measured',
    dataStatusLabel: '实测截图证据',
    dateConfidence,
    reviewStatus,
    reviewStatusLabel: reviewStatus === 'review-required' ? '待发布前复核' : '原始实测留档',
    caption,
    alt,
    limitations,
    notes: notes || null,
  });
}

// 6.1 16 张清单 PNG
for (const asset of manifest.assets) {
  const brandName = asset.brand;
  const brandId = BRAND_SLUG_FROM_MAP[brandName] || brandName.toLowerCase();
  const srcPath = path.join(speedtestDir, asset.file);
  if (!fs.existsSync(srcPath)) throw new Error(`Missing manifest image: ${asset.file}`);
  const slugFile = `${brandId}-2026-08-11`;
  const timeStr = asset.testedAt.replace('T', ' ').replace('+08:00', ' CST');
  await registerEvidenceImage({
    id: `ev-${brandId}-20260811`,
    srcPath,
    originalName: asset.file,
    slugFile,
    brandId,
    brandName,
    testedAt: asset.testedAt,
    protocolDisplayed: asset.protocolDisplayed,
    toolFamily: asset.toolFamily,
    batchType: 'speedtest-2026-08-11-manifest',
    dateConfidence: asset.dateConfidence,
    reviewStatus: 'review-required',
    caption: `测试时间：${timeStr}。本图记录当次测试环境下的节点延迟与吞吐结果（工具：${asset.toolFamily}，图中协议：${asset.protocolDisplayed}），仅代表该时间点和测试线路，不代表长期表现或所有用户体验。`,
    alt: `${brandName} 2026-08-11 节点测速截图，包含节点地区、协议、延迟和速度结果。`,
    limitations: [
      '单日单次快照测试',
      '不同品牌测试时间不同，不构成受控横向速度排名',
      '本批测速图不包含 AI 与流媒体解锁验证',
      ...(asset.reviewNote ? ['该图片底部完整日期需在正式发布前对照原始记录复核'] : []),
    ],
  });
}

// 6.2 3 张目录补充实测图
const extraPackageImages = [
  {
    id: 'ev-breezenet-20260719',
    file: '微风-节点测速实测.png',
    slugFile: 'breezenet-2026-07-19',
    brandId: 'breezenet',
    brandName: '微风网络',
    testedAt: '2026-07-19T18:38:20+08:00',
    protocolDisplayed: 'Vless',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)',
    caption: '测试时间：2026-07-19 18:38:20 CST。记录微风网络 50 个 Vless 节点速度表现（同时保留台湾 02 0.00B、日本 05 8.00KB 等异常结果），仅代表当次试验环境结果。',
    alt: '微风网络 2026-07-19 50节点 Vless 测速截图，展示 TLS RTT、HTTPS 延迟与平均速度。',
    limitations: ['资料包补充文件（非 2026-08-11 清单 16 图批次）', '含 0.00B 与 KB 级异常节点结果', '不测试 AI 与流媒体解锁'],
  },
  {
    id: 'ev-worryfree-20260718-speed',
    file: '无忧链接.jpg',
    slugFile: 'worryfree-2026-07-18-speed',
    brandId: 'worryfree',
    brandName: '无忧链接',
    testedAt: '2026-07-18T21:40:48+08:00',
    protocolDisplayed: 'Vless',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)',
    caption: '测试时间：2026-07-18 21:40:48 CST。记录无忧链接 50 个 Vless 节点晚间试验性测速结果（含新加坡 SIN-02 17.59KB 等异常波动），仅供参考。',
    alt: '无忧链接 2026-07-18 50节点 Vless 订阅速度截图，含延迟与平均/最高速度。',
    limitations: ['资料包补充文件（非 2026-08-11 清单 16 图批次）', '单次晚间试验结果，不证明长期稳定性'],
  },
  {
    id: 'ev-worryfree-20260718-unlock',
    file: '无忧链接2.jpg',
    slugFile: 'worryfree-2026-07-18-unlock',
    brandId: 'worryfree',
    brandName: '无忧链接',
    testedAt: '2026-07-18T21:47:23+08:00',
    protocolDisplayed: 'Vless',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 ([A11-32] 珠海联通 9Gbps 32线程)',
    caption: '测试时间：2026-07-18 21:47:23 CST。记录无忧链接 50 个 Vless 节点 YouTube / Netflix / Disney+ 流媒体解锁试验结果（含香港 HKG-01 YouTube 送中情况）。',
    alt: '无忧链接 2026-07-18 御三家流媒体解锁测试截图，展示 50 个 Vless 节点解锁状态。',
    limitations: ['资料包补充文件（非 2026-08-11 清单 16 图批次）', '仅反映当次御三家流媒体检测状态，随时可能随平台策略变化'],
  },
];

for (const item of extraPackageImages) {
  await registerEvidenceImage({
    ...item,
    srcPath: path.join(speedtestDir, item.file),
    originalName: item.file,
    batchType: 'speedtest-package-supplement',
    dateConfidence: 'visible-in-image',
    reviewStatus: 'review-required',
  });
}

// 6.3 5 张光速云 MiaoKo 实测/解锁图
const gsyPhotos = [
  {
    id: 'ev-guangsuyun-20260819-dx',
    file: 'photo_2026-08-19_12-13-01.jpg',
    slugFile: 'guangsuyun-2026-08-19-dx-unlock',
    testedAt: '2026-08-19T12:13:01+08:00',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: '主端 4.3.3 (697) / 喵速 SC-2.3.1 (A·长沙电信@2Gbps, 6线程)',
    caption: '采集时间标注：2026-08-19。光速云 62 节点 Shadowsocks 普通测速与 Disney+ / Netflix / YouTube / OpenAI / Gemini 解锁记录（长沙电信 2Gbps 环境，香港专线 OpenAI 显示仅 APP(HK)，Gemini 仅新加坡/土耳其节点解锁）。',
    alt: '光速云 2026-08-19 长沙电信 Shadowsocks 62节点测速与流媒体及AI解锁截图。',
  },
  {
    id: 'ev-guangsuyun-20260819-yd',
    file: 'photo_2026-08-19_12-13-50.jpg',
    slugFile: 'guangsuyun-2026-08-19-yd-unlock',
    testedAt: '2026-08-19T12:13:50+08:00',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: '主端 4.3.3 (697) / 喵速 SC-2.3.1 (A·广西移动@2Gbps, 6线程)',
    caption: '采集时间标注：2026-08-19。光速云 62 节点 Shadowsocks 普通测速与流媒体/AI 解锁记录（广西移动 2Gbps 环境，保留德国 01 43.08KB/s 低速与日本/美国 Gemini 失败样本）。',
    alt: '光速云 2026-08-19 广西移动 Shadowsocks 62节点测速与流媒体及AI解锁截图。',
  },
  {
    id: 'ev-guangsuyun-20260819-lt',
    file: 'photo_2026-08-19_12-13-58.jpg',
    slugFile: 'guangsuyun-2026-08-19-lt-unlock',
    testedAt: '2026-08-19T12:13:58+08:00',
    protocolDisplayed: 'Shadowsocks',
    toolFamily: '主端 4.3.3 (697) / 喵速 SC-2.3.1 (河北联通@2Gbps, 6线程)',
    caption: '采集时间标注：2026-08-19。光速云 62 节点 Shadowsocks 普通测速与流媒体/AI 解锁记录（河北联通 2Gbps 环境，展示跨运营商延迟差异与节点解锁一致性）。',
    alt: '光速云 2026-08-19 河北联通 Shadowsocks 62节点测速与流媒体及AI解锁截图。',
  },
  {
    id: 'ev-guangsuyun-20260819-vless-unlock',
    file: 'photo_2026-08-19_12-18-40.jpg',
    slugFile: 'guangsuyun-2026-08-19-vless-unlock',
    testedAt: '2026-08-19T12:18:40+08:00',
    protocolDisplayed: 'Vless / AnyTLS',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps单线程)',
    caption: '采集时间标注：2026-08-19。光速云 70 节点 Vless 与电信 AnyTLS 基础流媒体及 OpenAI 解锁测试（含新加坡 YouTube 送中、部分节点 TikTok/Abema 失败及 Steam 货币区域显示）。',
    alt: '光速云 2026-08-19 70节点 Vless 与 AnyTLS 流媒体及 OpenAI 解锁测试截图。',
  },
  {
    id: 'ev-guangsuyun-20260819-vless-speed',
    file: 'photo_2026-08-19_12-20-10.jpg',
    slugFile: 'guangsuyun-2026-08-19-vless-speed',
    testedAt: '2026-08-19T12:20:10+08:00',
    protocolDisplayed: 'Vless',
    toolFamily: '主端 4.3.3 (696) / 喵速 4.7.0 ([A14-1] 珠海联通 9Gbps单线程)',
    caption: '采集时间标注：2026-08-19。光速云 70 节点 Vless 单线程订阅速度测试记录（如实保留美国 02 1.60KB 异常样本及各区域平均/最高速度表现）。',
    alt: '光速云 2026-08-19 70节点 Vless 订阅速度测试截图。',
  },
];

for (const gp of gsyPhotos) {
  await registerEvidenceImage({
    ...gp,
    srcPath: path.join(gsyDir, gp.file),
    originalName: gp.file,
    brandId: 'guangsuyun',
    brandName: '光速云',
    batchType: 'guangsuyun-miaoko-2026-08-19',
    dateConfidence: 'from-telegram-export-filename',
    reviewStatus: 'review-required',
    limitations: ['图片底部未打印完整年月日，日期源自原图导出文件名 2026-08-19', '解锁与速度随节点及平台风控策略动态变化，不构成永久保障'],
  });
}

// =====================================================================
// 7. 汇总去重实体、来源台账、问答与关键词、统计写入 JSON
// =====================================================================
const allQuestions = [
  ...brandQuestions,
  ...clientQuestions,
  ...aiQuestions,
  ...resourceQuestions,
  ...sdToolQuestions,
  ...sdTopicQuestions,
];

const allKeywords = [
  ...brandKeywords,
  ...clientKeywords,
  ...aiKeywords,
  ...resourceKeywords,
  ...sdKeywords,
];

// 计算去重跨库实体总数：34 品牌 + 28 客户端 + 45 AI + (48 免费资源去重 4 个与AI重叠: ChatGPT Free/Claude Free/Gemini/Perplexity/Ollama/LM Studio 按实体ID对齐) + (40 短剧去重)
const uniqueEntitySet = new Set();
brands.forEach((b) => uniqueEntitySet.add(`brand:${b.brandId}`));
clients.forEach((c) => uniqueEntitySet.add(`client:${c.clientId}`));
aiTools.forEach((a) => uniqueEntitySet.add(`tool:${a.entityId}`));
resources.forEach((r) => uniqueEntitySet.add(`resource:${r.entityId}`));
shortDramaTools.forEach((s) => {
  if (!s.reusedPrimary) uniqueEntitySet.add(`tool:${s.canonicalEntityId}`);
});

const sourcesRegistry = [
  { sourceId: 'src-brand-list-v2-2', title: '推广机场品牌清单 SEO_GEO_AEO 全品牌增强版 V2.2', type: 'vendor_and_user_archive', sourceDate: '2026-12-09', records: '34 品牌 / 231 原始价格行 / 816 候选词 / 204 问答' },
  { sourceId: 'src-gsy-special', title: '主推光速云品牌信息', type: 'vendor_reported', sourceDate: '2026-12-09', records: '光速云核心定位、套餐与优惠资料' },
  { sourceId: 'src-clients-v2', title: '通用机场代理客户端大全与 SEO_GEO_AEO 知识库 V2.0', type: 'official_and_editorial', sourceDate: '2026-12-09', records: '28 客户端 / 336 候选词 / 84 问答' },
  { sourceId: 'src-ai-tools-v1', title: '通用 AI 工具大全与 SEO_GEO_AEO 知识库 V1.0', type: 'official_and_editorial', sourceDate: '2026-12-09', records: '45 AI 工具 / 540 候选词 / 135 问答' },
  { sourceId: 'src-free-resources-v1', title: '通用免费资源分享大全与 SEO_GEO_AEO 知识库 V1.0', type: 'official_and_editorial', sourceDate: '2026-12-09', records: '48 免费资源 / 576 候选词 / 144 问答' },
  { sourceId: 'src-short-drama-v1', title: '通用 AI 短剧与 AI 漫剧制作大全及 SEO_GEO_AEO 知识库 V1.0', type: 'official_and_editorial', sourceDate: '2026-12-11', records: '40 短剧工具 / 480 候选词 / 120 工具问答 / 20 专题问答' },
  { sourceId: 'src-content-matrix-v3', title: '通用全站内容矩阵生产系统 V3.0', type: 'architecture_spec', sourceDate: '2026-12-11', records: '12 大内容矩阵生产规范' },
  { sourceId: 'src-chart-style-v2', title: '机场品牌图表样式 V2.0', type: 'visual_spec', sourceDate: '2026-12-09', records: '12 类专业网络观测图表规范' },
  { sourceId: 'src-fusion-v2', title: '八份知识资料融合补充指令 V2.0', type: 'governance_spec', sourceDate: '2026-12-11', records: '跨库去重与资料融合规则' },
  { sourceId: 'src-speedtest-20260811', title: '机场测速实测资料包 V2（16张清单图 + 3张目录补充图）', type: 'measured_screenshot', sourceDate: '2026-08-11', records: '19 张测速/解锁截图' },
  { sourceId: 'src-gsy-miaoko-20260819', title: '光速云 MiaoKo 实测与解锁图集', type: 'measured_screenshot', sourceDate: '2026-08-19', records: '5 张三网 SS 与 Vless/AnyTLS 截图' },
];

const stats = {
  generatedAt: '2026-12-14',
  rawArchiveCounts: {
    brands: brands.length,
    commercialBrands: brands.filter((b) => b.isCommercial).length,
    listedBrands: brands.filter((b) => !b.isCommercial).length,
    rawPriceRows: rawPriceRecords.length,
    dedupPlans: dedupPlans.length,
    clients: clients.length,
    aiTools: aiTools.length,
    resources: resources.length,
    shortDramaTools: shortDramaTools.length,
    totalRawEntities: brands.length + clients.length + aiTools.length + resources.length + shortDramaTools.length,
    deduplicatedEntities: uniqueEntitySet.size,
    rawKeywords: allKeywords.length,
    rawQuestions: allQuestions.length,
    evidenceImages: evidenceImages.length,
    dataConflicts: dataConflicts.length,
  },
  countsByBreakdown: {
    brandKeywords: brandKeywords.length,
    clientKeywords: clientKeywords.length,
    aiKeywords: aiKeywords.length,
    resourceKeywords: resourceKeywords.length,
    shortDramaKeywords: sdKeywords.length,
    brandQuestions: brandQuestions.length,
    clientQuestions: clientQuestions.length,
    aiQuestions: aiQuestions.length,
    resourceQuestions: resourceQuestions.length,
    sdToolQuestions: sdToolQuestions.length,
    sdTopicQuestions: sdTopicQuestions.length,
  },
};

writeJson('brands.json', brands);
writeJson('plans.json', { rawRecordCount: rawPriceRecords.length, dedupCount: dedupPlans.length, rawRecords: rawPriceRecords, plans: dedupPlans });
writeJson('affiliate-links.json', affiliateLinks);
writeJson('price-history.json', {
  note: '当前仓库仅含 2026-12-09 单一时间点基线报价档案，缺少两个以上可比历史时间点，故不生成假价格变化曲线。',
  baselineDate: '2026-12-09',
  snapshots: dedupPlans.slice(0, 30).map((p) => ({
    planId: p.planId,
    brandId: p.brandId,
    name: p.name,
    price: p.price,
    currency: p.currency,
    billingCycle: p.billingCycle,
    observedDate: p.sourceDate,
    verificationStatus: p.verificationStatus,
  })),
});
writeJson('data-conflicts.json', dataConflicts);
writeJson('clients.json', clients);
writeJson('ai-tools.json', aiTools);
writeJson('resources.json', resources);
writeJson('short-drama-tools.json', shortDramaTools);
writeJson('short-drama-workflows.json', shortDramaWorkflows);
writeJson('entity-deduplication.json', {
  reusedInShortDrama: shortDramaTools.filter((s) => s.reusedPrimary).map((s) => ({
    shortDramaCode: s.code,
    shortDramaId: s.shortDramaId,
    canonicalEntityId: s.canonicalEntityId,
    name: s.name,
  })),
  strictlySeparatedPairs: [
    { a: '即梦AI (ai-jimeng)', b: 'Seedance (sd-seedance)', reason: '创作平台产品与视频生成模型属于不同实体层级' },
    { a: 'Google Flow (ai-google-flow)', b: 'Veo (sd-google-flow / veo-model)', reason: '编排工作台入口与底层生成模型不得混同' },
    { a: '剪映 (sd-jianying)', b: 'CapCut (sd-capcut)', reason: '中文国内版与国际版权益、计费及登录体系独立' },
  ],
});
writeJson('facts.json', brandFacts);
writeJson('questions.json', allQuestions);
writeJson('keywords.json', allKeywords);
writeJson('sources.json', sourcesRegistry);
writeJson('evidence-images.json', evidenceImages);
writeJson('stats.json', stats);

console.log('Ingest complete:', JSON.stringify(stats.rawArchiveCounts, null, 2));
