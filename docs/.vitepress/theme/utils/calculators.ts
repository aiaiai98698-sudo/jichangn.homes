export interface SubscriptionRecord {
  id: string;
  brandName: string;
  planName: string;
  amount: number;
  currency: 'CNY' | 'USD' | 'HKD' | 'EUR';
  billingCycle: 'monthly' | 'quarterly' | 'half_yearly' | 'yearly' | 'one_time';
  purchaseDate: string;
  expiryDate: string;
  trafficCycle: 'monthly_reset' | 'yearly' | 'one_time_total';
  trafficQuotaGb: number;
  trafficUsedGb: number;
  devices: string;
  clientName: string;
  notes: string;
  favorite: boolean;
  updatedAt: string;
}

export function diffDaysFromToday(expiryDateStr: string, todayDateStr?: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expiryDateStr)) return null;
  const target = new Date(`${expiryDateStr}T00:00:00Z`).getTime();
  const baseStr = todayDateStr || new Date().toISOString().slice(0, 10);
  const base = new Date(`${baseStr}T00:00:00Z`).getTime();
  if (Number.isNaN(target) || Number.isNaN(base)) return null;
  return Math.round((target - base) / 86400000);
}

export function getExpiryStatus(daysLeft: number | null): { code: string; label: string } {
  if (daysLeft === null) return { code: 'unknown', label: '未设置到期日' };
  if (daysLeft < 0) return { code: 'expired', label: `已过期 ${Math.abs(daysLeft)} 天` };
  if (daysLeft === 0) return { code: 'due_today', label: '今日到期' };
  if (daysLeft <= 7) return { code: 'soon', label: `即将到期（剩 ${daysLeft} 天）` };
  return { code: 'active', label: `正常（剩 ${daysLeft} 天）` };
}

export function calculateTrafficBudget(input: {
  totalQuotaGb: number | null;
  usedGb: number | null;
  remainingDays: number | null;
  dailyExpectedGb: number | null;
  multiplier: number | null;
}) {
  const errors: string[] = [];
  const warnings: string[] = [];

  const total = input.totalQuotaGb;
  const used = input.usedGb ?? 0;
  const days = input.remainingDays;
  const dailyRaw = input.dailyExpectedGb;
  const mult = input.multiplier;

  if (total === null || Number.isNaN(total) || total < 0) {
    errors.push('套餐总额度必须为非负数值。');
  }
  if (used < 0 || Number.isNaN(used)) {
    errors.push('已使用流量不能为负数。');
  }
  if (days !== null && (days <= 0 || Number.isNaN(days))) {
    errors.push('剩余天数必须大于 0（若为 0 天表示当前周期已结束）。');
  }
  if (dailyRaw !== null && (dailyRaw < 0 || Number.isNaN(dailyRaw))) {
    errors.push('预计每日实际传输流量不能为负数。');
  }
  if (mult !== null && (mult <= 0 || Number.isNaN(mult))) {
    errors.push('流量倍率必须大于 0；若不清楚倍率请留空（未知）。');
  }

  if (errors.length > 0 || total === null) {
    return { valid: false, errors, warnings, remainingGb: null, dailyBudgetGb: null, dailyDeductedGb: null, estimatedDaysAvailable: null };
  }

  const remainingGb = Math.max(0, Number((total - used).toFixed(2)));
  if (used > total) {
    warnings.push('已用流量超过套餐总额度，剩余额度按 0 GB 计。');
  }

  const dailyBudgetGb = days && days > 0 ? Number((remainingGb / days).toFixed(2)) : null;

  let dailyDeductedGb: number | null = null;
  let estimatedDaysAvailable: number | null = null;

  if (mult === null) {
    warnings.push('当前未填写流量倍率（未知）：不同节点可能为 0.5x、1x、2x 或更高，系统不自动默认 1x。');
  } else if (dailyRaw !== null) {
    dailyDeductedGb = Number((dailyRaw * mult).toFixed(2));
    if (dailyDeductedGb > 0) {
      estimatedDaysAvailable = Number((remainingGb / dailyDeductedGb).toFixed(1));
    } else {
      warnings.push('预计每日扣除流量为 0 GB，无法按天数除算可用天数。');
    }
  }

  return {
    valid: true,
    errors,
    warnings,
    remainingGb,
    dailyBudgetGb,
    dailyDeductedGb,
    estimatedDaysAvailable,
  };
}

