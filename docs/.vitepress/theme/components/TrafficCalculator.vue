<script setup lang="ts">
import { ref, computed } from 'vue';
import { calculateTrafficBudget, calculatePlanCostMetrics } from '../utils/calculators';

const totalQuotaGb = ref<number | null>(168);
const usedGb = ref<number | null>(24);
const remainingDays = ref<number | null>(20);
const dailyExpectedGb = ref<number | null>(4.5);
const multiplierUnknown = ref(false);
const multiplierInput = ref<number | null>(1);

const budgetResult = computed(() =>
  calculateTrafficBudget({
    totalQuotaGb: totalQuotaGb.value,
    usedGb: usedGb.value,
    remainingDays: remainingDays.value,
    dailyExpectedGb: dailyExpectedGb.value,
    multiplier: multiplierUnknown.value ? null : multiplierInput.value,
  })
);

// 多设备与使用场景估算
interface DeviceRow {
  id: string;
  label: string;
  dailyGb: number;
  days: number;
  multiplier: number;
}

const deviceRows = ref<DeviceRow[]>([
  { id: 'phone', label: '手机', dailyGb: 1.2, days: 30, multiplier: 1 },
  { id: 'pc', label: '电脑', dailyGb: 3.0, days: 22, multiplier: 1 },
  { id: 'tablet', label: '平板', dailyGb: 0.6, days: 15, multiplier: 1 },
]);

function addDeviceRow() {
  deviceRows.value.push({
    id: `dev-${Date.now()}`,
    label: '其他设备',
    dailyGb: 0.5,
    days: 15,
    multiplier: 1,
  });
}

function removeDeviceRow(id: string) {
  deviceRows.value = deviceRows.value.filter((d) => d.id !== id);
}

const multiDeviceTotal = computed(() => {
  return deviceRows.value.reduce((acc, r) => {
    const g = Math.max(0, Number(r.dailyGb) || 0);
    const d = Math.max(0, Number(r.days) || 0);
    const m = Math.max(0, Number(r.multiplier) || 0);
    return acc + g * d * m;
  }, 0);
});

// 在线视频码率估算器（基于用户给定平均码率与时长，不虚构应用固定流量）
const videoBitrateMbps = ref(8);
const videoHoursPerDay = ref(1.5);
const videoDays = ref(30);
const videoEstimatedGb = computed(() => {
  const mbps = Math.max(0, videoBitrateMbps.value || 0);
  const hrs = Math.max(0, videoHoursPerDay.value || 0);
  const days = Math.max(0, videoDays.value || 0);
  // 1 Mbps * 3600s = 3600 Mb = 450 MB = 0.45 GB (十进制) / 0.419 GiB，明确采用十进制 1GB=1000MB 换算演示
  const gbPerHour = (mbps * 3600) / 8 / 1000;
  return Number((gbPerHour * hrs * days).toFixed(2));
});

// 套餐成本对比计算
const costAmount = ref(99);
const costCycle = ref<'monthly' | 'yearly' | 'one_time'>('yearly');
const costTrafficGb = ref(69);
const costResult = computed(() =>
  calculatePlanCostMetrics({
    amount: costAmount.value,
    cycle: costCycle.value,
    trafficGb: costTrafficGb.value,
  })
);
</script>

