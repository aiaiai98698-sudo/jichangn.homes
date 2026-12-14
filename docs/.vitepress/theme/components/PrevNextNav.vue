<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import brands from '../../../../data/brands.json';

interface NavLink {
  url: string;
  label: string;
}

interface SequenceGroup {
  hubUrl: string;
  hubLabel: string;
  items: NavLink[];
}

const SEQUENCE_GROUPS: SequenceGroup[] = [
  {
    hubUrl: '/journey/',
    hubLabel: '订阅指南总览',
    items: [
      { url: '/journey/', label: 'N-Journey 7 阶段全生命周期总览' },
      { url: '/journey/getting-started/', label: '第 1 阶段：认识机场与计费基础' },
      { url: '/journey/choosing/', label: '第 2 阶段：品牌对比与套餐选型' },
      { url: '/journey/device-setup/', label: '第 3 阶段：六大设备与客户端准备' },
      { url: '/journey/daily-use/', label: '第 4 阶段：日常分流、TUN 与 DNS' },
      { url: '/journey/management/', label: '第 5 阶段：剩余流量与本地账本管理' },
      { url: '/journey/troubleshooting/', label: '第 6 阶段：常见故障隔离与应急处理' },
      { url: '/journey/renewal/', label: '第 7 阶段：到期前审计、续费与迁移' },
    ],
  },
  {
    hubUrl: '/traffic/',
    hubLabel: '流量与价格研究',
    items: [
      { url: '/traffic/', label: 'N-Traffic 流量与消费研究枢纽' },
      { url: '/traffic/calculator/', label: '流量预算与单位成本计算器' },
      { url: '/traffic/budget/', label: '月度流量预算与超支警戒模板' },
      { url: '/traffic/multiplier/', label: '节点倍率实测与规则剔除指南' },
      { url: '/traffic/multi-device/', label: '多设备并发流量折算与隔离规划' },
      { url: '/pricing/', label: '全站 231 条原始套餐价格数据库' },
      { url: '/pricing/history/', label: '基线历史价格档案与暗涨识别' },
      { url: '/pricing/one-time/', label: '一次性不限时流量盈亏专题研究' },
    ],
  },
  {
    hubUrl: '/clients/',
    hubLabel: '客户端与兼容中心',
    items: [
      { url: '/clients/', label: '28 款合规代理客户端全景大厅' },
      { url: '/connect/', label: '六大操作系统设备连接准备清单' },
      { url: '/clients/windows/', label: 'Windows 桌面代理客户端选型指南' },
      { url: '/clients/macos/', label: 'macOS（Intel / Apple Silicon）客户端' },
      { url: '/clients/android/', label: 'Android 安卓端兼容与防杀后台指南' },
      { url: '/clients/ios/', label: 'iOS / iPadOS 客户端与买软须知' },
      { url: '/clients/linux/', label: 'Linux 桌面与命令行环境适配' },
      { url: '/clients/openwrt/', label: 'OpenWrt 旁路由 / 主路由插件专题' },
    ],
  },
  {
    hubUrl: '/recommend/',
    hubLabel: '推荐与商业发现',
    items: [
      { url: '/recommend/', label: '中文机场推荐与分类精选白皮书' },
      { url: '/ranking/', label: '机场客观价格与流量指标排行榜' },
      { url: '/offers/', label: '15 家商业推荐最新优惠与官方入口' },
      { url: '/backup/', label: '备用网络方案与突发停摆防线研究' },
      { url: '/compare/', label: '2–4 家品牌与套餐横向差异比较' },
      { url: '/scenarios/', label: '八类网络生活使用场景与配额对照' },
    ],
  },
  {
    hubUrl: '/knowledge/',
    hubLabel: '网络技术百科',
    items: [
      { url: '/knowledge/', label: '网络技术、排障与风控知识枢纽' },
      { url: '/network/', label: 'IEPL / IPLC / VLESS / Reality 协议百科' },
      { url: '/observe/', label: 'N-Observe 网络性能观测与实测图库' },
      { url: '/diagnostics/', label: '规则式故障诊断工作流与命令行工具' },
      { url: '/intel/', label: '机场风险情报、隐私与避坑核查' },
      { url: '/guides/', label: '零基础到进阶配置操作手册合集' },
    ],
  },
  {
    hubUrl: '/ai/',
    hubLabel: 'AI 工具与免费资源',
    items: [
      { url: '/ai/', label: '45 款通用 AI 工具知识与使用边界' },
      { url: '/ai/network-guide/', label: 'AI 编程与大模型稳定连接与防风控' },
      { url: '/ai/short-drama/', label: 'AI 短剧与漫剧 40 款工具专题枢纽' },
      { url: '/ai/short-drama/workflow/', label: 'AI 短剧九步工业化创作工作流' },
      { url: '/ai/short-drama/cost/', label: 'AI 短剧算力耗时与制作成本计算器' },
      { url: '/ai/short-drama/rights/', label: 'AI 创作剧本、声音、字体商用版权边界' },
      { url: '/resources/', label: '48 份公开合法免费网络与开发资源中心' },
    ],
  },
];

