<script setup lang="ts">
import { ref, computed } from 'vue';
import evidenceImages from '../../../../data/evidence-images.json';

const props = defineProps<{
  brandId?: string;
  title?: string;
}>();

const selectedBatch = ref('all');
const lightboxImg = ref<(typeof evidenceImages)[number] | null>(null);

const items = computed(() => {
  return evidenceImages.filter((img) => {
    if (props.brandId && img.brandId !== props.brandId) return false;
    if (selectedBatch.value !== 'all' && img.batchType !== selectedBatch.value) return false;
    return true;
  });
});
</script>

<template>
  <div class="ff-dark-panel ff-evidence-panel">
    <div class="ff-ev-head">
      <div>
        <span class="ff-badge ff-badge--dark">N-Observe · 深海研究视图</span>
        <h3>{{ title || '实测测速与流媒体 / AI 解锁原始截图档案' }}</h3>
        <p class="ff-ev-sub">
          全部截图均原样保留时间戳、工具版本、0B/KB异常节点与局限性声明，不作美化裁切，不以单次快照替代长期稳定性或受控横向排名。
        </p>
      </div>
      <div class="ff-ev-watermark">机场鸟 · jichangn.homes</div>
    </div>

    <div v-if="!brandId" class="ff-ev-filters">
      <button type="button" class="ff-ev-tab" :class="{ 'is-active': selectedBatch === 'all' }" @click="selectedBatch = 'all'">
        全部 24 张实测证据
      </button>
      <button type="button" class="ff-ev-tab" :class="{ 'is-active': selectedBatch === 'guangsuyun-miaoko-2026-08-19' }" @click="selectedBatch = 'guangsuyun-miaoko-2026-08-19'">
        光速云 MiaoKo 5张 (2026-08-19)
      </button>
      <button type="button" class="ff-ev-tab" :class="{ 'is-active': selectedBatch === 'speedtest-2026-08-11-manifest' }" @click="selectedBatch = 'speedtest-2026-08-11-manifest'">
        16品牌节点测速批次 (2026-08-11)
      </button>
      <button type="button" class="ff-ev-tab" :class="{ 'is-active': selectedBatch === 'speedtest-package-supplement' }" @click="selectedBatch = 'speedtest-package-supplement'">
        微风 / 无忧链接补充 (3张)
      </button>
    </div>

    <div class="ff-ev-grid">
      <article v-for="img in items" :key="img.id" class="ff-ev-card">
        <div class="ff-ev-meta-top">
          <strong>{{ img.brandName }}</strong>
          <span class="ff-badge ff-badge--dark">{{ img.dataStatusLabel }} · {{ img.reviewStatusLabel }}</span>
        </div>
        <div class="ff-ev-thumb-wrap">
          <img
            :src="img.webpUrl"
            :alt="img.alt"
            :width="img.width"
            :height="img.height"
            loading="lazy"
            class="ff-ev-img"
            @click="lightboxImg = img"
          />
        </div>
        <p class="ff-ev-caption">{{ img.caption }}</p>
        <div class="ff-ev-details">
          <span>采集日期：{{ img.testedDate }}</span>
          <span>图中协议：{{ img.protocolDisplayed }}</span>
        </div>
        <div class="ff-ev-actions">
          <button type="button" class="ff-btn ff-btn--secondary ff-btn--sm" @click="lightboxImg = img">
            放大查看截图
          </button>
          <a :href="img.rawUrl" target="_blank" rel="noopener noreferrer" class="ff-ev-raw-link">
            查看无损原图 ({{ img.width }}×{{ img.height }})
          </a>
        </div>
      </article>
    </div>

    <Teleport to="body">
      <div v-if="lightboxImg" class="ff-lightbox" role="dialog" aria-modal="true" aria-label="原始实测截图详情" @click.self="lightboxImg = null">
        <div class="ff-lightbox-inner">
          <div class="ff-lightbox-head">
            <strong>{{ lightboxImg.brandName }} · {{ lightboxImg.testedDate }} ({{ lightboxImg.protocolDisplayed }})</strong>
            <button type="button" class="ff-btn ff-btn--secondary ff-btn--sm" @click="lightboxImg = null">关闭</button>
          </div>
          <div class="ff-lightbox-img-wrap">
            <img :src="lightboxImg.rawUrl" :alt="lightboxImg.alt" :width="lightboxImg.width" :height="lightboxImg.height" />
          </div>
          <p class="ff-lightbox-cap">{{ lightboxImg.caption }}</p>
          <ul class="ff-lightbox-limits">
            <li v-for="lim in lightboxImg.limitations" :key="lim">{{ lim }}</li>
          </ul>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.ff-evidence-panel {
  margin: 24px 0;
}

.ff-ev-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 18px;
}

.ff-ev-head h3 {
  margin: 10px 0 6px;
  color: #FFFFFF;
}

.ff-ev-sub {
  margin: 0;
  color: #B4C6DE;
  font-size: 13.5px;
  max-width: 760px;
}

.ff-ev-watermark {
  font-size: 12.5px;
  font-weight: 700;
  color: #78B9A5;
  border: 1px solid #2B3B55;
  padding: 5px 12px;
  border-radius: 999px;
}

.ff-ev-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.ff-ev-tab {
  padding: 7px 13px;
  border-radius: 999px;
  border: 1px solid #2F4466;
  background: #162133;
  color: #C9D8EC;
  font-size: 13px;
  cursor: pointer;
}

.ff-ev-tab.is-active {
  background: #196F65;
  border-color: #78B9A5;
  color: #FFFFFF;
}

.ff-ev-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.ff-ev-card {
  background: var(--ff-chart-dark-card);
  border: 1px solid var(--ff-chart-dark-border);
  border-radius: 14px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ff-ev-meta-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  color: #FFFFFF;
}

.ff-ev-thumb-wrap {
  background: #0B111C;
  border-radius: 10px;
  overflow: hidden;
  max-height: 260px;
  display: flex;
  justify-content: center;
}

.ff-ev-img {
  width: 100%;
  height: 240px;
  object-fit: cover;
  object-position: top;
  cursor: zoom-in;
}

.ff-ev-caption {
  margin: 0;
  font-size: 12.5px;
  color: #D2DFEE;
  line-height: 1.55;
}

.ff-ev-details {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 12px;
  color: #96AECB;
}

.ff-ev-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: auto;
}

.ff-ev-raw-link {
  font-size: 12.5px;
  color: #78B9A5;
  text-decoration: underline;
}

.ff-lightbox {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(8, 13, 22, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.ff-lightbox-inner {
  width: 100%;
  max-width: 960px;
  max-height: 92vh;
  overflow-y: auto;
  background: #101827;
  color: #EEF6F3;
  border: 1px solid #2F4466;
  border-radius: 16px;
  padding: 18px;
}

.ff-lightbox-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.ff-lightbox-img-wrap {
  text-align: center;
  background: #090E17;
  border-radius: 10px;
  padding: 10px;
}

.ff-lightbox-img-wrap img {
  max-width: 100%;
  height: auto;
}

.ff-lightbox-cap {
  font-size: 13.5px;
  color: #DCE7F5;
  margin: 12px 0 8px;
}

.ff-lightbox-limits {
  margin: 0;
  padding-left: 18px;
  font-size: 12.5px;
  color: #A7BDD6;
}
</style>
