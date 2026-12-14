<script setup lang="ts">
import { ref, computed } from 'vue';
import priceHistory from '../../../../data/price-history.json';
import brands from '../../../../data/brands.json';

interface SnapshotRow {
  planId: string;
  brandId: string;
  name: string;
  price: number;
  currency: string;
  billingCycle: string;
  observedDate: string;
  verificationStatus: string;
}

const CYCLE_LABEL: Record<string, string> = {
  monthly: '月付',
  quarterly: '季付',
  half_yearly: '半年付',
  yearly: '年付',
  multi_year: '多年付',
  one_time: '一次性不限时',
  free_trial: '试用/免费',
};

const STATUS_LABEL: Record<string, string> = {
  user_supplied: '原始基线资料（待复核）',
  verified: '实测已核验',
  pending: '待核实',
  conflict: '跨源存在差异',
  historical: '历史旧报价',
};

const snapshots = computed(() => (priceHistory.snapshots || []) as SnapshotRow[]);

const distinctDates = computed(() => {
  const set = new Set<string>();
  for (const s of snapshots.value) {
    if (s.observedDate) set.add(s.observedDate);
  }
  return [...set].sort();
});

const hasMultiTimepoints = computed(() => distinctDates.value.length >= 2);

const brandMap = computed(() => new Map(brands.map((b) => [b.brandId, b])));

const trackedBrands = computed(() => {
  const ids = new Set(snapshots.value.map((s) => s.brandId));
  return brands.filter((b) => ids.has(b.brandId));
});

const selectedBrandId = ref(trackedBrands.value[0]?.brandId || 'guangsuyun');

const filteredSnapshots = computed(() => {
  return snapshots.value.filter((s) => s.brandId === selectedBrandId.value);
});

const planIdsInBrand = computed(() => {
  const seen = new Map<string, SnapshotRow[]>();
  for (const s of filteredSnapshots.value) {
    if (!seen.has(s.planId)) seen.set(s.planId, []);
    seen.get(s.planId)!.push(s);
  }
  return seen;
});

const selectedPlanId = ref('');

const activePlanSeries = computed(() => {
  const map = planIdsInBrand.value;
  if (map.size === 0) return [];
  const key = selectedPlanId.value && map.has(selectedPlanId.value) ? selectedPlanId.value : [...map.keys()][0];
  return [...(map.get(key) || [])].sort((a, b) => a.observedDate.localeCompare(b.observedDate));
});

const chartPoints = computed(() => {
  const pts = activePlanSeries.value;
  if (pts.length < 2) return [];
  const minVal = Math.min(...pts.map((p) => p.price));
  const maxVal = Math.max(...pts.map((p) => p.price));
  const span = maxVal - minVal || 1;
  return pts.map((p, idx) => {
    const x = 90 + (idx / (pts.length - 1)) * 580;
    const y = 175 - ((p.price - minVal) / span) * 115;
    return { ...p, x, y };
  });
});

const deltaText = computed(() => {
  const pts = activePlanSeries.value;
  if (pts.length < 2) return '';
  const first = pts[0];
  const last = pts[pts.length - 1];
  const diff = Number((last.price - first.price).toFixed(2));
  const pct = first.price > 0 ? ((diff / first.price) * 100).toFixed(1) : '0.0';
  if (diff === 0) return `较 ${first.observedDate} 保持不变（0%）`;
  return `较 ${first.observedDate} ${diff > 0 ? '+' : ''}${diff} ${last.currency === 'USD' ? '美元' : '元'}（${diff > 0 ? '+' : ''}${pct}%）`;
});
</script>