<template>
  <div class="ff-traffic-suite">
    <!-- 1. 核心流量预算计算器 -->
    <section class="ff-card">
      <div class="ff-sec-head">
        <h3>每日可用流量与剩余天数预算计算器</h3>
        <span class="ff-badge ff-badge--primary">N-Traffic · 确定性公式</span>
      </div>
      <p class="ff-muted">
        依据公式：<code>剩余流量 = 总额度 - 已用流量</code>、<code>日均可用 = 剩余 ÷ 剩余天数</code>、<code>预计扣除 = 实际传输 × 倍率</code>。若不确定节点倍率，请勾选“倍率未知”，系统绝不擅自默认 1x。
      </p>

      <div class="ff-calc-grid">
        <label>
          套餐总额度 (GB)
          <input v-model.number="totalQuotaGb" type="number" min="0" step="1" />
        </label>
        <label>
          当前已使用流量 (GB)
          <input v-model.number="usedGb" type="number" min="0" step="0.1" />
        </label>
        <label>
          当前周期剩余天数 (天)
          <input v-model.number="remainingDays" type="number" min="1" step="1" />
        </label>
        <label>
          预计每日实际传输 (GB/天)
          <input v-model.number="dailyExpectedGb" type="number" min="0" step="0.1" />
        </label>
        <label>
          适用节点流量倍率 (x)
          <input
            v-model.number="multiplierInput"
            type="number"
            min="0.1"
            step="0.1"
            :disabled="multiplierUnknown"
          />
        </label>
        <label class="ff-check-label">
          <input v-model="multiplierUnknown" type="checkbox" />
          <span>节点倍率未知（不默认 1 倍）</span>
        </label>
      </div>

      <div v-if="budgetResult.errors.length > 0" class="ff-calc-err" role="alert">
        <p v-for="err in budgetResult.errors" :key="err">{{ err }}</p>
      </div>

      <div v-else class="ff-calc-results">
        <div class="ff-res-box">
          <span>剩余可用流量</span>
          <strong>{{ budgetResult.remainingGb }} GB</strong>
        </div>
        <div class="ff-res-box">
          <span>日均可用上限</span>
          <strong>{{ budgetResult.dailyBudgetGb !== null ? `${budgetResult.dailyBudgetGb} GB/天` : '待填写剩余天数' }}</strong>
        </div>
        <div class="ff-res-box">
          <span>预计每日扣除</span>
          <strong>{{ budgetResult.dailyDeductedGb !== null ? `${budgetResult.dailyDeductedGb} GB/天` : '倍率未知（需确认倍率）' }}</strong>
        </div>
        <div class="ff-res-box">
          <span>按当前消耗可用天数</span>
          <strong>{{ budgetResult.estimatedDaysAvailable !== null ? `${budgetResult.estimatedDaysAvailable} 天` : '需明确倍率与日用量' }}</strong>
        </div>
      </div>

      <div v-if="budgetResult.warnings.length > 0" class="ff-calc-warn">
        <p v-for="w in budgetResult.warnings" :key="w">{{ w }}</p>
      </div>
    </section>

    <!-- 2. 多设备流量估算 -->
    <section class="ff-card">
      <div class="ff-sec-head">
        <h3>多设备流量消耗合并估算</h3>
        <button type="button" class="ff-btn ff-btn--secondary ff-btn--sm" @click="addDeviceRow">新增设备行</button>
      </div>
      <p class="ff-muted">
        注意：同一设备同时打开多个应用请合并填写单设备日均总量，避免重复统计；设备行数不自动代表某机场套餐支持的同时在线设备数。
      </p>
      <div class="ff-table-wrap">
        <table>
          <thead>
            <tr>
              <th>设备</th>
              <th>预计每日流量 (GB)</th>
              <th>月度使用天数</th>
              <th>假设倍率</th>
              <th>小计 (GB)</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in deviceRows" :key="row.id">
              <td><input v-model="row.label" type="text" aria-label="设备名称" /></td>
              <td><input v-model.number="row.dailyGb" type="number" min="0" step="0.1" aria-label="每日流量" /></td>
              <td><input v-model.number="row.days" type="number" min="0" max="31" aria-label="使用天数" /></td>
              <td><input v-model.number="row.multiplier" type="number" min="0.1" step="0.1" aria-label="倍率" /></td>
              <td><strong>{{ (Math.max(0, row.dailyGb) * Math.max(0, row.days) * Math.max(0, row.multiplier)).toFixed(1) }} GB</strong></td>
              <td>
                <button v-if="deviceRows.length > 1" type="button" class="ff-btn ff-btn--secondary ff-btn--sm" @click="removeDeviceRow(row.id)">删除</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="ff-total-line">
        多设备估算月度扣除总计（基于上方假设参数）：<strong>{{ multiDeviceTotal.toFixed(1) }} GB</strong>
      </p>
    </section>

    <!-- 3. 视频码率估算与套餐跨周期成本换算 -->
    <div class="ff-two-col">
      <section class="ff-card">
        <h3>在线视频流量估算假设模型</h3>
        <p class="ff-muted">按给定平均码率与观看时长计算（估算假设，非实测固定值，按 1 GB = 1000 MB 换算）：</p>
        <div class="ff-calc-grid ff-calc-grid--2">
          <label>
            平均视频码率 (Mbps)
            <input v-model.number="videoBitrateMbps" type="number" min="0" step="0.5" />
          </label>
          <label>
            每天观看时长 (小时)
            <input v-model.number="videoHoursPerDay" type="number" min="0" step="0.25" />
          </label>
          <label>
            统计天数 (天)
            <input v-model.number="videoDays" type="number" min="0" step="1" />
          </label>
        </div>
        <p class="ff-total-line">估算传输流量：<strong>{{ videoEstimatedGb }} GB</strong>（1x 倍率下）</p>
      </section>

      <section class="ff-card">
        <h3>不同付款周期名义单价对比</h3>
        <p class="ff-muted">区分实际付款与折合月价，禁止把年付折算价写成实际月付，也不把一次性总流量当成每月重置流量：</p>
        <div class="ff-calc-grid ff-calc-grid--2">
          <label>
            实际付款金额 (元)
            <input v-model.number="costAmount" type="number" min="0" step="1" />
          </label>
          <label>
            付款周期
            <select v-model="costCycle">
              <option value="monthly">月付</option>
              <option value="yearly">年付</option>
              <option value="one_time">一次性</option>
            </select>
          </label>
          <label>
            {{ costCycle === 'one_time' ? '总流量额度 (GB)' : '每月流量额度 (GB)' }}
            <input v-model.number="costTrafficGb" type="number" min="1" step="1" />
          </label>
        </div>
        <div v-if="costResult.valid" class="ff-cost-summary">
          <p v-if="costCycle === 'yearly'">
            年付折合月价：<strong>{{ costResult.yearlyEquivalentMonthly }} 元/月</strong>（实际一次性年付 {{ costAmount }} 元；名义全年单位流量成本约 {{ costResult.nominalPerGbYearlyTotal }} 元/GB）
          </p>
          <p v-else-if="costCycle === 'monthly'">
            按月续费 12 个月总预算：<strong>{{ costResult.monthlyAnnualBudget }} 元/年</strong>；月度名义流量单价约 <strong>{{ costResult.nominalPerGb }} 元/GB</strong>
          </p>
          <p v-else>
            一次性名义流量单价：<strong>{{ costResult.nominalPerGb }} 元/GB</strong>（按 {{ costTrafficGb }} GB 总量计，不按月重置）
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.ff-traffic-suite {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 20px 0;
}

