<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import brands from '../../../../data/brands.json';
import plansData from '../../../../data/plans.json';
import {
  type SubscriptionRecord,
  diffDaysFromToday,
  getExpiryStatus,
  validateImportedSubscriptions,
  buildIcsContent,
} from '../utils/calculators';

const STORAGE_KEY = 'jcn_local_subscriptions_v1';
const records = ref<SubscriptionRecord[]>([]);
const statusNotice = ref('');
const errorNotice = ref('');
const editingId = ref<string | null>(null);
const confirmClear = ref(false);
const deleteConfirmId = ref<string | null>(null);

const selectedTemplateBrand = ref('');
const form = ref<Omit<SubscriptionRecord, 'id' | 'updatedAt'>>({
  brandName: '',
  planName: '',
  amount: 25,
  currency: 'CNY',
  billingCycle: 'monthly',
  purchaseDate: '2026-12-14',
  expiryDate: '2027-01-14',
  trafficCycle: 'monthly_reset',
  trafficQuotaGb: 168,
  trafficUsedGb: 0,
  devices: '电脑 + 手机',
  clientName: 'Clash Verge Rev',
  notes: '',
  favorite: false,
});

const brandPlanOptions = computed(() => {
  if (!selectedTemplateBrand.value) return [];
  return plansData.plans.filter((p) => p.brandId === selectedTemplateBrand.value);
});

function applyBrandTemplate() {
  const b = brands.find((x) => x.brandId === selectedTemplateBrand.value);
  if (b) {
    form.value.brandName = b.name;
    const firstPlan = brandPlanOptions.value[0];
    if (firstPlan) {
      form.value.planName = firstPlan.name;
      if (firstPlan.price !== null) form.value.amount = firstPlan.price;
      form.value.currency = (firstPlan.currency as any) || 'CNY';
      if (['monthly', 'quarterly', 'half_yearly', 'yearly', 'one_time'].includes(firstPlan.billingCycle)) {
        form.value.billingCycle = firstPlan.billingCycle as any;
      }
      if (firstPlan.trafficAmount !== null) form.value.trafficQuotaGb = firstPlan.trafficAmount;
      form.value.trafficCycle = firstPlan.trafficCycle === 'one_time_total' ? 'one_time_total' : firstPlan.trafficCycle === 'yearly' ? 'yearly' : 'monthly_reset';
    }
  }
}

function applyPlanTemplate(planId: string) {
  const p = brandPlanOptions.value.find((x) => x.planId === planId);
  if (!p) return;
  form.value.planName = p.name;
  if (p.price !== null) form.value.amount = p.price;
  form.value.currency = (p.currency as any) || 'CNY';
  if (['monthly', 'quarterly', 'half_yearly', 'yearly', 'one_time'].includes(p.billingCycle)) {
    form.value.billingCycle = p.billingCycle as any;
  }
  if (p.trafficAmount !== null) form.value.trafficQuotaGb = p.trafficAmount;
  form.value.trafficCycle = p.trafficCycle === 'one_time_total' ? 'one_time_total' : p.trafficCycle === 'yearly' ? 'yearly' : 'monthly_reset';
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const res = validateImportedSubscriptions(raw);
      if (res.ok) records.value = res.records;
    }
  } catch {
    // Ignore storage read error
  }
}

function persistStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records.value));
  } catch {
    errorNotice.value = '浏览器本地存储空间写入失败，请检查隐私模式设置。';
  }
}

function resetForm() {
  editingId.value = null;
  selectedTemplateBrand.value = '';
  form.value = {
    brandName: '',
    planName: '',
    amount: 25,
    currency: 'CNY',
    billingCycle: 'monthly',
    purchaseDate: new Date().toISOString().slice(0, 10),
    expiryDate: '',
    trafficCycle: 'monthly_reset',
    trafficQuotaGb: 100,
    trafficUsedGb: 0,
    devices: '',
    clientName: '',
    notes: '',
    favorite: false,
  };
}

