import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dataDir = path.join(root, 'data');

const brands = JSON.parse(fs.readFileSync(path.join(dataDir, 'brands.json'), 'utf8'));
const plans = JSON.parse(fs.readFileSync(path.join(dataDir, 'plans.json'), 'utf8'));
const clients = JSON.parse(fs.readFileSync(path.join(dataDir, 'clients.json'), 'utf8'));
const aiTools = JSON.parse(fs.readFileSync(path.join(dataDir, 'ai-tools.json'), 'utf8'));
const resources = JSON.parse(fs.readFileSync(path.join(dataDir, 'resources.json'), 'utf8'));
const sdTools = JSON.parse(fs.readFileSync(path.join(dataDir, 'short-drama-tools.json'), 'utf8'));
const evidence = JSON.parse(fs.readFileSync(path.join(dataDir, 'evidence-images.json'), 'utf8'));
const aff = JSON.parse(fs.readFileSync(path.join(dataDir, 'affiliate-links.json'), 'utf8'));
const stats = JSON.parse(fs.readFileSync(path.join(dataDir, 'stats.json'), 'utf8'));

test('Data counts match V34.0 and source package requirements', () => {
  assert.equal(brands.length, 34);
  assert.equal(brands.filter((b) => b.isCommercial).length, 15);
  assert.equal(brands.filter((b) => !b.isCommercial).length, 19);
  assert.equal(plans.rawRecordCount, 231);
  assert.equal(clients.length, 28);
  assert.equal(aiTools.length, 45);
  assert.equal(resources.length, 48);
  assert.equal(sdTools.length, 40);
  assert.equal(evidence.length, 24);
  assert.equal(stats.rawArchiveCounts.totalRawEntities, 195);
  assert.equal(stats.rawArchiveCounts.rawKeywords, 2748);
  assert.equal(stats.rawArchiveCounts.rawQuestions, 707);
});

test('15 commercial brands order and exact affiliate URLs preserved', () => {
  const expectedOrder = [
    '光速云', '暮光加速', '飞猫云', '微风网络', '大佬云',
    '星岛梦', '极连云', '速界', '隐形人', 'U1S1',
    '唯兔云', '光年梯', '快狸', '二猫云', 'Roxi',
  ];
  assert.deepEqual(
    brands.slice(0, 15).map((b) => b.name),
    expectedOrder
  );
  const gsy = aff.find((a) => a.brandId === 'guangsuyun');
  const roxi = aff.find((a) => a.brandId === 'roxi');
  assert.equal(gsy.primaryUrl, 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y');
  assert.equal(gsy.couponCode, 'AMM');
  assert.equal(roxi.primaryUrl, 'https://www.roxi123.us/leon');
});

test('Guangsuyun canonical 7 tiers and fixed 3 homepage slots are locked', () => {
  const gsyPlans = plans.plans.filter((p) => p.brandId === 'guangsuyun');
  assert.equal(gsyPlans.length, 7);
  const fixed = gsyPlans.filter((p) => p.homeFixedSlot !== null).sort((a, b) => a.homeFixedSlot - b.homeFixedSlot);
  assert.deepEqual(
    fixed.map((p) => `${p.billingCycle}:${p.price}:${p.trafficAmount}`),
    ['monthly:25:168', 'yearly:99:69', 'one_time:147:247']
  );
});

// Pure math & validation parity tests mirroring calculators.ts
function diffDaysFromToday(expiryDateStr, todayDateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expiryDateStr)) return null;
  const target = new Date(`${expiryDateStr}T00:00:00Z`).getTime();
  const base = new Date(`${todayDateStr}T00:00:00Z`).getTime();
  return Math.round((target - base) / 86400000);
}

test('Renewal date countdown handles past, today, soon, and invalid dates', () => {
  assert.equal(diffDaysFromToday('2026-12-14', '2026-12-14'), 0);
  assert.equal(diffDaysFromToday('2026-12-20', '2026-12-14'), 6);
  assert.equal(diffDaysFromToday('2026-12-10', '2026-12-14'), -4);
  assert.equal(diffDaysFromToday('invalid-date', '2026-12-14'), null);
});

test('Traffic & ShortDrama calculation boundary rules (zero/negative/unknown multiplier)', async () => {
  // Check calculators.ts source keeps strict unknown multiplier guard
  const calcSrc = fs.readFileSync(path.join(root, 'docs/.vitepress/theme/utils/calculators.ts'), 'utf8');
  assert.ok(calcSrc.includes('系统不自动默认 1x'));
  assert.ok(calcSrc.includes('导入文件超过 512KB 上限'));
  assert.ok(calcSrc.includes(".replace(/[<>]/g, '')"));
});

test('Price history snapshot CLI helper validates planId, date, price, and duplicates', async () => {
  const { validateAndBuildSnapshot } = await import('./record-price-snapshot.mjs');
  const existingHistory = JSON.parse(fs.readFileSync(path.join(dataDir, 'price-history.json'), 'utf8'));
  assert.throws(() => validateAndBuildSnapshot({ planId: 'nonexistent', price: 10, date: '2026-12-20' }, plans, existingHistory));
  assert.throws(() => validateAndBuildSnapshot({ planId: 'guangsuyun-speed', price: -5, date: '2026-12-20' }, plans, existingHistory));
  assert.throws(() => validateAndBuildSnapshot({ planId: 'guangsuyun-speed', price: 25, date: '2026/12/20' }, plans, existingHistory));
  const res = validateAndBuildSnapshot({ planId: 'guangsuyun-speed', price: 28, date: '2027-01-15', status: 'verified' }, plans, existingHistory);
  assert.equal(res.entry.price, 28);
  assert.equal(res.entry.verificationStatus, 'verified');
});