export function calculatePlanCostMetrics(input: {
  amount: number | null;
  cycle: 'monthly' | 'yearly' | 'one_time';
  trafficGb: number | null;
}) {
  const { amount, cycle, trafficGb } = input;
  if (amount === null || amount < 0 || trafficGb === null || trafficGb <= 0) {
    return { valid: false, yearlyEquivalentMonthly: null, monthlyAnnualBudget: null, nominalPerGb: null };
  }
  const nominalPerGb = Number((amount / trafficGb).toFixed(4));
  if (cycle === 'yearly') {
    return {
      valid: true,
      yearlyEquivalentMonthly: Number((amount / 12).toFixed(2)),
      monthlyAnnualBudget: null,
      nominalPerGbYearlyTotal: Number((amount / (trafficGb * 12)).toFixed(4)),
      nominalPerGb,
    };
  }
  if (cycle === 'monthly') {
    return {
      valid: true,
      yearlyEquivalentMonthly: null,
      monthlyAnnualBudget: Number((amount * 12).toFixed(2)),
      nominalPerGb,
    };
  }
  return {
    valid: true,
    yearlyEquivalentMonthly: null,
    monthlyAnnualBudget: null,
    nominalPerGb,
  };
}

export function calculateShortDramaCost(input: {
  episodes: number;
  secondsPerEpisode: number;
  reworkFactor: number;
  costPerSecond: number | null;
  membershipAllocated: number;
  materialCost: number;
  voiceCost: number;
  laborCost: number;
  otherCost: number;
}) {
  const safe = (v: number) => (Number.isFinite(v) && v >= 0 ? v : 0);
  const eps = safe(input.episodes);
  const secs = safe(input.secondsPerEpisode);
  const rework = Number.isFinite(input.reworkFactor) && input.reworkFactor >= 1 ? input.reworkFactor : 1;
  const totalGeneratedSeconds = Number((eps * secs * rework).toFixed(2));
  const rate = input.costPerSecond !== null && Number.isFinite(input.costPerSecond) && input.costPerSecond >= 0 ? input.costPerSecond : null;
  const generationCost = rate !== null ? Number((totalGeneratedSeconds * rate).toFixed(2)) : null;
  const extraCosts = Number(
    (
      safe(input.membershipAllocated) +
      safe(input.materialCost) +
      safe(input.voiceCost) +
      safe(input.laborCost) +
      safe(input.otherCost)
    ).toFixed(2)
  );
  const totalCost = generationCost !== null ? Number((generationCost + extraCosts).toFixed(2)) : null;
  const perEpisodeCost = totalCost !== null && eps > 0 ? Number((totalCost / eps).toFixed(2)) : null;
  return {
    totalGeneratedSeconds,
    generationCost,
    extraCosts,
    totalCost,
    perEpisodeCost,
  };
}

