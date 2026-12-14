<script setup lang="ts">
import { computed } from 'vue';
import brands from '../../../../data/brands.json';
import stats from '../../../../data/stats.json';

const props = defineProps<{
  mode: 'monthly-entry' | 'matrix-coverage' | 'gsy-history';
}>();

const monthlyBars = computed(() => {
  return brands
    .filter((b) => b.isCommercial && b.minMonthlyPrice !== null)
    .slice(0, 12)
    .map((b) => ({ name: b.name, val: b.minMonthlyPrice as number }));
});

const maxMonthly = computed(() => Math.max(...monthlyBars.value.map((x) => x.val), 30));

const gsyHistoryPoints = [
  { region: '香港（文字记录）', latency: 22, speed: 529 },
  { region: '新加坡（文字记录）', latency: 46, speed: 387 },
  { region: '日本（文字记录）', latency: 57, speed: 135 },
  { region: '台湾（文字记录）', latency: 41, speed: 114 },
  { region: '美国（文字记录）', latency: 143, speed: 18 },
];

const coverageBars = [
  { label: '机场品牌档案', count: stats.rawArchiveCounts.brands },
  { label: '代理客户端', count: stats.rawArchiveCounts.clients },
  { label: '通用 AI 工具', count: stats.rawArchiveCounts.aiTools },
  { label: '免费资源', count: stats.rawArchiveCounts.resources },
  { label: 'AI 短剧工具', count: stats.rawArchiveCounts.shortDramaTools },
  { label: '实测证据图', count: stats.rawArchiveCounts.evidenceImages },
];
</script>

<template>
  <figure class="ff-dark-panel ff-chart-fig">
    <div class="ff-chart-top">
      <div>
        <span class="ff-badge ff-badge--dark">SVG 静态向量观测图表</span>
        <figcaption class="ff-chart-title">
          <template v-if="mode === 'monthly-entry'">商业精选品牌资料月付最低档对比（仅资料口径，非实时价格或性能排名）</template>
          <template v-else-if="mode === 'gsy-history'">光速云 2026-10-19 非晚高峰历史文字记录示意（非本站独立实测）</template>
          <template v-else>机场鸟全站导入实体与证据覆盖规模统计</template>
        </figcaption>
      </div>
      <span class="ff-chart-wm">机场鸟 · jichangn.homes</span>
    </div>

    <svg
      v-if="mode === 'monthly-entry'"
      viewBox="0 0 760 320"
      width="760"
      height="320"
      role="img"
      aria-label="商业精选品牌月付最低档资料价横向柱状图"
      class="ff-svg-chart"
    >
      <g v-for="(item, i) in monthlyBars" :key="item.name" :transform="`translate(0, ${14 + i * 25})`">
        <text x="115" y="16" text-anchor="end" fill="#CFE1F2" font-size="12.5">{{ item.name }}</text>
        <rect x="130" y="3" width="520" height="16" rx="4" fill="#1D2B42" />
        <rect x="130" y="3" :width="Math.max(12, Math.round((item.val / maxMonthly) * 500))" height="16" rx="4" :fill="item.name === '光速云' ? '#E7A86F' : '#78B9A5'" />
        <text :x="138 + Math.max(12, Math.round((item.val / maxMonthly) * 500))" y="15.5" fill="#FFFFFF" font-size="12" font-weight="600">{{ item.val }} 元/月起</text>
      </g>
    </svg>

    <svg
      v-else-if="mode === 'gsy-history'"
      viewBox="0 0 760 210"
      width="760"
      height="210"
      role="img"
      aria-label="光速云2026-10-19历史文字记录速度与延迟示意"
      class="ff-svg-chart"
    >
      <g v-for="(pt, i) in gsyHistoryPoints" :key="pt.region" :transform="`translate(0, ${20 + i * 36})`">
        <text x="145" y="18" text-anchor="end" fill="#CFE1F2" font-size="13">{{ pt.region }}</text>
        <rect x="160" y="4" width="440" height="18" rx="5" fill="#1D2B42" />
        <rect x="160" y="4" :width="Math.max(14, Math.round((pt.speed / 550) * 430))" height="18" rx="5" fill="#78B9A5" />
        <text x="612" y="18" fill="#E7A86F" font-size="12.5" font-weight="600">{{ pt.speed }} Mbps · {{ pt.latency }} ms</text>
      </g>
    </svg>

    <svg
      v-else
      viewBox="0 0 760 220"
      width="760"
      height="220"
      role="img"
      aria-label="机场鸟全站实体资料覆盖柱状图"
      class="ff-svg-chart"
    >
      <g v-for="(c, i) in coverageBars" :key="c.label" :transform="`translate(0, ${18 + i * 33})`">
        <text x="135" y="18" text-anchor="end" fill="#CFE1F2" font-size="13">{{ c.label }}</text>
        <rect x="150" y="4" width="510" height="18" rx="5" fill="#1D2B42" />
        <rect x="150" y="4" :width="Math.max(18, Math.round((c.count / 52) * 490))" height="18" rx="5" fill="#78B9A5" />
        <text :x="158 + Math.max(18, Math.round((c.count / 52) * 490))" y="17.5" fill="#FFFFFF" font-size="12.5" font-weight="700">{{ c.count }}</text>
      </g>
    </svg>
  </figure>
</template>

<style scoped>
.ff-chart-fig {
  margin: 22px 0;
}

.ff-chart-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.ff-chart-title {
  margin-top: 8px;
  font-size: 15px;
  font-weight: 700;
  color: #FFFFFF;
}

.ff-chart-wm {
  font-size: 12px;
  color: #78B9A5;
  font-weight: 700;
}

.ff-svg-chart {
  width: 100%;
  height: auto;
  display: block;
}
</style>
