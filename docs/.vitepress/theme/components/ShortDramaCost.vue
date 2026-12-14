<script setup lang="ts">
import { ref, computed } from 'vue';
import { calculateShortDramaCost } from '../utils/calculators';

const episodes = ref(12);
const secondsPerEpisode = ref(60);
const reworkFactor = ref(2.5);
const rateUnknown = ref(false);
const costPerSecond = ref<number | null>(0.45);
const membershipAllocated = ref(140);
const materialCost = ref(0);
const voiceCost = ref(60);
const laborCost = ref(0);
const otherCost = ref(0);

const result = computed(() =>
  calculateShortDramaCost({
    episodes: episodes.value,
    secondsPerEpisode: secondsPerEpisode.value,
    reworkFactor: reworkFactor.value,
    costPerSecond: rateUnknown.value ? null : costPerSecond.value,
    membershipAllocated: membershipAllocated.value,
    materialCost: materialCost.value,
    voiceCost: voiceCost.value,
    laborCost: laborCost.value,
    otherCost: otherCost.value,
  })
);
</script>

<template>
  <div class="ff-card ff-sd-cost">
    <div class="ff-sd-head">
      <h3>AI 短剧与漫剧制作成本测算模型（透明公式 · 非官方报价）</h3>
      <span class="ff-badge ff-badge--primary">N-Creator · 成本核算</span>
    </div>
    <p class="ff-muted">
      公式：<code>预计生成总时长 = 集数 × 每集秒数 × 返工系数</code>，<code>生成费用 = 预计生成总时长 × 每秒费用</code>。会员分摊与按秒/积分计费请勿重复计入，积分与人民币金额亦不得直接混算；若未知工具当前每秒单价，请勾选“单价未知”自行填写核实报价。
    </p>

    <div class="ff-sd-grid">
      <label>
        计划制作集数 (集)
        <input v-model.number="episodes" type="number" min="1" step="1" />
      </label>
      <label>
        每集成片时长 (秒)
        <input v-model.number="secondsPerEpisode" type="number" min="1" step="5" />
      </label>
      <label>
        生成与返工系数 (≥ 1.0)
        <input v-model.number="reworkFactor" type="number" min="1" step="0.1" />
      </label>
      <label>
        单秒生成费 (元/秒，自填参考)
        <input v-model.number="costPerSecond" type="number" min="0" step="0.05" :disabled="rateUnknown" />
      </label>
      <label class="ff-check-row">
        <input v-model="rateUnknown" type="checkbox" />
        <span>当前每秒费率未知（仅统计生成总时长）</span>
      </label>
      <label>
        工具会员分摊 (元，未重复计入部分)
        <input v-model.number="membershipAllocated" type="number" min="0" step="10" />
      </label>
      <label>
        配音 / 音频工具费 (元)
        <input v-model.number="voiceCost" type="number" min="0" step="10" />
      </label>
      <label>
        正版素材 / 字体 / 音乐授权 (元)
        <input v-model.number="materialCost" type="number" min="0" step="10" />
      </label>
      <label>
        人工剪辑与编剧工时费 (元)
        <input v-model.number="laborCost" type="number" min="0" step="50" />
      </label>
      <label>
        其他合规支出 (元)
        <input v-model.number="otherCost" type="number" min="0" step="10" />
      </label>
    </div>

    <div class="ff-sd-results">
      <div class="ff-res-box">
        <span>预计需生成总时长</span>
        <strong>{{ result.totalGeneratedSeconds }} 秒</strong>
      </div>
      <div class="ff-res-box">
        <span>视频生成费用估算</span>
        <strong>{{ result.generationCost !== null ? `${result.generationCost} 元` : '单价未知（待填）' }}</strong>
      </div>
      <div class="ff-res-box">
        <span>总成本（含未重复附加项）</span>
        <strong>{{ result.totalCost !== null ? `${result.totalCost} 元` : `至少 ${result.extraCosts} 元（不含视频生成费）` }}</strong>
      </div>
      <div class="ff-res-box">
        <span>单集平均成本</span>
        <strong>{{ result.perEpisodeCost !== null ? `${result.perEpisodeCost} 元/集` : '待填写单价' }}</strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ff-sd-cost {
  margin: 20px 0;
}

.ff-sd-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.ff-sd-head h3 {
  margin: 0 0 6px;
}

.ff-muted {
  font-size: 13px;
  color: var(--ff-text-muted);
  margin: 0 0 14px;
}

.ff-sd-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 768px) {
  .ff-sd-grid {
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

input[type='number'] {
  min-height: 40px;
  padding: 6px 10px;
  border: 1px solid var(--ff-border);
  border-radius: 9px;
  background: var(--ff-bg);
  color: var(--ff-text);
}

.ff-check-row {
  flex-direction: row;
  align-items: center;
  gap: 8px;
  padding-top: 22px;
}

.ff-sd-results {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;
}

@media (max-width: 768px) {
  .ff-sd-results {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 460px) {
  .ff-sd-results {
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
</style>