export function validateImportedSubscriptions(rawJson: string): { ok: true; records: SubscriptionRecord[] } | { ok: false; error: string } {
  if (rawJson.length > 512 * 1024) {
    return { ok: false, error: '导入文件超过 512KB 上限，已拒绝读取。' };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'JSON 格式解析失败，请确认文件未被截断。' };
  }
  const arr = Array.isArray(parsed) ? parsed : (parsed as any)?.subscriptions;
  if (!Array.isArray(arr)) {
    return { ok: false, error: '导入结构不合法：缺少订阅数组。' };
  }
  if (arr.length > 200) {
    return { ok: false, error: '单次最多导入 200 条记录。' };
  }
  const validCurrencies = new Set(['CNY', 'USD', 'HKD', 'EUR']);
  const validCycles = new Set(['monthly', 'quarterly', 'half_yearly', 'yearly', 'one_time']);
  const validTrafficCycles = new Set(['monthly_reset', 'yearly', 'one_time_total']);
  const stripUnsafe = (v: unknown, max = 120) =>
    String(v ?? '')
      .replace(/[<>]/g, '')
      .slice(0, max)
      .trim();

  const records: SubscriptionRecord[] = [];
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    if (!item || typeof item !== 'object') {
      return { ok: false, error: `第 ${i + 1} 条记录格式无效。` };
    }
    const brandName = stripUnsafe((item as any).brandName, 60);
    const planName = stripUnsafe((item as any).planName, 60);
    const amount = Number((item as any).amount);
    const quota = Number((item as any).trafficQuotaGb);
    const used = Number((item as any).trafficUsedGb ?? 0);
    const purchaseDate = String((item as any).purchaseDate ?? '');
    const expiryDate = String((item as any).expiryDate ?? '');

    if (!brandName || !planName) {
      return { ok: false, error: `第 ${i + 1} 条缺少品牌或套餐名称。` };
    }
    if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(quota) || quota < 0 || !Number.isFinite(used) || used < 0) {
      return { ok: false, error: `第 ${i + 1} 条金额或流量数值不合法。` };
    }
    if (purchaseDate && !/^\d{4}-\d{2}-\d{2}$/.test(purchaseDate)) {
      return { ok: false, error: `第 ${i + 1} 条购买日期格式须为 YYYY-MM-DD。` };
    }
    if (expiryDate && !/^\d{4}-\d{2}-\d{2}$/.test(expiryDate)) {
      return { ok: false, error: `第 ${i + 1} 条到期日期格式须为 YYYY-MM-DD。` };
    }

    records.push({
      id: stripUnsafe((item as any).id, 40) || `sub-${Date.now()}-${i}`,
      brandName,
      planName,
      amount,
      currency: validCurrencies.has((item as any).currency) ? (item as any).currency : 'CNY',
      billingCycle: validCycles.has((item as any).billingCycle) ? (item as any).billingCycle : 'monthly',
      purchaseDate: purchaseDate || new Date().toISOString().slice(0, 10),
      expiryDate,
      trafficCycle: validTrafficCycles.has((item as any).trafficCycle) ? (item as any).trafficCycle : 'monthly_reset',
      trafficQuotaGb: quota,
      trafficUsedGb: used,
      devices: stripUnsafe((item as any).devices, 80),
      clientName: stripUnsafe((item as any).clientName, 60),
      notes: stripUnsafe((item as any).notes, 200),
      favorite: Boolean((item as any).favorite),
      updatedAt: new Date().toISOString().slice(0, 10),
    });
  }
  return { ok: true, records };
}

export function buildIcsContent(records: SubscriptionRecord[]): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//jichangn.homes//N-Nest Local Workspace//ZH',
    'CALSCALE:GREGORIAN',
  ];
  for (const r of records) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.expiryDate)) continue;
    const dt = r.expiryDate.replace(/-/g, '');
    const safeTitle = `${r.brandName} - ${r.planName} 到期提醒`.replace(/[,;\\]/g, ' ');
    lines.push(
      'BEGIN:VEVENT',
      `UID:${r.id}@jichangn.homes`,
      `DTSTART;VALUE=DATE:${dt}`,
      `DTEND;VALUE=DATE:${dt}`,
      `SUMMARY:${safeTitle}`,
      `DESCRIPTION:机场鸟本地订阅工作台导出的个人到期日历事件（金额 ${r.amount} ${r.currency}）`,
      'END:VEVENT'
    );
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}
