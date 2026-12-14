<script setup lang="ts">
import { ref, computed } from 'vue';
import aiTools from '../../../../data/ai-tools.json';
import resources from '../../../../data/resources.json';
import shortDramaTools from '../../../../data/short-drama-tools.json';

const props = defineProps<{
  mode: 'ai' | 'resources' | 'short-drama';
}>();

const selectedCat = ref('全部');
const query = ref('');

const dataset = computed(() => {
  if (props.mode === 'ai') {
    return aiTools.map((x) => ({
      id: x.entityId,
      name: x.name,
      category: x.category,
      meta: `${x.provider} · ${x.status}`,
      desc: x.answerFirst,
      limits: x.limits,
      url: x.entryUrl,
      badge: x.code,
    }));
  }
  if (props.mode === 'resources') {
    return resources.map((x) => ({
      id: x.entityId,
      name: x.name,
      category: x.category,
      meta: `${x.provider} · ${x.platform}`,
      desc: x.answerFirst,
      limits: x.limits,
      url: x.officialUrl,
      badge: x.freeType,
    }));
  }
  return shortDramaTools.map((x) => ({
    id: x.shortDramaId,
    name: x.name,
    category: x.shortDramaRole,
    meta: `${x.productType}${x.reusedPrimary ? ` · 复用主实体 ${x.canonicalEntityId}` : ''}`,
    desc: x.coreFocus,
    limits: x.limits,
    url: x.officialUrl,
    badge: x.code,
  }));
});

const categories = computed(() => {
  const set = new Set(dataset.value.map((d) => d.category).filter(Boolean));
  return ['全部', ...Array.from(set)];
});

const filtered = computed(() => {
  return dataset.value.filter((item) => {
    if (selectedCat.value !== '全部' && item.category !== selectedCat.value) return false;
    if (query.value.trim()) {
      const q = query.value.trim().toLowerCase();
      if (!`${item.name} ${item.category} ${item.desc} ${item.meta}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });
});
</script>

<template>
  <div class="ff-dir-wrap">
    <div class="ff-dir-controls">
      <div class="ff-dir-cats">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="ff-pill"
          :class="{ 'is-active': selectedCat === cat }"
          @click="selectedCat = cat"
        >
          {{ cat }}
        </button>
      </div>
      <input v-model="query" type="search" class="ff-dir-search" placeholder="输入工具或资源名称筛选…" aria-label="筛选目录" />
    </div>

    <p class="ff-dir-count">当前显示 {{ filtered.length }} / {{ dataset.length }} 条实录档案：</p>

    <div class="ff-dir-grid">
      <article v-for="item in filtered" :key="item.id" :id="item.id" class="ff-card ff-dir-card">
        <div class="ff-dir-top">
          <span class="ff-badge ff-badge--primary">{{ item.category }}</span>
          <span class="ff-badge ff-badge--soft">{{ item.badge }}</span>
        </div>
        <h3>{{ item.name }}</h3>
        <p class="ff-dir-meta">{{ item.meta }}</p>
        <p class="ff-dir-desc">{{ item.desc }}</p>
        <p class="ff-dir-limit"><strong>使用边界：</strong>{{ item.limits || '请以官方现行条款与授权范围为基准。' }}</p>
        <a v-if="item.url && item.url.startsWith('http')" :href="item.url" target="_blank" rel="noopener noreferrer" class="ff-dir-link">
          官方参考入口 →
        </a>
      </article>
    </div>
  </div>
</template>

<style scoped>
.ff-dir-wrap {
  margin: 20px 0;
}

.ff-dir-controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 12px;
}

.ff-dir-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.ff-pill {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--ff-border);
  background: var(--ff-surface);
  color: var(--ff-text);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.ff-pill.is-active {
  background: var(--ff-primary);
  color: #FFFFFF;
  border-color: var(--ff-primary);
}

.ff-dir-search {
  max-width: 360px;
  min-height: 40px;
  padding: 6px 12px;
  border: 1px solid var(--ff-border);
  border-radius: 10px;
  background: var(--ff-surface);
  color: var(--ff-text);
}

.ff-dir-count {
  font-size: 13px;
  color: var(--ff-text-muted);
  margin: 0 0 14px;
}

.ff-dir-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}

.ff-dir-card {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ff-dir-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px;
}

.ff-dir-card h3 {
  margin: 4px 0 0;
  font-size: 1.08rem;
}

.ff-dir-meta {
  margin: 0;
  font-size: 12px;
  color: var(--ff-text-muted);
}

.ff-dir-desc,
.ff-dir-limit {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
}

.ff-dir-limit {
  color: var(--ff-text-muted);
}

.ff-dir-link {
  margin-top: auto;
  font-size: 13px;
  font-weight: 600;
}
</style>
