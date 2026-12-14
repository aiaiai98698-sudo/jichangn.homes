<script setup lang="ts">
import { ref, watch, onMounted, nextTick } from 'vue';

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ (e: 'close'): void }>();

const query = ref('');
const activeCategory = ref('全部');
const results = ref<Array<{ url: string; title: string; excerpt: string; category: string }>>([]);
const loading = ref(false);
const errorMsg = ref('');
const inputRef = ref<HTMLInputElement | null>(null);
let pagefindApi: any = null;

const categories = [
  '全部',
  '机场推荐',
  '品牌评测',
  '套餐价格',
  '订阅指南',
  '流量研究',
  '客户端',
  '网络技术',
  '性能资料',
  '故障诊断',
  'AI工具',
  'AI短剧',
  '免费资源',
];

function classifyUrl(url: string): string {
  if (url.startsWith('/brands/')) return '品牌评测';
  if (url.startsWith('/recommend/') || url.startsWith('/ranking/') || url.startsWith('/offers/')) return '机场推荐';
  if (url.startsWith('/pricing/') || url.startsWith('/compare/')) return '套餐价格';
  if (url.startsWith('/journey/') || url.startsWith('/workspace/')) return '订阅指南';
  if (url.startsWith('/traffic/')) return '流量研究';
  if (url.startsWith('/clients/') || url.startsWith('/connect/')) return '客户端';
  if (url.startsWith('/observe/')) return '性能资料';
  if (url.startsWith('/diagnostics/') || url.startsWith('/backup/') || url.startsWith('/intel/')) return '故障诊断';
  if (url.startsWith('/network/') || url.startsWith('/knowledge/')) return '网络技术';
  if (url.startsWith('/ai/short-drama/')) return 'AI短剧';
  if (url.startsWith('/ai/')) return 'AI工具';
  if (url.startsWith('/resources/')) return '免费资源';
  return '品牌评测';
}

async function ensurePagefind() {
  if (pagefindApi) return pagefindApi;
  try {
    const pfUrl = '/pagefind/pagefind.js';
    pagefindApi = await import(/* @vite-ignore */ pfUrl);
    if (pagefindApi?.init) await pagefindApi.init();
    return pagefindApi;
  } catch {
    errorMsg.value = '站内全文搜索索引仅在静态构建（npm run build / preview）后可用。';
    return null;
  }
}

const categoryCounts = ref<Record<string, number>>({});

async function runSearch() {
  const q = query.value.trim();
  if (!q) {
    results.value = [];
    categoryCounts.value = {};
    return;
  }
  loading.value = true;
  errorMsg.value = '';
  const pf = await ensurePagefind();
  if (!pf) {
    loading.value = false;
    return;
  }
  try {
    const searchOpts = activeCategory.value === '全部' ? {} : { filters: { category: activeCategory.value } };
    const searchRes = await pf.search(q, searchOpts);
    const catFilterMap = searchRes.filters?.category || searchRes.totalFilters?.category;
    if (activeCategory.value === '全部' && catFilterMap) {
      categoryCounts.value = catFilterMap;
    }
    const items = await Promise.all(
      (searchRes.results || []).slice(0, 36).map(async (r: any) => {
        const d = await r.data();
        return {
          url: d.url,
          title: d.meta?.title || d.url,
          excerpt: d.excerpt || '',
          category: d.meta?.category || classifyUrl(d.url),
        };
      })
    );
    results.value = items;
  } catch {
    errorMsg.value = '搜索执行异常，请稍后重试或前往 /sitemap/ 浏览全站目录。';
  } finally {
    loading.value = false;
  }
}

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick();
      inputRef.value?.focus();
    }
  }
);

watch(activeCategory, () => {
  if (query.value.trim()) {
    runSearch();
  }
});

let debounceTimer: any = null;
watch(query, () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(runSearch, 180);
});

const filteredResults = () => {
  if (activeCategory.value === '全部') return results.value;
  return results.value.filter((r) => r.category === activeCategory.value);
};

