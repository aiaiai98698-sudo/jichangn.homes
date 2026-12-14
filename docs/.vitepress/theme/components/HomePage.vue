<script setup lang="ts">
import brands from '../../../../data/brands.json';
import BirdHero from './BirdHero.vue';
import FeaturedBrand from './FeaturedBrand.vue';
import DataChartSvg from './DataChartSvg.vue';
import evidenceImages from '../../../../data/evidence-images.json';

const commercialList = brands.filter((b) => b.isCommercial && !b.isFlagship);
const gsyPhotos = evidenceImages.filter((e) => e.brandId === 'guangsuyun').slice(0, 3);

const homeFaqs = [
  {
    q: '机场订阅和传统 VPN 软件有什么核心区别？',
    a: '机场通常提供基于代理协议（如 VLESS、Shadowsocks、Trojan）的节点订阅链接，需要搭配第三方通用客户端或品牌自研客户端运行；传统 VPN 多为一体化商业软件，计费逻辑和分流灵活度与机场订阅不同。',
  },
  {
    q: '光速云 99 元年付折合 8.25 元/月，能否直接按月付 8.25 元购买？',
    a: '不能。99 元/年是一次性按年支付的套餐，每月发放 69GB 流量，8.25 元/月仅为按 12 个月折算的参考口径，并非实际月付价格，且原资料注明轻量版不参与折扣。',
  },
  {
    q: '光速云 147 元永久套餐的 247GB 流量是每月重置吗？',
    a: '不是。247GB 为致敬斯诺克147永久套餐的总流量额度，属于一次性流量包，用完即止；产品名称中的“永久”指原始资料中的不限时特性，不代表无限流量或品牌永久运营保证。',
  },
  {
    q: '我的订阅工作台记录的个人数据会上传到服务器或被搜索引擎收录吗？',
    a: '绝对不会。我的订阅工作台完全基于您当前浏览器的 localStorage 在本地运行，不上传任何服务器、不接入第三方统计，且已彻底排除在站内 Pagefind 搜索与静态 HTML 之外。',
  },
  {
    q: '计算机场流量预算时如果不知道节点倍率怎么办？',
    a: '请勿假设所有节点都是 1 倍流量。不同机场或冷门/专线节点可能采用 0.5x 至 5x 不等的扣费倍率，应先在客户端或订阅说明中核实实际倍率，或在流量计算器中保留“倍率未知”状态。',
  },
];
</script>