.ff-sec-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.ff-sec-head h3 {
  margin: 0;
}

.ff-muted {
  font-size: 13.5px;
  color: var(--ff-text-muted);
  margin: 0 0 14px;
}

.ff-calc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.ff-calc-grid--2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

@media (max-width: 720px) {
  .ff-calc-grid,
  .ff-calc-grid--2 {
    grid-template-columns: 1fr;
  }
}

label {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
}

input[type='number'],
input[type='text'],
select {
  min-height: 40px;
  padding: 6px 10px;
  border: 1px solid var(--ff-border);
  border-radius: 9px;
  background: var(--ff-bg);
  color: var(--ff-text);
  font-size: 14px;
}

.ff-check-label {
  flex-direction: row;
  align-items: center;
  gap: 8px;
  padding-top: 22px;
}

.ff-calc-results {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;
}

@media (max-width: 768px) {
  .ff-calc-results {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 460px) {
  .ff-calc-results {
    grid-template-columns: 1fr;
  }
}

.ff-res-box {
  background: var(--ff-soft-green);
  border: 1px solid var(--ff-border);
  border-radius: 12px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ff-res-box span {
  font-size: 12px;
  color: var(--ff-text-muted);
}

.ff-res-box strong {
  font-size: 1.15rem;
  color: var(--ff-primary);
}

.ff-calc-err {
  margin-top: 14px;
  padding: 10px 14px;
  border-radius: 10px;
  background: #FEF3F2;
  color: #B42318;
  font-size: 13.5px;
}

.ff-calc-warn {
  margin-top: 12px;
  padding: 10px 14px;
  border-radius: 10px;
  background: #FFF8EB;
  color: #9A4A10;
  font-size: 13px;
}

.ff-calc-err p,
.ff-calc-warn p {
  margin: 0;
}

.ff-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 820px) {
  .ff-two-col {
    grid-template-columns: 1fr;
  }
}

.ff-total-line,
.ff-cost-summary p {
  margin: 14px 0 0;
  font-size: 14.5px;
}
</style>
