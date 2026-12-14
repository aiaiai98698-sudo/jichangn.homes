<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vitepress';
import SearchDialog from './SearchDialog.vue';

const route = useRoute();
const mobileMenuOpen = ref(false);
const searchOpen = ref(false);
const activeDropdown = ref<string | null>(null);

const navItems = [
  {
    label: '机场推荐',
    href: '/recommend/',
    children: [
      { label: '综合机场推荐', href: '/recommend/' },
      { label: '机场排行榜（客观口径）', href: '/ranking/' },
      { label: '优惠与注册入口', href: '/offers/' },
      { label: '备用网络研究', href: '/backup/' },
    ],
  },
  {
    label: '订阅指南',
    href: '/journey/',
    children: [
      { label: '全生命周期使用旅程', href: '/journey/' },
      { label: '新手入门与购买前检查', href: '/journey/getting-started/' },
      { label: '选型与套餐预算', href: '/journey/choosing/' },
      { label: '日常使用（倍率/TUN/DNS）', href: '/journey/daily-use/' },
      { label: '续费前检查与迁移', href: '/journey/renewal/' },
    ],
  },
  {
    label: '品牌评测',
    href: '/brands/',
    children: [
      { label: '全品牌 34 家数据库', href: '/brands/' },
      { label: '光速云旗舰深度评测', href: '/brands/guangsuyun/' },
      { label: '品牌与套餐横向比较', href: '/compare/' },
      { label: '应用场景研究', href: '/scenarios/' },
    ],
  },
  {
    label: '流量与价格',
    href: '/traffic/',
    children: [
      { label: '流量与消费研究总览', href: '/traffic/' },
      { label: '流量预算计算器', href: '/traffic/calculator/' },
      { label: '多设备流量规划', href: '/traffic/multi-device/' },
      { label: '套餐价格数据库（231条）', href: '/pricing/' },
      { label: '一次性流量包研究', href: '/pricing/one-time/' },
    ],
  },
  {
    label: '客户端',
    href: '/clients/',
    children: [
      { label: '28款代理客户端大全', href: '/clients/' },
      { label: '设备连接准备清单', href: '/connect/' },
      { label: 'Windows / macOS', href: '/clients/windows/' },
      { label: 'Android / iOS', href: '/clients/ios/' },
      { label: 'Linux / OpenWrt', href: '/clients/openwrt/' },
    ],
  },
  {
    label: '网络百科',
    href: '/knowledge/',
    children: [
      { label: '网络百科枢纽', href: '/knowledge/' },
      { label: '线路与协议技术百科', href: '/network/' },
      { label: '性能观测与 24 张实测图', href: '/observe/' },
      { label: '故障诊断与检查流程', href: '/diagnostics/' },
      { label: '风险情报与避坑指南', href: '/intel/' },
    ],
  },
  {
    label: 'AI与资源',
    href: '/ai/',
    children: [
      { label: '45款 AI 工具知识库', href: '/ai/' },
      { label: 'AI 工具网络边界指南', href: '/ai/network-guide/' },
      { label: 'AI 短剧与漫剧制作专题', href: '/ai/short-drama/' },
      { label: 'AI 短剧成本计算器', href: '/ai/short-drama/cost/' },
      { label: '48份免费资源分享中心', href: '/resources/' },
    ],
  },
  {
    label: '我的订阅',
    href: '/workspace/',
    children: [],
  },
];

function isActive(href: string) {
  if (href === '/') return route.path === '/';
  return route.path.startsWith(href);
}

function handleKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    searchOpen.value = true;
  } else if (e.key === 'Escape') {
    activeDropdown.value = null;
    mobileMenuOpen.value = false;
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <header class="ff-header" data-pagefind-ignore="all">
    <div class="ff-container ff-header-inner">
      <a href="/" class="ff-logo-link" aria-label="机场鸟首页">
        <img
          src="/brand/logo.svg"
          alt="机场鸟"
          width="176"
          height="42"
          class="ff-logo-desktop"
        />
        <img
          src="/brand/logo-mobile.svg"
          alt="机场鸟"
          width="124"
          height="38"
          class="ff-logo-mobile"
        />
      </a>

      <nav class="ff-desktop-nav" aria-label="主导航">
        <div
          v-for="item in navItems"
          :key="item.href"
          class="ff-nav-group"
          @mouseenter="item.children.length ? (activeDropdown = item.href) : null"
          @mouseleave="activeDropdown = null"
        >
          <a
            :href="item.href"
            class="ff-nav-link"
            :class="{ 'is-active': isActive(item.href), 'is-workspace': item.href === '/workspace/' }"
          >
            {{ item.label }}
            <span v-if="item.children.length" class="ff-caret" aria-hidden="true">▾</span>
          </a>
          <div v-if="item.children.length && activeDropdown === item.href" class="ff-dropdown">
            <a
              v-for="sub in item.children"
              :key="sub.href"
              :href="sub.href"
              class="ff-dropdown-link"
              @click="activeDropdown = null"
            >
              {{ sub.label }}
            </a>
          </div>
        </div>
      </nav>

      <div class="ff-header-actions">
        <button
          type="button"
          class="ff-search-trigger"
          aria-label="打开站内搜索"
          @click="searchOpen = true"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span class="ff-search-label">搜索</span>
          <kbd class="ff-kbd">⌘K</kbd>
        </button>

        <button
          type="button"
          class="ff-mobile-toggle"
          :aria-expanded="mobileMenuOpen"
          aria-label="打开导航菜单"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileMenuOpen" class="ff-mobile-drawer">
      <div class="ff-container ff-mobile-drawer-inner">
        <div v-for="item in navItems" :key="item.href" class="ff-mobile-group">
          <a
            :href="item.href"
            class="ff-mobile-parent"
            :class="{ 'is-active': isActive(item.href) }"
            @click="mobileMenuOpen = false"
          >
            {{ item.label }}
          </a>
          <div v-if="item.children.length" class="ff-mobile-children">
            <a
              v-for="sub in item.children"
              :key="sub.href"
              :href="sub.href"
              class="ff-mobile-child"
              @click="mobileMenuOpen = false"
            >
              {{ sub.label }}
            </a>
          </div>
        </div>
      </div>
    </div>

    <SearchDialog :open="searchOpen" @close="searchOpen = false" />
  </header>
</template>

<style scoped>
.ff-header {
  position: sticky;
  top: 0;
  z-index: 60;
  background: rgba(252, 253, 251, 0.94);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--ff-border);
}

.ff-header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-height: var(--ff-header-height);
}

.ff-logo-link {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.ff-logo-mobile {
  display: none;
}

@media (max-width: 1120px) {
  .ff-logo-desktop {
    display: none;
  }
  .ff-logo-mobile {
    display: block;
  }
}

.ff-desktop-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

@media (max-width: 1023px) {
  .ff-desktop-nav {
    display: none;
  }
}

.ff-nav-group {
  position: relative;
}

.ff-nav-link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 8px 11px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--ff-text);
  white-space: nowrap;
}

.ff-nav-link:hover,
.ff-nav-link.is-active {
  background: var(--ff-soft-green);
  color: var(--ff-primary);
}

.ff-nav-link.is-workspace {
  background: var(--ff-soft-cyan);
  color: var(--ff-primary);
}

.ff-caret {
  font-size: 11px;
  opacity: 0.65;
}

.ff-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 210px;
  padding: 8px;
  background: var(--ff-surface);
  border: 1px solid var(--ff-border);
  border-radius: 14px;
  box-shadow: var(--ff-shadow-md);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ff-dropdown-link {
  padding: 8px 12px;
  border-radius: 9px;
  font-size: 13.5px;
  color: var(--ff-text);
}

.ff-dropdown-link:hover {
  background: var(--ff-soft-green);
  color: var(--ff-primary);
}

.ff-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ff-search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 40px;
  padding: 6px 12px;
  border-radius: 11px;
  border: 1px solid var(--ff-border);
  background: var(--ff-surface);
  color: var(--ff-text-muted);
  font-size: 13.5px;
  cursor: pointer;
}

.ff-search-trigger:hover {
  border-color: var(--ff-mint);
  color: var(--ff-primary);
}

.ff-kbd {
  font-family: var(--ff-font-mono);
  font-size: 11px;
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--ff-soft-green);
  border: 1px solid var(--ff-border);
}

@media (max-width: 640px) {
  .ff-kbd,
  .ff-search-label {
    display: none;
  }
  .ff-search-trigger {
    padding: 8px 10px;
  }
}

.ff-mobile-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  border: 1px solid var(--ff-border);
  background: var(--ff-surface);
  color: var(--ff-text);
  cursor: pointer;
}

@media (max-width: 1023px) {
  .ff-mobile-toggle {
    display: inline-flex;
  }
}

.ff-mobile-drawer {
  border-top: 1px solid var(--ff-border);
  background: var(--ff-surface);
  max-height: calc(100vh - var(--ff-header-height));
  overflow-y: auto;
  padding: 16px 0 28px;
}

.ff-mobile-drawer-inner {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ff-mobile-parent {
  display: block;
  font-size: 16px;
  font-weight: 700;
  color: var(--ff-text);
  padding: 6px 0;
}

.ff-mobile-parent.is-active {
  color: var(--ff-primary);
}

.ff-mobile-children {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 4px;
}

.ff-mobile-child {
  font-size: 13px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--ff-soft-green);
  border: 1px solid var(--ff-border);
  color: var(--ff-text-muted);
}
</style>