function saveRecord() {
  errorNotice.value = '';
  statusNotice.value = '';
  if (!form.value.brandName.trim() || !form.value.planName.trim()) {
    errorNotice.value = '请填写品牌名称和套餐名称。';
    return;
  }
  if (form.value.amount < 0 || form.value.trafficQuotaGb < 0 || form.value.trafficUsedGb < 0) {
    errorNotice.value = '金额与流量数值不能为负数。';
    return;
  }
  const today = new Date().toISOString().slice(0, 10);
  if (editingId.value) {
    const idx = records.value.findIndex((r) => r.id === editingId.value);
    if (idx !== -1) {
      records.value[idx] = {
        ...form.value,
        id: editingId.value,
        updatedAt: today,
      };
      statusNotice.value = '已更新本地订阅记录（仅保存在当前浏览器）。';
    }
  } else {
    records.value.unshift({
      ...form.value,
      id: `sub-${Date.now()}`,
      updatedAt: today,
    });
    statusNotice.value = '已新增本地订阅记录（仅保存在当前浏览器）。';
  }
  persistStorage();
  resetForm();
}

function startEdit(rec: SubscriptionRecord) {
  editingId.value = rec.id;
  form.value = {
    brandName: rec.brandName,
    planName: rec.planName,
    amount: rec.amount,
    currency: rec.currency,
    billingCycle: rec.billingCycle,
    purchaseDate: rec.purchaseDate,
    expiryDate: rec.expiryDate,
    trafficCycle: rec.trafficCycle,
    trafficQuotaGb: rec.trafficQuotaGb,
    trafficUsedGb: rec.trafficUsedGb,
    devices: rec.devices,
    clientName: rec.clientName,
    notes: rec.notes,
    favorite: rec.favorite,
  };
}

function toggleFavorite(id: string) {
  const rec = records.value.find((r) => r.id === id);
  if (rec) {
    rec.favorite = !rec.favorite;
    persistStorage();
  }
}

function confirmDelete(id: string) {
  records.value = records.value.filter((r) => r.id !== id);
  deleteConfirmId.value = null;
  persistStorage();
  statusNotice.value = '已删除该条本地记录。';
}

function clearAllRecords() {
  records.value = [];
  confirmClear.value = false;
  persistStorage();
  statusNotice.value = '已清空全部本地订阅记录。';
}

