<script setup lang="ts">
import { ref, computed } from 'vue';
import brands from '../../../../data/brands.json';
import plansData from '../../../../data/plans.json';

const selectedBrandIds = ref<string[]>(['guangsuyun', 'twilight', 'roxi']);
const onlyDiff = ref(false);
const copyNotice = ref('');
const favNotice = ref('');

function toggleBrand(brandId: string) {
  if (selectedBrandIds.value.includes(brandId)) {
    if (selectedBrandIds.value.length > 2) {
      selectedBrandIds.value = selectedBrandIds.value.filter((x) => x !== brandId);
    }
  } else if (selectedBrandIds.value.length < 4) {
    selectedBrandIds.value = [...selectedBrandIds.value, brandId];
  }
}

const selectedBrands = computed(() =>
  selectedBrandIds.value
    .map((id) => brands.find((b) => b.brandId === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
);

function getBrandPlansSummary(brandId: string) {
  const list = plansData.plans.filter((p) => p.brandId === brandId);
  const monthly = list.filter((p) => p.billingCycle === 'monthly' && p.price !== null);
  const yearly = list.filter((p) => p.billingCycle === 'yearly' && p.price !== null);
  const oneTime = list.filter((p) => p.billingCycle === 'one_time' && p.price !== null);
  return {
    count: list.length,
    minMonthly: monthly.length ? `${Math.min(...monthly.map((p) => p.price!))} 元/月起` : '未知 / 未单列月付',
    minYearly: yearly.length ? `${Math.min(...yearly.map((p) => p.price!))} 元/年起` : '未知 / 未提供年付',
    minOneTime: oneTime.length ? `${Math.min(...oneTime.map((p) => p.price!))} 元/次起` : '未记录一次性包',
  };
}

const compareRows = computed(() => {
  const defs = [
    {
      key: 'tier',
      label: '收录属性（非性能排名）',
      get: (b: any) => (b.isFlagship ? '第一商业主推' : b.isCommercial ? `商业精选（第 ${b.rankOrder} 位）` : '普通收录档案'),
    },
    {
      key: 'since',
      label: '资料记载运营年份',
      get: (b: any) => (b.operatingSince ? `${b.operatingSince} 年` : '待核实 / 未标注'),
    },
    {
      key: 'monthly',
      label: '月付最低档（资料口径）',
      get: (b: any) => getBrandPlansSummary(b.brandId).minMonthly,
    },
    {
      key: 'yearly',
      label: '年付最低档（实际年付）',
      get: (b: any) => getBrandPlansSummary(b.brandId).minYearly,
    },
    {
      key: 'onetime',
      label: '一次性流量包',
      get: (b: any) => getBrandPlansSummary(b.brandId).minOneTime,
    },
    {
      key: 'network',
      label: '线路 / 协议 / 地区资料',
      get: (b: any) => b.networkSummary || '资料不足 / 待核实',
    },
    {
      key: 'client',
      label: '客户端与设备权益条件',
      get: (b: any) => b.clientSummary || '资料不足 / 待核实',
    },
    {
      key: 'coupon',
      label: '资料记录优惠码',
      get: (b: any) => b.couponCode || '暂无记录 / 待核实',
    },
    {
      key: 'limits',
      label: '重点核对限制',
      get: (b: any) => b.limitations || '购买前请核对实时条款与在售状态',
    },
    {
      key: 'sourceDate',
      label: '资料核对日期',
      get: (b: any) => b.sourceDate || '2026-12-09',
    },
  ];
  if (!onlyDiff.value) return defs;
  return defs.filter((row) => {
    const vals = selectedBrands.value.map((b) => row.get(b));
    return new Set(vals).size > 1;
  });
});

async function copyComparison() {
  const lines = [
    `机场鸟（jichangn.homes）品牌横向对照（非主观评分）：${selectedBrands.value.map((b) => b.name).join(' vs ')}`,
    ...compareRows.value.map((r) => `- ${r.label}：${selectedBrands.value.map((b) => `${b.name}=${r.get(b)}`).join(' ｜ ')}`),
  ];
  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    copyNotice.value = '已复制对照结果文本到剪贴板。';
  } catch {
    copyNotice.value = '浏览器不支持剪贴板自动复制，请直接选中表格复制。';
  }
}

function saveFavoriteCompare() {
  try {
    localStorage.setItem('jcn_compare_fav_v1', JSON.stringify(selectedBrandIds.value));
    favNotice.value = '已保存当前对比组合到浏览器本地。';
  } catch {
    favNotice.value = '保存失败。';
  }
}
</script>

<template>
  <div class="ff-compare-box">
    <div class="ff-card">
      <div class="ff-cmp-top">
        <div>
          <h3>选择 2–4 个品牌进行同口径对照</h3>
          <p class="ff-muted">
            未知字段明确标为“待核实 / 未知”，绝不显示为 0 或不支持；跨周期价格单独对比，不生成误导性综合评分或自动最佳推荐。
          </p>
        </div>
        <div class="ff-cmp-actions">
          <label class="ff-toggle-label">
            <input v-model="onlyDiff" type="checkbox" />
            <span>仅显示差异项</span>
          </label>
          <button type="button" class="ff-btn ff-btn--secondary ff-btn--sm" @click="copyComparison">复制对照结果</button>
          <button type="button" class="ff-btn ff-btn--secondary ff-btn--sm" @click="saveFavoriteCompare">本地收藏组合</button>
        </div>
      </div>

      <div class="ff-brand-picker">
        <button
          v-for="b in brands"
          :key="b.brandId"
          type="button"
          class="ff-pick-pill"
          :class="{ 'is-selected': selectedBrandIds.includes(b.brandId) }"
          @click="toggleBrand(b.brandId)"
        >
          {{ b.name }}
        </button>
      </div>
      <p v-if="copyNotice" class="ff-cmp-msg">{{ copyNotice }}</p>
      <p v-if="favNotice" class="ff-cmp-msg">{{ favNotice }}</p>
    </div>

    <div class="ff-table-wrap">
      <table>
        <thead>
          <tr>
            <th>比较维度</th>
            <th v-for="b in selectedBrands" :key="b.brandId">
              <a :href="b.canonicalUrl">{{ b.name }}</a>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in compareRows" :key="row.key">
            <td><strong>{{ row.label }}</strong></td>
            <td v-for="b in selectedBrands" :key="b.brandId">{{ row.get(b) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.ff-compare-box {
  margin: 20px 0;
}

.ff-cmp-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 14px;
}

.ff-cmp-top h3 {
  margin: 0 0 4px;
}

.ff-muted {
  margin: 0;
  font-size: 13px;
  color: var(--ff-text-muted);
}

.ff-cmp-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.ff-toggle-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}

.ff-brand-picker {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.ff-pick-pill {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--ff-border);
  background: var(--ff-bg);
  color: var(--ff-text);
  font-size: 12.5px;
  cursor: pointer;
}

.ff-pick-pill.is-selected {
  background: var(--ff-primary);
  color: #FFFFFF;
  border-color: var(--ff-primary);
}

.ff-cmp-msg {
  margin: 10px 0 0;
  font-size: 13px;
  color: var(--ff-primary);
}
</style>
