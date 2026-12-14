<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useData } from 'vitepress';
import SiteHeader from './components/SiteHeader.vue';
import SiteFooter from './components/SiteFooter.vue';
import BreadcrumbBar from './components/BreadcrumbBar.vue';
import HomePage from './components/HomePage.vue';
import PrevNextNav from './components/PrevNextNav.vue';
import FeaturedBrand from './components/FeaturedBrand.vue';

const TOP_TOOL_MAP: Record<string, any> = {
  FeaturedBrand,
  SubscriptionWorkspace: defineAsyncComponent(() => import('./components/SubscriptionWorkspace.vue')),
  TrafficCalculator: defineAsyncComponent(() => import('./components/TrafficCalculator.vue')),
  BrandCompare: defineAsyncComponent(() => import('./components/BrandCompare.vue')),
  CompatibilityMatrix: defineAsyncComponent(() => import('./components/CompatibilityMatrix.vue')),
  DiagnosticFlow: defineAsyncComponent(() => import('./components/DiagnosticFlow.vue')),
  ShortDramaCost: defineAsyncComponent(() => import('./components/ShortDramaCost.vue')),
  EvidencePanel: defineAsyncComponent(() => import('./components/EvidencePanel.vue')),
  JourneyNavigator: defineAsyncComponent(() => import('./components/JourneyNavigator.vue')),
  EntityDirectory: defineAsyncComponent(() => import('./components/EntityDirectory.vue')),
  PriceHistoryChart: defineAsyncComponent(() => import('./components/PriceHistoryChart.vue')),
};

const { page, frontmatter } = useData();
const topToolComp = computed(() => {
  const name = frontmatter.value.topToolComponent;
  return name && TOP_TOOL_MAP[name] ? TOP_TOOL_MAP[name] : null;
});
const topToolProps = computed(() => frontmatter.value.topToolProps || {});

const isHome = computed(() => frontmatter.value.layout === 'home' || page.value.relativePath === 'index.md');
const is404 = computed(() => page.value.isNotFound || frontmatter.value.layout === 'not-found');
const isSearchPage = computed(() => page.value.relativePath === 'search/index.md');
const isFullWidth = computed(() => Boolean(frontmatter.value.fullWidth) || isHome.value);

const pagefindCategory = computed(() => {
  const rel = page.value.relativePath || '';
  if (rel.startsWith('brands/')) return '品牌评测';
  if (rel.startsWith('recommend/') || rel.startsWith('ranking/') || rel.startsWith('offers/')) return '机场推荐';
  if (rel.startsWith('pricing/') || rel.startsWith('compare/') || rel.startsWith('scenarios/')) return '套餐价格';
  if (rel.startsWith('journey/') || rel.startsWith('workspace/')) return '订阅指南';
  if (rel.startsWith('traffic/')) return '流量研究';
  if (rel.startsWith('clients/') || rel.startsWith('connect/')) return '客户端';
  if (rel.startsWith('observe/')) return '性能资料';
  if (rel.startsWith('diagnostics/') || rel.startsWith('backup/') || rel.startsWith('intel/')) return '故障诊断';
  if (rel.startsWith('network/') || rel.startsWith('knowledge/') || rel.startsWith('guides/')) return '网络技术';
  if (rel.startsWith('ai/short-drama/')) return 'AI短剧';
  if (rel.startsWith('ai/')) return 'AI工具';
  if (rel.startsWith('resources/')) return '免费资源';
  return '站点说明';
});

const tocHeaders = computed(() => {
  const raw = page.value.headers || [];
  const flat: any[] = [];
  const walk = (items: any[]) => {
    for (const h of items) {
      if (h.level === 2 || h.level === 3) flat.push(h);
      if (Array.isArray(h.children) && h.children.length > 0) {
        walk(h.children);
      }
    }
  };
  walk(raw);
  return flat;
});

const displayDate = computed(() => {
  const raw = frontmatter.value.dateModified || frontmatter.value.date || '2026-12-14';
  return String(raw).slice(0, 10);
});

const activeSlug = ref('');
let observer: IntersectionObserver | null = null;

function setupScrollSpy() {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  const headings = [...document.querySelectorAll('.ff-doc-body h2[id], .ff-doc-body h3[id]')];
  if (headings.length === 0) {
    activeSlug.value = '';
    return;
  }
  activeSlug.value = tocHeaders.value[0]?.slug || headings[0].id;
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        activeSlug.value = visible[0].target.id;
      }
    },
    { rootMargin: '-84px 0px -70% 0px', threshold: 0 }
  );
  for (const h of headings) observer.observe(h);
}