function exportJson() {
  const payload = {
    schema: 'jichangn-local-workspace-v1',
    exportedAt: new Date().toISOString().slice(0, 10),
    privacyNotice: '仅含用户手动录入的非敏感管理记录，不含任何订阅URL或节点密钥。',
    subscriptions: records.value,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `jichangn-subscriptions-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function exportIcs() {
  const ics = buildIcsContent(records.value);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `jichangn-renewals-${new Date().toISOString().slice(0, 10)}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

function handleImportFile(e: Event) {
  errorNotice.value = '';
  statusNotice.value = '';
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const res = validateImportedSubscriptions(String(reader.result || ''));
    if (!res.ok) {
      errorNotice.value = res.error;
      return;
    }
    records.value = res.records;
    persistStorage();
    statusNotice.value = `已安全校验并导入 ${res.records.length} 条本地记录。`;
  };
  reader.readAsText(file);
  input.value = '';
}

const currencyTotals = computed(() => {
  const map: Record<string, number> = {};
  for (const r of records.value) {
    map[r.currency] = Number(((map[r.currency] || 0) + r.amount).toFixed(2));
  }
  return map;
});

const totalRemainingGb = computed(() => {
  return records.value.reduce((acc, r) => acc + Math.max(0, r.trafficQuotaGb - r.trafficUsedGb), 0).toFixed(1);
});

const nextExpiry = computed(() => {
  const upcoming = records.value
    .map((r) => ({ r, days: diffDaysFromToday(r.expiryDate) }))
    .filter((x) => x.days !== null && x.days >= 0)
    .sort((a, b) => (a.days as number) - (b.days as number));
  return upcoming[0] || null;
});

onMounted(() => {
  loadFromStorage();
});
</script>

<template>
  <div class="ff-workspace" data-pagefind-ignore="all">
    <div class="ff-ws-banner">
      <strong>纯本地浏览器隐私工作台声明：</strong>
      所有记录仅存储在您当前浏览器的 <code>localStorage</code> 中，绝不上传至任何服务器、分析平台或站内搜索索引；不会同步机场后台账户，关闭网页后亦无法在后台主动发送提醒（需导出 <code>.ics</code> 日历交给您的个人日历）。清理浏览器缓存会导致数据丢失，请定期导出 JSON 备份；请勿在此录入真实订阅链接或密码。
    </div>

    <div class="ff-ws-overview">
      <div class="ff-ws-stat">
        <span>已登记订阅</span>
        <strong>{{ records.length }} 笔</strong>
      </div>
      <div class="ff-ws-stat">
        <span>分币种记录总额</span>
        <strong>
          <template v-if="Object.keys(currencyTotals).length === 0">0 CNY</template>
          <template v-else>
            <span v-for="(val, cur, idx) in currencyTotals" :key="cur">
              {{ idx > 0 ? ' / ' : '' }}{{ val }} {{ cur }}
            </span>
          </template>
        </strong>
      </div>
      <div class="ff-ws-stat">
        <span>自填剩余总流量</span>
        <strong>{{ totalRemainingGb }} GB</strong>
      </div>
      <div class="ff-ws-stat">
        <span>最近到期</span>
        <strong>
          {{ nextExpiry ? `${nextExpiry.r.brandName}（剩 ${nextExpiry.days} 天）` : '暂无即将到期项' }}
        </strong>
      </div>
    </div>

    <div class="ff-ws-grid">
      <section class="ff-card ff-ws-form-card" aria-label="新增或编辑订阅记录">
        <h3>{{ editingId ? '编辑本地订阅记录' : '新增本地订阅记录' }}</h3>
        <div class="ff-form-row">
          <label>
            从本站档案预填（不会自动覆盖已有个人记录）
            <select v-model="selectedTemplateBrand" @change="applyBrandTemplate">
              <option value="">-- 手动填写或选择品牌参考 --</option>
              <option v-for="b in brands" :key="b.brandId" :value="b.brandId">
                {{ b.name }}
              </option>
            </select>
          </label>
          <label v-if="brandPlanOptions.length > 0">
            参考套餐预填
            <select @change="applyPlanTemplate(($event.target as HTMLSelectElement).value)">
              <option value="">-- 选择套餐 --</option>
              <option v-for="p in brandPlanOptions" :key="p.planId" :value="p.planId">
                {{ p.name }} ({{ p.price ?? '未知' }} {{ p.currency }})
              </option>
            </select>
          </label>
        </div>

        <form class="ff-ws-form" @submit.prevent="saveRecord">
          <div class="ff-form-row">
            <label>
              品牌名称 *
              <input v-model="form.brandName" type="text" required placeholder="例如：光速云" />
            </label>
            <label>
              套餐名称 *
              <input v-model="form.planName" type="text" required placeholder="例如：极速版" />
            </label>
          </div>

          <div class="ff-form-row ff-form-row--3">
            <label>
              实际付款金额
              <input v-model.number="form.amount" type="number" min="0" step="0.01" required />
            </label>
            <label>
              币种
              <select v-model="form.currency">
                <option value="CNY">CNY (人民币)</option>
                <option value="USD">USD (美元)</option>
                <option value="HKD">HKD (港币)</option>
                <option value="EUR">EUR (欧元)</option>
              </select>
            </label>
            <label>
              付款周期
              <select v-model="form.billingCycle">
                <option value="monthly">月付</option>
                <option value="quarterly">季付</option>
                <option value="half_yearly">半年付</option>
                <option value="yearly">年付</option>
                <option value="one_time">一次性</option>
              </select>
            </label>
          </div>

          <div class="ff-form-row">
            <label>
              购买日期
              <input v-model="form.purchaseDate" type="date" />
            </label>
            <label>
              到期日期
              <input v-model="form.expiryDate" type="date" />
            </label>
          </div>

          <div class="ff-form-row ff-form-row--3">
            <label>
              流量周期
              <select v-model="form.trafficCycle">
                <option value="monthly_reset">按月重置</option>
                <option value="yearly">按年周期</option>
                <option value="one_time_total">一次性总流量</option>
              </select>
            </label>
            <label>
              流量额度 (GB)
              <input v-model.number="form.trafficQuotaGb" type="number" min="0" step="0.1" />
            </label>
            <label>
              已用流量 (GB)
              <input v-model.number="form.trafficUsedGb" type="number" min="0" step="0.1" />
            </label>
          </div>

          <div class="ff-form-row">
            <label>
              使用设备
              <input v-model="form.devices" type="text" placeholder="例如：Mac + iPhone" />
            </label>
            <label>
              客户端名称
              <input v-model="form.clientName" type="text" placeholder="例如：Clash Verge Rev" />
            </label>
          </div>

          <label>
            备注（请勿填写订阅链接或密码）
            <input v-model="form.notes" type="text" placeholder="例如：自用主力，留意到期前核对续费价" />
          </label>

          <p v-if="errorNotice" class="ff-ws-err" role="alert">{{ errorNotice }}</p>
          <p v-if="statusNotice" class="ff-ws-ok" role="status">{{ statusNotice }}</p>

          <div class="ff-ws-btn-row">
            <button type="submit" class="ff-btn ff-btn--primary">
              {{ editingId ? '保存修改' : '保存到本地工作台' }}
            </button>
            <button v-if="editingId" type="button" class="ff-btn ff-btn--secondary" @click="resetForm">
              取消编辑
            </button>
          </div>
        </form>
      </section>

      <section class="ff-card ff-ws-list-card" aria-label="本地订阅记录与数据管理">
        <div class="ff-ws-toolbar">
          <h3>本地订阅记录列表</h3>
          <div class="ff-ws-tools">
            <button type="button" class="ff-btn ff-btn--secondary ff-btn--sm" @click="exportJson">导出 JSON</button>
            <button type="button" class="ff-btn ff-btn--secondary ff-btn--sm" @click="exportIcs">导出日历 (.ics)</button>
            <label class="ff-btn ff-btn--secondary ff-btn--sm ff-import-label">
              导入 JSON
              <input type="file" accept=".json,application/json" class="ff-sr-only" @change="handleImportFile" />
            </label>
            <button
              v-if="records.length > 0 && !confirmClear"
              type="button"
              class="ff-btn ff-btn--secondary ff-btn--sm"
              @click="confirmClear = true"
            >
              清空数据
            </button>
            <button
              v-if="confirmClear"
              type="button"
              class="ff-btn ff-btn--accent ff-btn--sm"
              @click="clearAllRecords"
            >
              确认全部清空
            </button>
          </div>
        </div>

        <div v-if="records.length === 0" class="ff-ws-empty">
          当前浏览器尚无本地记录。您可以在左侧手动录入，或导入先前备份的 JSON 文件。
        </div>

        <div v-else class="ff-ws-items">
          <div v-for="rec in records" :key="rec.id" class="ff-ws-item">
            <div class="ff-ws-item-top">
              <div>
                <strong>{{ rec.brandName }} · {{ rec.planName }}</strong>
                <span class="ff-badge ff-badge--soft">{{ rec.amount }} {{ rec.currency }}</span>
                <span class="ff-badge ff-badge--primary">
                  {{ getExpiryStatus(diffDaysFromToday(rec.expiryDate)).label }}
                </span>
              </div>
              <button
                type="button"
                class="ff-fav-btn"
                :aria-label="rec.favorite ? '取消收藏' : '加入收藏'"
                @click="toggleFavorite(rec.id)"
              >
                {{ rec.favorite ? '★ 已收藏' : '☆ 收藏' }}
              </button>
            </div>

            <div class="ff-ws-item-meta">
              <span>剩余自填流量：{{ Math.max(0, rec.trafficQuotaGb - rec.trafficUsedGb).toFixed(1) }} / {{ rec.trafficQuotaGb }} GB</span>
              <span>到期日：{{ rec.expiryDate || '未填' }}</span>
              <span>设备：{{ rec.devices || '未填' }}</span>
              <span>客户端：{{ rec.clientName || '未填' }}</span>
            </div>
            <p v-if="rec.notes" class="ff-ws-item-notes">备注：{{ rec.notes }}</p>

            <div class="ff-ws-item-actions">
              <button type="button" class="ff-btn ff-btn--secondary ff-btn--sm" @click="startEdit(rec)">编辑</button>
              <button
                v-if="deleteConfirmId !== rec.id"
                type="button"
                class="ff-btn ff-btn--secondary ff-btn--sm"
                @click="deleteConfirmId = rec.id"
              >
                删除
              </button>
              <button
                v-else
                type="button"
                class="ff-btn ff-btn--accent ff-btn--sm"
                @click="confirmDelete(rec.id)"
              >
                确认删除
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.ff-workspace {
  margin: 22px 0;
}

.ff-ws-banner {
  background: #F4FAF7;
  border: 1px solid #BBD8CE;
  border-left: 4px solid var(--ff-primary);
  border-radius: 12px;
  padding: 14px 16px;
  font-size: 13.5px;
  margin-bottom: 18px;
}

.ff-ws-overview {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 20px;
}

@media (max-width: 820px) {
  .ff-ws-overview {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .ff-ws-overview {
    grid-template-columns: 1fr;
  }
}

.ff-ws-stat {
  background: var(--ff-surface);
  border: 1px solid var(--ff-border);
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ff-ws-stat span {
  font-size: 12.5px;
  color: var(--ff-text-muted);
}

.ff-ws-stat strong {
  font-size: 1.15rem;
  color: var(--ff-primary);
}

.ff-ws-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 20px;
  align-items: start;
}

@media (max-width: 960px) {
  .ff-ws-grid {
    grid-template-columns: 1fr;
  }
}

.ff-ws-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 12px;
}

.ff-form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.ff-form-row--3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

@media (max-width: 560px) {
  .ff-form-row,
  .ff-form-row--3 {
    grid-template-columns: 1fr;
  }
}

label {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  font-weight: 600;
  color: var(--ff-text);
}

input:not(.ff-sr-only),
select {
  width: 100%;
  min-height: 40px;
  padding: 7px 10px;
  border: 1px solid var(--ff-border);
  border-radius: 9px;
  background: var(--ff-bg);
  color: var(--ff-text);
  font-size: 14px;
}

input.ff-sr-only {
  width: 1px;
  height: 1px;
  min-height: 0;
  padding: 0;
}

.ff-ws-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.ff-ws-toolbar h3 {
  margin: 0;
}

.ff-ws-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ff-import-label {
  position: relative;
  overflow: hidden;
  flex-direction: row;
  font-weight: 600;
  margin: 0;
}

.ff-ws-err {
  color: #B42318;
  background: #FEF3F2;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 13px;
  margin: 0;
}

.ff-ws-ok {
  color: #155E4B;
  background: #ECFDF5;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 13px;
  margin: 0;
}

.ff-ws-btn-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ff-ws-empty {
  padding: 28px 16px;
  text-align: center;
  color: var(--ff-text-muted);
  background: var(--ff-bg);
  border: 1px dashed var(--ff-border);
  border-radius: 12px;
}

.ff-ws-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ff-ws-item {
  border: 1px solid var(--ff-border);
  border-radius: 12px;
  padding: 14px;
  background: var(--ff-bg);
}

.ff-ws-item-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.ff-ws-item-top > div {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.ff-fav-btn {
  border: 1px solid var(--ff-border);
  background: var(--ff-surface);
  color: var(--ff-text);
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 12.5px;
  cursor: pointer;
}

.ff-ws-item-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  font-size: 13px;
  color: var(--ff-text-muted);
}

.ff-ws-item-notes {
  margin: 8px 0 0;
  font-size: 13px;
  color: var(--ff-text);
}

.ff-ws-item-actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}
</style>