const sortedBrandItems: NavLink[] = [
  { url: '/brands/', label: '34 家机场品牌深度评测总库' },
  ...[...brands]
    .sort((a, b) => a.rankOrder - b.rankOrder)
    .map((b) => ({
      url: b.canonicalUrl,
      label: `#${String(b.rankOrder).padStart(2, '0')} ${b.name}评测档案`,
    })),
];

const ALL_GROUPS: SequenceGroup[] = [
  ...SEQUENCE_GROUPS,
  {
    hubUrl: '/brands/',
    hubLabel: '返回品牌评测库',
    items: sortedBrandItems,
  },
];

const { page } = useData();

const currentUrl = computed(() => {
  const rel = page.value.relativePath || '';
  if (!rel || rel === 'index.md') return '/';
  const clean = rel.replace(/\.md$/, '');
  if (clean.endsWith('/index')) return `/${clean.slice(0, -'index'.length)}`;
  return `/${clean}/`;
});

const navContext = computed(() => {
  const url = currentUrl.value;
  for (const group of ALL_GROUPS) {
    const idx = group.items.findIndex((item) => item.url === url);
    if (idx !== -1) {
      return {
        hubUrl: group.hubUrl,
        hubLabel: group.hubLabel,
        prev: idx > 0 ? group.items[idx - 1] : null,
        next: idx < group.items.length - 1 ? group.items[idx + 1] : null,
      };
    }
  }
  return null;
});
</script>

<template>
  <nav v-if="navContext && (navContext.prev || navContext.next)" class="ff-prev-next" aria-label="相关章节上下篇导航" data-pagefind-ignore="all">
    <a v-if="navContext.prev" :href="navContext.prev.url" class="ff-pn-card ff-pn-card--prev">
      <span class="ff-pn-kicker">← 上一篇</span>
      <span class="ff-pn-title">{{ navContext.prev.label }}</span>
    </a>
    <a v-else :href="navContext.hubUrl" class="ff-pn-card ff-pn-card--hub">
      <span class="ff-pn-kicker">返回专栏</span>
      <span class="ff-pn-title">{{ navContext.hubLabel }}</span>
    </a>

    <a v-if="navContext.next" :href="navContext.next.url" class="ff-pn-card ff-pn-card--next">
      <span class="ff-pn-kicker">下一篇 →</span>
      <span class="ff-pn-title">{{ navContext.next.label }}</span>
    </a>
    <a v-else :href="navContext.hubUrl" class="ff-pn-card ff-pn-card--hub ff-pn-card--next">
      <span class="ff-pn-kicker">专栏已读完</span>
      <span class="ff-pn-title">回到 {{ navContext.hubLabel }}</span>
    </a>
  </nav>
</template>

<style scoped>
.ff-prev-next {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 36px;
  padding-top: 24px;
  border-top: 1px solid var(--ff-border);
}

.ff-pn-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  border: 1px solid var(--ff-border);
  border-radius: 12px;
  background: var(--ff-surface);
  text-decoration: none;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.ff-pn-card:hover {
  border-color: var(--ff-primary);
  background: var(--ff-soft-green);
}

.ff-pn-card--next {
  text-align: right;
  align-items: flex-end;
}

.ff-pn-card--hub {
  background: var(--ff-bg);
}

.ff-pn-kicker {
  font-size: 12px;
  font-weight: 700;
  color: var(--ff-primary);
}

.ff-pn-title {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--ff-text);
  line-height: 1.4;
}

@media (max-width: 639px) {
  .ff-prev-next {
    grid-template-columns: 1fr;
  }

  .ff-pn-card--next {
    text-align: left;
    align-items: flex-start;
  }
}
</style>