onMounted(() => {
  nextTick(setupScrollSpy);
});

watch(
  () => page.value.relativePath,
  () => {
    nextTick(setupScrollSpy);
  }
);

onBeforeUnmount(() => {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
});
</script>

<template>
  <div class="ff-shell">
    <a href="#main-content" class="ff-sr-only" data-pagefind-ignore="all">跳到正文</a>
    <SiteHeader />

    <main id="main-content" class="ff-main">
      <HomePage v-if="isHome" />

      <div v-else-if="is404" class="ff-container ff-not-found" data-pagefind-ignore="all">
        <div class="ff-card">
          <span class="ff-badge ff-badge--warm">HTTP 404</span>
          <h1>页面未找到</h1>
          <p>你访问的链接可能已迁移、更名或尚未收录。可以通过全站导航或站内搜索继续查找。</p>
          <div class="ff-nf-actions">
            <a href="/" class="ff-btn ff-btn--primary">返回机场鸟首页</a>
            <a href="/sitemap/" class="ff-btn ff-btn--secondary">浏览 HTML 网站地图</a>
            <a href="/brands/" class="ff-btn ff-btn--secondary">查看 34 家机场档案</a>
          </div>
        </div>
      </div>

      <article
        v-else
        class="ff-container ff-doc-layout"
        :data-pagefind-body="!isSearchPage ? '' : undefined"
        :data-pagefind-ignore="isSearchPage ? 'all' : undefined"
      >
        <span v-if="!isSearchPage" class="ff-sr-only" data-pagefind-filter="category">{{ pagefindCategory }}</span>
        <span v-if="!isSearchPage" class="ff-sr-only" data-pagefind-meta="category">{{ pagefindCategory }}</span>
        <BreadcrumbBar data-pagefind-ignore="all" />
        <header v-if="frontmatter.h1 || frontmatter.title" class="ff-doc-header">
          <div v-if="frontmatter.categoryLabel" class="ff-doc-cat">
            <span class="ff-badge ff-badge--primary">{{ frontmatter.categoryLabel }}</span>
            <span v-if="frontmatter.statusLabel" class="ff-badge ff-badge--soft">{{ frontmatter.statusLabel }}</span>
          </div>
          <h1>{{ frontmatter.h1 || frontmatter.title }}</h1>
          <div class="ff-doc-meta">
            <span>更新日期：{{ displayDate }}</span>
            <span v-if="frontmatter.sourceLabel">资料口径：{{ frontmatter.sourceLabel }}</span>
            <span>机场鸟 · jichangn.homes</span>
          </div>
        </header>

        <div
          v-if="topToolComp"
          class="ff-tool-top-slot"
          :data-pagefind-ignore="frontmatter.topToolComponent === 'SubscriptionWorkspace' ? 'all' : undefined"
        >
          <component :is="topToolComp" v-bind="topToolProps" />
        </div>

        <div class="ff-doc-grid" :class="{ 'ff-doc-grid--single': isFullWidth || tocHeaders.length === 0 }">
          <div class="ff-doc-main">
            <details v-if="!isFullWidth && tocHeaders.length > 0" class="ff-mobile-toc" data-pagefind-ignore="all">
              <summary>本页章节目录（{{ tocHeaders.length }} 个节 · 点击展开跳转）</summary>
              <ul class="ff-mobile-toc-list">
                <li v-for="h in tocHeaders" :key="`m-${h.slug}`" :style="{ paddingLeft: h.level === 3 ? '12px' : '0' }">
                  <a :href="`#${h.slug}`">{{ h.title }}</a>
                </li>
              </ul>
            </details>

            <div class="ff-doc-body">
              <Content />
            </div>

            <PrevNextNav v-if="!isSearchPage" />
          </div>

          <aside v-if="!isFullWidth && tocHeaders.length > 0" class="ff-toc-aside" aria-label="本页目录" data-pagefind-ignore="all">
            <p class="ff-toc-title">本页目录</p>
            <ul class="ff-toc-list">
              <li v-for="h in tocHeaders" :key="h.slug" :style="{ paddingLeft: h.level === 3 ? '12px' : '0' }">
                <a :href="`#${h.slug}`" :class="{ 'is-active': activeSlug === h.slug }">{{ h.title }}</a>
              </li>
            </ul>
          </aside>
        </div>
      </article>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.ff-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.ff-main {
  flex: 1;
}

.ff-doc-cat {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.ff-not-found {
  padding: 64px 24px;
  max-width: 720px;
}

.ff-not-found h1 {
  margin: 14px 0 10px;
}

.ff-nf-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
}
</style>
