<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';

const { page } = useData();

const SEGMENT_LABELS: Record<string, string> = {
  recommend: '机场推荐',
  ranking: '机场排行榜',
  journey: '订阅使用旅程',
  brands: '品牌深度评测',
  pricing: '套餐价格库',
  traffic: '流量与消费研究',
  workspace: '我的订阅工作台',
  clients: '代理客户端',
  connect: '设备连接准备',
  knowledge: '网络百科',
  network: '线路协议百科',
  observe: '性能观测与证据',
  compare: '品牌与套餐对比',
  backup: '备用网络研究',
  diagnostics: '故障诊断',
  intel: '风险情报',
  ai: 'AI工具知识库',
  'short-drama': 'AI短剧与漫剧',
  resources: '免费资源中心',
  offers: '优惠与注册入口',
  guides: '实用教程',
  scenarios: '应用场景',
  about: '关于我们',
  methodology: '研究方法',
  'editorial-policy': '编辑原则',
  disclosure: '商业推广说明',
  privacy: '隐私政策',
  terms: '服务条款',
  disclaimer: '免责声明',
  corrections: '内容纠错',
  changelog: '更新记录',
  contact: '联系方式',
  sitemap: '网站地图',
  search: '站内搜索',
  'getting-started': '认识机场',
  choosing: '选择机场',
  'device-setup': '设备准备',
  'daily-use': '日常使用',
  management: '订阅与流量管理',
  troubleshooting: '故障与维护',
  renewal: '续费与调整',
  calculator: '流量预算计算器',
  budget: '月度流量预算',
  multiplier: '流量倍率解析',
  'multi-device': '多设备流量',
  history: '历史价格档案',
  'one-time': '一次性流量研究',
  cost: '短剧成本计算',
  workflow: '工作流与故障质检',
  rights: '版权与商用边界',
  'network-guide': 'AI网络连接条件',
  windows: 'Windows客户端',
  macos: 'macOS客户端',
  android: 'Android客户端',
  ios: 'iOS客户端',
  linux: 'Linux客户端',
  openwrt: 'OpenWrt客户端',
};

const crumbs = computed(() => {
  const rel = page.value.relativePath.replace(/\.md$/, '').replace(/\/?index$/, '');
  const parts = rel ? rel.split('/').filter(Boolean) : [];
  const list = [{ label: '首页', href: '/' }];
  let acc = '';
  parts.forEach((seg, idx) => {
    acc += `/${seg}`;
    const isLast = idx === parts.length - 1;
    const label = isLast && page.value.frontmatter?.shortTitle
      ? String(page.value.frontmatter.shortTitle)
      : SEGMENT_LABELS[seg] || page.value.frontmatter?.brandName || page.value.title || seg;
    list.push({ label, href: `${acc}/` });
  });
  return list;
});
</script>

<template>
  <nav v-if="crumbs.length > 1" class="ff-breadcrumb" aria-label="面包屑导航">
    <ol>
      <li v-for="(c, idx) in crumbs" :key="c.href">
        <a v-if="idx < crumbs.length - 1" :href="c.href">{{ c.label }}</a>
        <span v-else aria-current="page">{{ c.label }}</span>
        <span v-if="idx < crumbs.length - 1" class="sep" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.ff-breadcrumb ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 13px;
  color: var(--ff-text-muted);
}

.ff-breadcrumb li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.ff-breadcrumb a {
  color: var(--ff-text-muted);
}

.ff-breadcrumb a:hover {
  color: var(--ff-primary);
}

.sep {
  opacity: 0.45;
}
</style>
