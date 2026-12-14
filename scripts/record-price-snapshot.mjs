#!/usr/bin/env node
/**
 * 真实价格历史快照录入辅助脚本（默认 --dry-run，加 --write 才会写入 data/price-history.json）
 * 用法示例：
 *   node scripts/record-price-snapshot.mjs --plan-id guangsuyun-speed --price 25 --date 2027-01-15 --status verified --write
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ALLOWED_STATUS = new Set(['verified', 'user_supplied', 'pending', 'conflict', 'historical']);

export function validateAndBuildSnapshot(opts, plansJson, existingHistory) {
  const planId = String(opts.planId || '').trim();
  const observedDate = String(opts.date || '').trim();
  const price = Number(opts.price);
  const status = String(opts.status || 'verified').trim();

  if (!planId) throw new Error('Missing --plan-id');
  const plan = (plansJson.plans || []).find((p) => p.planId === planId);
  if (!plan) throw new Error(`Unknown planId: ${planId}`);
  if (!Number.isFinite(price) || price < 0) throw new Error(`Invalid non-negative price: ${opts.price}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(observedDate)) throw new Error(`Invalid YYYY-MM-DD date: ${observedDate}`);
  if (!ALLOWED_STATUS.has(status)) throw new Error(`Invalid status "${status}". Allowed: ${[...ALLOWED_STATUS].join(', ')}`);

  const snapshots = [...(existingHistory.snapshots || [])];
  const dupIdx = snapshots.findIndex((s) => s.planId === planId && s.observedDate === observedDate);
  const nextEntry = {
    planId: plan.planId,
    brandId: plan.brandId,
    name: plan.name,
    price,
    currency: opts.currency || plan.currency || 'CNY',
    billingCycle: plan.billingCycle,
    observedDate,
    verificationStatus: status,
  };

  if (dupIdx !== -1) {
    if (!opts.overwrite) {
      throw new Error(`Snapshot already exists for (${planId}, ${observedDate}); pass --overwrite to replace`);
    }
    snapshots[dupIdx] = nextEntry;
  } else {
    snapshots.push(nextEntry);
  }

  return {
    entry: nextEntry,
    nextHistory: {
      note: '按真实独立人工采样时间点追加记录；含两个以上可比采样日期后前端 PriceHistoryChart 自动绘制趋势曲线。',
      baselineDate: existingHistory.baselineDate || observedDate,
      snapshots,
    },
  };
}

function parseCliArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--write') out.write = true;
    else if (k === '--overwrite') out.overwrite = true;
    else if (k.startsWith('--') && i + 1 < argv.length) {
      const name = k.slice(2).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
      out[name] = argv[++i];
    }
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = process.cwd();
  const plansJson = JSON.parse(fs.readFileSync(path.join(root, 'data/plans.json'), 'utf8'));
  const historyPath = path.join(root, 'data/price-history.json');
  const existingHistory = JSON.parse(fs.readFileSync(historyPath, 'utf8'));
  const opts = parseCliArgs(process.argv.slice(2));
  const { entry, nextHistory } = validateAndBuildSnapshot(opts, plansJson, existingHistory);

  if (opts.write) {
    fs.writeFileSync(historyPath, `${JSON.stringify(nextHistory, null, 2)}\n`, 'utf8');
    console.log('[record-price-snapshot] Wrote snapshot:', entry);
  } else {
    console.log('[record-price-snapshot DRY-RUN] Pass --write to save:', entry);
  }
}