<template>
  <figure class="ff-dark-panel ff-ph-box">
    <div class="ff-ph-top">
      <div>
        <span class="ff-badge ff-badge--dark">N-Traffic · 价格历史观测面板</span>
        <figcaption class="ff-ph-title">
          <template v-if="hasMultiTimepoints">多时间点价格核验追踪（含 {{ distinctDates.length }} 个采样日）</template>
          <template v-else>基线价格快照账本（当前仅含 {{ distinctDates[0] || priceHistory.baselineDate }} 单期基线）</template>
        </figcaption>
      </div>
      <span class="ff-chart-wm">机场鸟 · jichangn.homes</span>
    </div>

    <div class="ff-ph-notice" :class="{ 'is-ready': hasMultiTimepoints }">
      <template v-if="hasMultiTimepoints">
        已录入 {{ distinctDates.length }} 个独立时间点快照（{{ distinctDates[0] }} 至 {{ distinctDates[distinctDates.length - 1] }}），下方展示真实多点变动轨迹与静态核验表。
      </template>
      <template v-else>
        依据“无两个以上独立核验时间点绝不生成假折线”原则，当前仓库仅收录 {{ priceHistory.baselineDate }} 采集的 {{ snapshots.length }} 条基线记录，暂不绘制虚假历史趋势曲线。后续完成第二轮官网实测核验并通过快照脚本入库后，本面板将自动解锁真实 SVG 趋势折线图。
      </template>
    </div>

    <div class="ff-ph-controls">
      <label class="ff-ph-label">
        按品牌查看已存档基线（{{ trackedBrands.length }} 家）
        <select v-model="selectedBrandId" class="ff-ph-select" @change="selectedPlanId = ''">
          <option v-for="b in trackedBrands" :key="b.brandId" :value="b.brandId">
            #{{ String(b.rankOrder).padStart(2, '0') }} {{ b.name }}
          </option>
        </select>
      </label>

      <label v-if="hasMultiTimepoints && planIdsInBrand.size > 0" class="ff-ph-label">
        选择对比套餐
        <select v-model="selectedPlanId" class="ff-ph-select">
          <option v-for="[pid, rows] in planIdsInBrand" :key="pid" :value="pid">
            {{ rows[0]?.name || pid }}
          </option>
        </select>
      </label>
    </div>

    <div v-if="hasMultiTimepoints && chartPoints.length >= 2" class="ff-ph-chart-wrap">
      <div class="ff-ph-delta">{{ activePlanSeries[0]?.name }} · {{ deltaText }}</div>
      <svg viewBox="0 0 760 220" width="760" height="220" role="img" aria-label="多时间点套餐价格变动折线图" class="ff-ph-svg">
        <line x1="70" y1="40" x2="70" y2="185" stroke="#334155" stroke-width="1" />
        <line x1="70" y1="185" x2="710" y2="185" stroke="#334155" stroke-width="1" />
        <polyline
          :points="chartPoints.map((p) => `${p.x},${p.y}`).join(' ')"
          fill="none"
          stroke="#78B9A5"
          stroke-width="3"
        />
        <g v-for="pt in chartPoints" :key="`${pt.planId}-${pt.observedDate}`">
          <circle :cx="pt.x" :cy="pt.y" r="5" fill="#E7A86F" stroke="#101827" stroke-width="2" />
          <text :x="pt.x" :y="pt.y - 12" fill="#FFFFFF" font-size="12" text-anchor="middle">{{ pt.price }}</text>
          <text :x="pt.x" y="204" fill="#CBD5E1" font-size="11" text-anchor="middle">{{ pt.observedDate }}</text>
        </g>
      </svg>
    </div>

    <div class="ff-ph-table-wrap">
      <table class="ff-ph-table">
        <thead>
          <tr>
            <th>品牌 / 套餐名称</th>
            <th>周期类型</th>
            <th>观测价格</th>
            <th>观测日期</th>
            <th>状态说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in filteredSnapshots" :key="`${row.planId}-${row.observedDate}`">
            <td>{{ brandMap.get(row.brandId)?.name || row.brandId }} · {{ row.name }}</td>
            <td>{{ CYCLE_LABEL[row.billingCycle] || '待核实' }}</td>
            <td>{{ row.price }} {{ row.currency === 'USD' ? '美元' : '元' }}</td>
            <td>{{ row.observedDate }}</td>
            <td>{{ STATUS_LABEL[row.verificationStatus] || '原始资料待核验' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </figure>
</template>

<style scoped>
.ff-ph-box {
  margin: 0 0 22px;
  padding: 20px;
  border-radius: 16px;
  background: #101827;
  color: #F8FAFC;
  border: 1px solid #243247;
}

.ff-ph-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 14px;
}

.ff-ph-title {
  margin-top: 8px;
  font-size: 16px;
  font-weight: 700;
  color: #FFFFFF;
}

.ff-chart-wm {
  font-size: 12px;
  color: #94A3B8;
  font-weight: 600;
}

.ff-ph-notice {
  background: rgba(231, 168, 111, 0.14);
  border: 1px solid rgba(231, 168, 111, 0.4);
  color: #FDE6D0;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.55;
  margin-bottom: 16px;
}

.ff-ph-notice.is-ready {
  background: rgba(120, 185, 165, 0.14);
  border-color: rgba(120, 185, 165, 0.45);
  color: #DDF3EB;
}

.ff-ph-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 16px;
}

.ff-ph-label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  color: #CBD5E1;
  font-weight: 600;
}

.ff-ph-select {
  min-width: 210px;
  padding: 8px 12px;
  border-radius: 9px;
  border: 1px solid #334155;
  background: #1E293B;
  color: #FFFFFF;
  font-size: 13.5px;
}

.ff-ph-chart-wrap {
  margin-bottom: 16px;
  background: #0B1220;
  border: 1px solid #243247;
  border-radius: 12px;
  padding: 12px;
}

.ff-ph-delta {
  font-size: 13px;
  font-weight: 700;
  color: #E7A86F;
  margin-bottom: 8px;
}

.ff-ph-svg {
  width: 100%;
  height: auto;
  display: block;
}

.ff-ph-table-wrap {
  width: 100%;
  overflow-x: auto;
  border: 1px solid #243247;
  border-radius: 10px;
}

.ff-ph-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;
  min-width: 520px;
}

.ff-ph-table th {
  background: #1E293B;
  color: #CBD5E1;
  padding: 10px 12px;
  font-weight: 600;
  border-bottom: 1px solid #243247;
}

.ff-ph-table td {
  padding: 9px 12px;
  color: #E2E8F0;
  border-bottom: 1px solid #1E293B;
}

.ff-ph-table tr:last-child td {
  border-bottom: none;
}
</style>