onMounted(() => {
  if (props.open) inputRef.value?.focus();
});
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="ff-search-backdrop" role="dialog" aria-modal="true" aria-label="站内全文搜索" @click.self="emit('close')">
      <div class="ff-search-panel">
        <div class="ff-search-top">
          <input
            ref="inputRef"
            v-model="query"
            type="search"
            class="ff-search-input"
            placeholder="搜索品牌（光速云/Roxi）、套餐（247GB/99元年付）、客户端（Clash/Shadowrocket）、协议或问题…"
            @keydown.escape="emit('close')"
          />
          <button type="button" class="ff-btn ff-btn--secondary ff-btn--sm" aria-label="关闭搜索弹窗" @click="emit('close')">
            关闭
          </button>
        </div>

        <div class="ff-search-cats" role="tablist" aria-label="搜索结果分类筛选">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="ff-cat-pill"
            :class="{ 'is-active': activeCategory === cat }"
            @click="activeCategory = cat"
          >
            {{ cat }}<span v-if="cat !== '全部' && categoryCounts[cat]"> ({{ categoryCounts[cat] }})</span>
          </button>
        </div>

        <p class="ff-search-notice">
          本站静态全文搜索（Pagefind 中文索引）；个人本地订阅工作台记录仅存浏览器本地，绝不进入站内搜索索引 ·
          <a href="/search/" @click="emit('close')">独立搜索说明页</a>
        </p>

        <div class="ff-search-body">
          <div v-if="loading" class="ff-search-state">正在检索全站知识库…</div>
          <div v-else-if="errorMsg" class="ff-search-state">{{ errorMsg }}</div>
          <div v-else-if="!query.trim()" class="ff-search-tips">
            <span>推荐检索词：</span>
            <button v-for="tip in ['光速云', '247GB', '99元年付', 'Clash', 'Shadowrocket', 'IEPL', '节点超时', 'AI短剧']" :key="tip" type="button" class="ff-tip-btn" @click="query = tip">
              {{ tip }}
            </button>
          </div>
          <div v-else-if="filteredResults().length === 0" class="ff-search-state">
            当前分类下未匹配到“{{ query }}”，请切换“全部”分类或前往 <a href="/sitemap/" @click="emit('close')">HTML 网站地图</a> 查阅。
          </div>
          <ul v-else class="ff-search-list">
            <li v-for="item in filteredResults()" :key="item.url" class="ff-search-item">
              <a :href="item.url" class="ff-search-link" @click="emit('close')">
                <div class="ff-search-item-head">
                  <strong>{{ item.title }}</strong>
                  <span class="ff-badge ff-badge--soft">{{ item.category }}</span>
                </div>
                <p class="ff-search-excerpt" v-html="item.excerpt"></p>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.ff-search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(16, 24, 39, 0.56);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 5vh 16px;
}

.ff-search-panel {
  width: 100%;
  max-width: 780px;
  max-height: 86vh;
  background: var(--ff-surface);
  border: 1px solid var(--ff-border);
  border-radius: 18px;
  box-shadow: 0 24px 60px rgba(16, 24, 39, 0.22);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.ff-search-top {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--ff-border);
}

.ff-search-input {
  flex: 1;
  min-width: 0;
  height: 44px;
  padding: 8px 14px;
  font-size: 15px;
  border: 1px solid var(--ff-border);
  border-radius: 11px;
  background: var(--ff-bg);
  color: var(--ff-text);
}

.ff-search-cats {
  flex-shrink: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--ff-border);
  background: var(--ff-soft-green);
}

@media (max-width: 639px) {
  .ff-search-cats {
    flex-wrap: nowrap;
    overflow-x: auto;
  }
}

.ff-cat-pill {
  flex-shrink: 0;
  padding: 6px 11px;
  min-height: 30px;
  border-radius: 999px;
  border: 1px solid var(--ff-border);
  background: var(--ff-surface);
  color: var(--ff-text-muted);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}

.ff-cat-pill.is-active {
  background: var(--ff-primary);
  color: #FFFFFF;
  border-color: var(--ff-primary);
}

.ff-search-notice {
  flex-shrink: 0;
  margin: 0;
  padding: 8px 16px;
  font-size: 12px;
  color: var(--ff-text-muted);
  background: #F8FBF9;
  border-bottom: 1px solid var(--ff-border);
}

.ff-search-body {
  padding: 14px 16px 20px;
  overflow-y: auto;
  flex: 1;
  min-height: 0;
}

.ff-search-state,
.ff-search-tips {
  padding: 18px 8px;
  font-size: 14px;
  color: var(--ff-text-muted);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ff-tip-btn {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--ff-border);
  background: var(--ff-soft-green);
  color: var(--ff-primary);
  font-size: 13px;
  cursor: pointer;
}

.ff-search-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ff-search-link {
  display: block;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--ff-border);
  background: var(--ff-bg);
}

.ff-search-link:hover {
  border-color: var(--ff-mint);
  background: var(--ff-soft-green);
}

.ff-search-item-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  color: var(--ff-text);
  margin-bottom: 4px;
}

.ff-search-excerpt {
  margin: 0;
  font-size: 13px;
  color: var(--ff-text-muted);
  line-height: 1.55;
}

.ff-search-excerpt :deep(mark) {
  background: #FCE5CE;
  color: #21423E;
  padding: 0 2px;
  border-radius: 3px;
}

@media (max-width: 640px) {
  .ff-search-backdrop {
    padding: 0;
  }
  .ff-search-panel {
    max-height: 100vh;
    height: 100vh;
    border-radius: 0;
  }
}
</style>