<template>
  <div class="ff-home" data-pagefind-body>
    <span class="ff-sr-only" data-pagefind-filter="category">机场推荐</span>
    <span class="ff-sr-only" data-pagefind-meta="category">机场推荐</span>
    <!-- 1. 第一屏：原创飞鸟 Hero -->
    <BirdHero />

    <!-- 2. 第二屏：四步网络使用旅程 -->
    <section class="ff-sec ff-sec--soft">
      <div class="ff-container">
        <div class="ff-sec-title">
          <span class="ff-badge ff-badge--primary">N-Journey · 核心路径</span>
          <h2>四步走通机场订阅全生命周期</h2>
          <p>不止帮你挑机场，更覆盖选型后从设备连接、日常流量控制到续费避坑的每一步。</p>
        </div>
        <div class="ff-four-steps">
          <a href="/journey/getting-started/" class="ff-card ff-step-card">
            <span class="ff-step-num">01</span>
            <h3>认识与选型</h3>
            <p>理清月付、年付、一次性流量差异，用同一口径核对 34 家品牌档案。</p>
          </a>
          <a href="/clients/" class="ff-card ff-step-card">
            <span class="ff-step-num">02</span>
            <h3>设备与客户端</h3>
            <p>覆盖 28 款六大平台客户端，核查官方开源入口、内核与订阅兼容条件。</p>
          </a>
          <a href="/workspace/" class="ff-card ff-step-card">
            <span class="ff-step-num">03</span>
            <h3>订阅与流量管理</h3>
            <p>在本地工作台登记到期时间与已用额度，用计算器算清真实可用天数。</p>
          </a>
          <a href="/diagnostics/" class="ff-card ff-step-card">
            <span class="ff-step-num">04</span>
            <h3>排障与续费规划</h3>
            <p>遇节点超时或订阅失败按规则自查，到期前核验真实消费再决定续费或备用。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- 3. 第三屏：光速云旗舰品牌推荐 -->
    <section class="ff-sec">
      <div class="ff-container">
        <div class="ff-sec-title">
          <h2>旗舰主推品牌：光速云（固定三档代表套餐）</h2>
          <p>首页固定展示「月付 → 年付 → 一次性」三档代表方案，完整七档套餐、历史记录与 5 张 MiaoKo 实测图请看深度评测。</p>
        </div>
        <FeaturedBrand />
      </div>
    </section>

    <!-- 4. 第四屏：固定商业精选品牌（紧凑轻量） -->
    <section class="ff-sec ff-sec--soft">
      <div class="ff-container">
        <div class="ff-sec-title ff-sec-title--row">
          <div>
            <h2>商业精选机场品牌（第 02–15 位固定排序）</h2>
            <p>商业展示顺序依约定固定，不代表客观速度或稳定性排名；点击可查阅各自独立资料与评测。</p>
          </div>
          <a href="/recommend/" class="ff-btn ff-btn--secondary ff-btn--sm">查看全部分类推荐</a>
        </div>
        <div class="ff-compact-brands">
          <a v-for="b in commercialList" :key="b.brandId" :href="b.canonicalUrl" class="ff-compact-brand-item">
            <div class="ff-cb-top">
              <span class="ff-cb-rank">#{{ String(b.rankOrder).padStart(2, '0') }}</span>
              <strong>{{ b.name }}</strong>
            </div>
            <div class="ff-cb-price">
              {{ b.minMonthlyPrice !== null ? `月付 ${b.minMonthlyPrice}元起` : b.minYearlyPrice !== null ? `年付 ${b.minYearlyPrice}元起` : '见详情页' }}
            </div>
            <p class="ff-cb-focus">{{ b.thesis || b.infoGap }}</p>
          </a>
        </div>
      </div>
    </section>

    <!-- 5. 第五屏：订阅管理工作台入口 -->
    <section class="ff-sec">
      <div class="ff-container">
        <div class="ff-card ff-ws-callout">
          <div>
            <span class="ff-badge ff-badge--primary">N-Nest · 机场鸟独立特色工程</span>
            <h2>我的本地订阅管理工作台</h2>
            <p>
              免注册、零后端上传、纯浏览器 <code>localStorage</code> 存储。手工记录多份机场套餐的付款金额、分币种汇总、剩余流量与到期倒计时，支持导出 <code>.ics</code> 日历提醒与 JSON 本地备份。
            </p>
            <div class="ff-callout-actions">
              <a href="/workspace/" class="ff-btn ff-btn--primary">立即进入工作台</a>
              <a href="/journey/renewal/" class="ff-btn ff-btn--secondary">阅读续费前检查清单</a>
            </div>
          </div>
          <ul class="ff-ws-features">
            <li>支持从 34 家品牌档案预填，绝不擅自覆盖您的个人修改</li>
            <li>多币种分开统计，支持到期日倒计时与本地收藏标记</li>
            <li>导入严格校验结构防 XSS，导出绝不含节点密钥或密码</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 6. 第六屏：套餐价格与流量研究 -->
    <section class="ff-sec ff-sec--soft">
      <div class="ff-container">
        <div class="ff-sec-title ff-sec-title--row">
          <div>
            <h2>套餐价格与流量消费研究（N-Traffic）</h2>
            <p>完整导入 231 条原始价格记录，提供日均流量预算、多设备估算与跨周期名义单价对照。</p>
          </div>
          <a href="/traffic/calculator/" class="ff-btn ff-btn--primary ff-btn--sm">打开流量计算器</a>
        </div>
        <DataChartSvg mode="monthly-entry" />
        <div class="ff-quick-links">
          <a href="/pricing/" class="ff-qlink">231条套餐价格总库 →</a>
          <a href="/pricing/one-time/" class="ff-qlink">一次性流量套餐专题 →</a>
          <a href="/traffic/budget/" class="ff-qlink">100GB/200GB 够用测算 →</a>
          <a href="/traffic/multiplier/" class="ff-qlink">流量倍率与重置解析 →</a>
          <a href="/compare/" class="ff-qlink">2–4家品牌横向对比 →</a>
        </div>
      </div>
    </section>

    <!-- 7. 第七屏：机场推荐及分类榜单 + 8. 第八屏：全品牌深度评测 -->
    <section class="ff-sec">
      <div class="ff-container ff-two-cards-row">
        <div class="ff-card">
          <span class="ff-badge ff-badge--primary">N-Discovery · 分类发现</span>
          <h3>机场推荐与确定性榜单</h3>
          <p>严格区分商业推荐位与按价格/流量等确定性指标排列的客观研究榜，无虚构星级与好评率。</p>
          <div class="ff-chip-links">
            <a href="/recommend/#budget">低预算机场</a>
            <a href="/recommend/#yearly">年付方案</a>
            <a href="/recommend/#onetime">一次性不限时</a>
            <a href="/recommend/#large">大流量研究</a>
            <a href="/recommend/#dedicated">专线资料</a>
            <a href="/ranking/">查看全部榜单</a>
          </div>
        </div>
        <div class="ff-card">
          <span class="ff-badge ff-badge--warm">N-Review · 34家实录</span>
          <h3>全品牌深度评测数据库</h3>
          <p>覆盖 15 家商业精选与 19 家普通收录品牌，含光速云 8000+ 字旗舰深评与各自独立对比视角。</p>
          <div class="ff-chip-links">
            <a href="/brands/guangsuyun/">光速云（旗舰）</a>
            <a href="/brands/twilight/">暮光加速</a>
            <a href="/brands/flycat/">飞猫云</a>
            <a href="/brands/breezenet/">微风网络</a>
            <a href="/brands/roxi/">Roxi</a>
            <a href="/brands/">浏览全部 34 家</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. 第九屏：设备与客户端 + 10. 第十屏：线路协议知识 -->
    <section class="ff-sec ff-sec--soft">
      <div class="ff-container ff-two-cards-row">
        <div class="ff-card">
          <span class="ff-badge ff-badge--primary">N-Connect · 28款客户端</span>
          <h3>设备连接与客户端兼容性</h3>
          <p>收录 Clash Verge Rev、v2rayN、Shadowrocket、Stash、sing-box、OpenClash 等 28 款软件官方入口。</p>
          <div class="ff-chip-links">
            <a href="/clients/windows/">Windows</a>
            <a href="/clients/macos/">macOS</a>
            <a href="/clients/android/">Android</a>
            <a href="/clients/ios/">iOS</a>
            <a href="/clients/linux/">Linux</a>
            <a href="/clients/openwrt/">OpenWrt</a>
            <a href="/connect/">连接准备清单</a>
          </div>
        </div>
        <div class="ff-card">
          <span class="ff-badge ff-badge--soft">网络百科</span>
          <h3>线路技术与代理协议词典</h3>
          <p>厘清 IEPL、IPLC、BGP、VLESS、Trojan、Hysteria 2、Mihomo、TUN 与原生 IP 的技术边界。</p>
          <div class="ff-chip-links">
            <a href="/network/#iepl">IEPL / IPLC</a>
            <a href="/network/#vless">VLESS / Trojan</a>
            <a href="/network/#tun">TUN 与系统代理</a>
            <a href="/traffic/multiplier/">流量倍率机制</a>
            <a href="/knowledge/">进入网络百科</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 11. 第十一屏：真实性能资料（N-Observe 24张截图） -->
    <section class="ff-sec">
      <div class="ff-container">
        <div class="ff-sec-title ff-sec-title--row">
          <div>
            <span class="ff-badge ff-badge--primary">N-Observe · 实测留档</span>
            <h2>真实节点测速与解锁截图证据库（24 张）</h2>
            <p>完整保留 2026-08-11 批次、2026-07 补充截图与光速云 2026-08-19 三网 MiaoKo 截图，不裁剪时间戳。</p>
          </div>
          <a href="/observe/" class="ff-btn ff-btn--secondary ff-btn--sm">查看全部 24 张原图</a>
        </div>
        <div class="ff-ev-preview-grid">
          <a v-for="img in gsyPhotos" :key="img.id" href="/observe/" class="ff-ev-mini">
            <img :src="img.webpUrl" :alt="img.alt" :width="img.width" :height="img.height" />
            <div>
              <strong>{{ img.brandName }} · {{ img.testedDate }}</strong>
              <span>{{ img.protocolDisplayed }} · 点击进入证据中心</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- 12. 第十二屏：故障与备用网络 + 13. 第十三屏：AI工具与短剧 + 14. 第十四屏：免费资源 -->
    <section class="ff-sec ff-sec--soft">
      <div class="ff-container ff-three-cards-row">
        <div class="ff-card">
          <span class="ff-badge ff-badge--warm">N-Backup · 故障与风控</span>
          <h3>故障排查与备用网络研究</h3>
          <p>节点超时、订阅失败、DNS 冲突逐步自查；理性评估何时需要低频一次性备用订阅与避坑风险。</p>
          <div class="ff-chip-links">
            <a href="/diagnostics/">故障诊断流程</a>
            <a href="/backup/">备用网络方案</a>
            <a href="/intel/">风险与退款核查</a>
          </div>
        </div>
        <div class="ff-card">
          <span class="ff-badge ff-badge--primary">N-Creator · AI工具与短剧</span>
          <h3>45 款 AI 工具与 AI 短剧漫剧</h3>
          <p>涵盖 ChatGPT/Claude/Gemini/DeepSeek 等 45 工具与 40 款 AI 短剧工具、9 步工作流及成本测算。</p>
          <div class="ff-chip-links">
            <a href="/ai/">AI 工具知识库</a>
            <a href="/ai/short-drama/">AI 短剧漫剧专题</a>
            <a href="/ai/short-drama/cost/">短剧成本计算</a>
          </div>
        </div>
        <div class="ff-card">
          <span class="ff-badge ff-badge--soft">免费资源中心</span>
          <h3>48 份免费实用资源索引</h3>
          <p>精选测速工具、合法免费网络服务、SEO 站长工具、开源桌面软件与可商用素材授权说明。</p>
          <div class="ff-chip-links">
            <a href="/resources/">浏览 48 份免费资源</a>
            <a href="/ai/network-guide/">AI 工具网络边界</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 15. 第十五屏：最新原创文章 -->
    <section class="ff-sec">
      <div class="ff-container">
        <div class="ff-sec-title">
          <h2>核心原创深度专题精选</h2>
        </div>
        <div class="ff-articles-grid">
          <a href="/brands/guangsuyun/" class="ff-card ff-art-card">
            <span class="ff-badge ff-badge--warm">S级旗舰深评</span>
            <h3>光速云七档套餐深度研究：99元年付、147元247GB与三网实测</h3>
            <p>拆解全部 7 档价格结构、优惠码 AMM 适用边界与 5 张 MiaoKo 实测解锁数据。</p>
          </a>
          <a href="/journey/renewal/" class="ff-card ff-art-card">
            <span class="ff-badge ff-badge--primary">使用管理</span>
            <h3>机场订阅续费前检查清单与月付/年付长期成本核算</h3>
            <p>避免盲目长期锁仓，在续费前复核真实消耗、剩余流量与迁移准备。</p>
          </a>
          <a href="/pricing/one-time/" class="ff-card ff-art-card">
            <span class="ff-badge ff-badge--soft">消费研究</span>
            <h3>一次性不限时流量套餐适合谁？247GB 等代表方案实务分析</h3>
            <p>梳理一次性总量包的计费逻辑、低频备用价值与潜在停服风险。</p>
          </a>
          <a href="/connect/" class="ff-card ff-art-card">
            <span class="ff-badge ff-badge--soft">设备准备</span>
            <h3>Clash Verge Rev 与 Shadowrocket 等多端订阅兼容性研究</h3>
            <p>厘清机场协议、第三方订阅格式与客户端内核的匹配关系。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- 16. 第十六屏：首页常见问题（与首页 FAQPage JSON-LD 逐字一致） -->
    <section class="ff-sec ff-sec--soft">
      <div class="ff-container">
        <div class="ff-sec-title">
          <h2>常见问题（FAQ）</h2>
          <p>先给出直接结论与口径边界，更多细节可点击对应专题深入查阅。</p>
        </div>
        <div class="ff-faq-list">
          <div v-for="item in homeFaqs" :key="item.q" class="ff-card ff-faq-item">
            <h3>{{ item.q }}</h3>
            <p>{{ item.a }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ff-sec {
  padding: 44px 0;
}

.ff-sec--soft {
  background: var(--ff-soft-green);
  border-top: 1px solid var(--ff-border);
  border-bottom: 1px solid var(--ff-border);
}

.ff-sec-title {
  margin-bottom: 22px;
}

.ff-sec-title--row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
}

.ff-sec-title h2 {
  margin: 8px 0 6px;
  font-size: clamp(1.32rem, 2.2vw, 1.72rem);
  color: var(--ff-text);
}

.ff-sec-title p {
  margin: 0;
  font-size: 14.5px;
  color: var(--ff-text-muted);
}

.ff-four-steps {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 900px) {
  .ff-four-steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .ff-four-steps {
    grid-template-columns: 1fr;
  }
}

.ff-step-card {
  display: block;
  color: var(--ff-text);
}

.ff-step-card:hover {
  border-color: var(--ff-mint);
  transform: translateY(-2px);
}

.ff-step-num {
  display: inline-block;
  font-weight: 800;
  font-size: 13px;
  color: var(--ff-primary);
  background: var(--ff-soft-cyan);
  padding: 3px 9px;
  border-radius: 999px;
}

.ff-step-card h3 {
  margin: 10px 0 6px;
  font-size: 1.1rem;
}

.ff-step-card p {
  margin: 0;
  font-size: 13.5px;
  color: var(--ff-text-muted);
}

.ff-compact-brands {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
}

.ff-compact-brand-item {
  background: var(--ff-surface);
  border: 1px solid var(--ff-border);
  border-radius: 12px;
  padding: 14px;
  color: var(--ff-text);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ff-compact-brand-item:hover {
  border-color: var(--ff-mint);
}

.ff-cb-top {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ff-cb-rank {
  font-size: 12px;
  font-weight: 700;
  color: var(--ff-primary);
  background: var(--ff-soft-cyan);
  padding: 2px 7px;
  border-radius: 6px;
}

.ff-cb-price {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ff-primary);
}

.ff-cb-focus {
  margin: 0;
  font-size: 12.5px;
  color: var(--ff-text-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ff-ws-callout {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 24px;
  align-items: center;
  background: linear-gradient(135deg, #FFFFFF 0%, #F0F7F3 100%);
}

@media (max-width: 820px) {
  .ff-ws-callout {
    grid-template-columns: 1fr;
  }
}

.ff-ws-callout h2 {
  margin: 10px 0 8px;
}

.ff-callout-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
}

.ff-ws-features {
  margin: 0;
  padding: 18px 20px 18px 34px;
  background: var(--ff-surface);
  border: 1px solid var(--ff-border);
  border-radius: 14px;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ff-quick-links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
}

.ff-qlink {
  padding: 8px 14px;
  border-radius: 10px;
  background: var(--ff-surface);
  border: 1px solid var(--ff-border);
  font-size: 13.5px;
  font-weight: 600;
}

.ff-two-cards-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.ff-three-cards-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 860px) {
  .ff-two-cards-row,
  .ff-three-cards-row {
    grid-template-columns: 1fr;
  }
}

.ff-chip-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.ff-chip-links a {
  font-size: 13px;
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--ff-soft-green);
  border: 1px solid var(--ff-border);
}

.ff-ev-preview-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 780px) {
  .ff-ev-preview-grid {
    grid-template-columns: 1fr;
  }
}

.ff-ev-mini {
  background: var(--ff-chart-dark);
  color: #EEF6F3;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--ff-chart-dark-border);
  display: flex;
  flex-direction: column;
}

.ff-ev-mini img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  object-position: top;
}

.ff-ev-mini > div {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ff-ev-mini span {
  font-size: 12px;
  color: #96AECB;
}

.ff-articles-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 720px) {
  .ff-articles-grid {
    grid-template-columns: 1fr;
  }
}

.ff-art-card h3 {
  margin: 10px 0 6px;
  font-size: 1.08rem;
  color: var(--ff-text);
}

.ff-art-card p {
  margin: 0;
  font-size: 13.5px;
  color: var(--ff-text-muted);
}

.ff-faq-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ff-faq-item h3 {
  margin: 0 0 6px;
  font-size: 1.05rem;
  color: var(--ff-primary);
}

.ff-faq-item p {
  margin: 0;
  font-size: 14.5px;
}
</style>
