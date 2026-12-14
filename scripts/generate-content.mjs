#!/usr/bin/env node
/**
 * 机场鸟（jichangn.homes）全站原创 Markdown 正文总装配脚本
 * - 首页 + 34 家机场品牌深评（含光速云 S 级旗舰）+ 13 个可信度与合规页面
 * - 调用 6 大模块化内容引擎生成全部 45 个万字级一级/二级专题群集页面
 */
import {
  brands,
  plansData,
  evidenceImages,
  stats,
  identity,
  CYCLE_ZH,
  TRAFFIC_CYCLE_ZH,
  VERIFY_ZH,
  sanitizeMdText,
  writePage,
  renderFaqSection,
} from './content-modules/shared.mjs';

import { generateRecommendCluster } from './content-modules/cluster-recommend.mjs';
import { generateJourneyCluster } from './content-modules/cluster-journey.mjs';
import { generateBrandsHubCluster } from './content-modules/cluster-brands-hub.mjs';
import { generateWorkspaceCluster } from './content-modules/cluster-workspace.mjs';
import { generateTrafficPricingCluster } from './content-modules/cluster-traffic-pricing.mjs';
import { generateClientsCluster } from './content-modules/cluster-clients.mjs';
import { generateNetworkObserveCluster } from './content-modules/cluster-network-observe.mjs';
import { generateAiResourcesCluster } from './content-modules/cluster-ai-resources.mjs';

// =====================================================================
// 01. 首页 docs/index.md（FAQ 必须与 HomePage.vue 逐字一致）
// =====================================================================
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

writePage(
  'index.md',
  {
    layout: 'home',
    seoTitle: '机场鸟｜机场推荐、梯子指南、品牌评测与订阅管理',
    title: '机场鸟｜机场推荐、梯子指南、品牌评测与订阅管理',
    description: '机场鸟提供中文机场推荐、机场排行榜、品牌深度评测、套餐价格比较、客户端教程、订阅管理、流量计算、网络故障诊断及AI工具知识，帮助用户了解网络订阅的实际使用条件。',
    schemaType: 'WebPage',
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    faqs: homeFaqs,
  },
  '<!-- HomePage.vue renders the 16-section Feather Flow homepage -->'
);

// =====================================================================
// 02. 34 家机场品牌深度评测页 /brands/{slug}/
// =====================================================================
for (const b of brands) {
  const bPlans = plansData.plans.filter((p) => p.brandId === b.brandId);
  const bEvidence = evidenceImages.filter((e) => e.brandId === b.brandId);
  const tierZh = b.isFlagship ? '第一商业主推' : b.isCommercial ? `重点商业推荐（第 ${b.rankOrder} 位）` : '普通收录档案';
  const faqs = b.faqs.map((f) => ({ q: f.q, a: f.a }));

  const planRowsMd = bPlans.length
    ? [
        '| 套餐名称 | 资料价格 | 计费周期 | 流量额度 | 流量周期 | 核验状态 |',
        '|---|---|---|---|---|---|',
        ...bPlans.map((p) => {
          const priceStr = p.price !== null ? `${p.price} ${p.currency === 'USD' ? '美元' : '元'}` : (p.rawPriceText || '未知');
          const trafficStr = p.trafficAmount !== null ? `${p.trafficAmount} ${p.trafficUnit}` : (p.rawTrafficText || '未知');
          return `| ${p.name} | ${priceStr} | ${CYCLE_ZH[p.billingCycle] || '待核实'} | ${trafficStr} | ${TRAFFIC_CYCLE_ZH[p.trafficCycle] || '待核实'} | ${VERIFY_ZH[p.verificationStatus] || '原始资料待核验'} |`;
        }),
      ].join('\n')
    : '> 当前原始档案暂未收录可结构化的标准报价表，具体套餐与在售状态以服务商实际页面为准。';

  if (b.brandId === 'guangsuyun') {
    const gsyEvidenceRows = bEvidence
      .map(
        (ev) =>
          `| \`${ev.testedDate}\` | ${sanitizeMdText(ev.toolFamily)} | ${sanitizeMdText(ev.protocolDisplayed)} | ${sanitizeMdText((ev.limitations || []).join('；') || '单次快照证据')} |`
      )
      .join('\n');

    const gsyBody = `
<AffiliateCTA brand-name="光速云" url="${b.affiliateUrl}" coupon-code="AMM" button-label="前往光速云注册入口" />

## 一、Answer-First 核心结论与档案概览

光速云是机场鸟收录的第一商业主推综合型机场品牌，品牌资料记载其自 2020 年起开始运营，主轴产品覆盖月付、年付以及一次性不限时流量包共七档套餐。依据当前整理资料，光速云最低入场门槛为轻量版 **99 元/年（每月 69GB，折合 8.25 元/月，实际一次性年付且不打折）**；日常月付入门为极速版 **25 元/月（168GB/月，支持全节点 1x 倍率及不限设备资料说明）**；低频或备用场景则有致敬斯诺克147永久套餐 **147 元/次（247GB 总流量，不按月重置）**。此外，完整品牌档案中还记录了流光版（34 元/月 268GB）、量子版（68 元/月 568GB）、无界版（138 元/月 900GB）及定制套餐（680 元/月 500GB）。

在技术与客户端方面，资料显示其采用 IEPL 专线与企业级内网专线架构，部分套餐标注 IPLC 接入与 VLESS 协议，既提供自研客户端，也支持 Clash、Shadowrocket 等第三方订阅导入。需要严格区分的是：**商业推荐顺序不等于客观性能第一**，2.5Gbps 属于部分套餐的标称上限规格而非本站保证的持续下载速度；147 元套餐中的“永久”属产品原名与不限时属性，并不等于无限流量或永久运营担保。

---

## 二、完整七档套餐结构与计费周期解析

理解光速云定价体系的关键，在于将「实际一次性掏出的金额」「流量是否按月重置」「折扣代码 AMM 与周期折扣的适用边界」三条线索分开核算。不同来源文件在套餐数量上存在已知差异：专项推介文本重点列举了 4 档主力套餐，而《推广机场品牌清单 V2.2》完整保留了 7 档价格记录。本站评测将全部 7 档并列展示，以防止漏看中间大流量档位。

${planRowsMd}

### 1. 为什么首页只固定展示三档代表套餐？

机场鸟首页采用轻量结构，固定按「月付 → 年付 → 一次性」顺序展示极速版（25 元/月 168GB）、轻量版（99 元/年 69GB/月）与致敬斯诺克147永久套餐（147 元/次 247GB 总流量）。这三档分别对应三种完全不同的消费心理：每月灵活退出的试错需求、稳定轻度用户的年度锁定需求，以及长期低频备用的不限时总流量需求。

### 2. 三种付款周期适合怎样的预算安排？

- **极速版（25 元/月，168GB/月）**：适合首次接触光速云、尚未在当前宽带环境下确认真实体验的用户。按名义额度折算约为 0.149 元/GB。如果每月实际使用集中在 80GB 至 150GB 之间，且希望保留随时切换品牌的自由度，先付一个月观察晚高峰连通性远比直接年付更可控。资料同时记载极速版和定制套餐支持半年 9 折、年付 8 折、两年 75 折、三年 7 折，但任何长期预付都必须结合自身使用期限与停服风险综合评估。
- **轻量版（99 元/年，69GB/月）**：核心误区在于把“折合 8.25 元/月”当成可以每月只付 8.25 元。实际结算为一次性支付 99 元，此后 12 个月每月发放 69GB 流量额度，当月未用完不会结转到下月。假设全年 12 个月全部用满，名义总流量为 828GB，折合每 GB 名义成本约 0.120 元；但若全年仅使用其中 4 个月、其余月份闲置，实际分摊下来的单位流量成本反而高于按需购买月付或一次性包。原资料明确注明轻量版不参与折扣。
- **致敬斯诺克147永久套餐（147 元/次，247GB 总流量）**：这是很多低频使用者容易误读的一档。247GB 是整个订单的累积总池，消耗完即终止服务，而非每月刷新 247GB。按总池折算，名义单价约为 0.595 元/GB，表面高于月付和年付，但它的价值在于不按自然月作废——如果你平时主要依靠主线路，只需要在主线路维护、出差或偶尔拉取海外软件更新时使用备用节点，每月仅耗费 10GB 至 15GB，247GB 可以平稳覆盖一年以上而不受“月底清零”制约。原资料同样注明 147 元套餐不打折。
- **流光版、量子版与无界版（34 / 68 / 138 元/月）**：分别提供 268GB、568GB 与 900GB 月度流量，名义流量单价随档位上升逐步摊薄（68 元档约 0.120 元/GB，138 元档约 0.153 元/GB，其中量子版在纯月付中名义单价更具梯度优势）。对于经常下载 AI 模型权重、高清视频素材或家庭路由器挂多台设备的中重度用户，可通过 [流量预算计算器](/traffic/calculator/) 测算后决定是否有必要升档。
- **定制套餐（680 元/月，500GB/月）**：资料记载支持线下确认需求、全 IPLC 专线接入、分配独享原生 IP 与独立带宽。必须强调：**独享原生 IP 与独立带宽仅属于该定制方案的独立部署条件，绝对不能外推到 25 元或 99 元共享套餐。**

---

## 三、购买前必读：优惠码 AMM、支付方式与限制核对清单

根据原始档案记录，光速云支持支付宝、微信与 USDT 付款（具体收银台可用通道以结算页为准），并提供新人优惠码 \`AMM\`。但在正式下单前，建议逐条核对以下五项限制：

1. **折扣排除条款**：原资料已注明轻量版（99 元/年）与 147 元一次性套餐均不参与折扣，尝试使用 \`AMM\` 或周期折扣前务必在订单确认页查看实付金额是否真正变化。
2. **协议与客户端匹配**：资料记载支持 VLESS 协议以及自研客户端、Clash、Shadowrocket 订阅。如果你在苹果端使用 Shadowrocket，或在电脑端使用 [Clash Verge Rev](/clients/#clash-verge-rev)（Mihomo 内核），下单前需确认订阅链接在目标内核下的导入格式，避免买后才发现设备平台尚未覆盖。
3. **设备数限制与流量消耗的独立性**：极速版、轻量版、147 元套餐与定制版资料均标明“不限设备”，但“不限客户端安装数”只意味着同时登录门槛较低，**不等于流量池可以无限复用**——五台设备同时在线看视频，流量池扣费依然按五台设备之和（再乘以节点倍率）计算。
4. **节点数量与在线态边界**：档案中出现的香港×20、台湾×5、日本×10、新加坡×10、美国×10、马来西亚×2 及英法德土泰巴等地区名单，属于资料整理时的覆盖记录，并不等同于此刻全部节点均处于高可用在线状态。
5. **退款与售后条款未知**：当前资料库未收录光速云完整的书面退款规则、争议处理时限或无理由退款条件，切忌轻信第三方口头“随时全额退款”承诺，建议先以低成本月付验证。

---

## 四、实测截图与历史性能记录（严格分栏，不做混淆）

为了确保证据透明与可追溯，机场鸟将光速云的两类性能资料严格分栏存放，禁止将不同测试工具、不同时段甚至缺失截图的历史文字记录混合排名。

### 1. 2026-08-19 三网 MiaoKo 测速与流媒体 / AI 解锁实测截图（5 张）与 2026-08-11 批次截图（1 张）

下列 6 张原始截图均保留了完整底部工具版本号、并发线程数、测试时间与异常样本（包括部分地区 Gemini 失败、新加坡节点 YouTube 送中、德国 01 低速 43.08KB/s 以及 Vless 70 节点中美国 02 1.60KB 样本）。从 2026-08-19 三网（长沙电信 / 广西移动 / 河北联通 @2Gbps）Shadowsocks 62 节点测速图可见：日本、新加坡与香港专线节点的普通测速均值多集中在 22MB/s 至 53MB/s 区间，Disney+ 与 Netflix 解锁覆盖面较广，但香港专线节点对 OpenAI 多提示“仅 APP(HK)”，而 Gemini 解锁主要集中在新加坡与土耳其少数节点；在同日珠海联通 9Gbps 单线程 70 节点 Vless / AnyTLS 解锁测试中，美日港台节点对 YouTube/Netflix/Disney+/OpenAI 多显示绿色解锁，而新加坡节点则出现“送中(CN)”标识。**上述结论仅反映截图拍摄当下的节点与平台风控快照，平台策略随时调整，不构成长期解锁保证。**

<EvidencePanel brand-id="guangsuyun" title="光速云实测测速与流媒体/AI解锁原始截图档案（6 张）" />

### 2. 2026-10-19 非晚高峰历史文字记录（无原图留档）

品牌文字档案中另有一组 2026-10-19 非晚高峰单次文字记录：香港 22ms / 529Mbps、台湾 41ms / 114Mbps、新加坡 46ms / 387Mbps、日本 57ms / 135Mbps、美国 143ms / 18Mbps。由于该组数据缺少原始测速截图、测试并发线程与客户端环境参数，机场鸟仅将其列为历史文字留档，不作为本站独立实测结论，也不参与跨品牌速度排行。

<DataChartSvg mode="gsy-history" />

---

## 五、不同设备与日常流量如何围绕光速云规划？

选定套餐后，真正决定使用舒适度的是**客户端准备**与**流量预算控管**。

- **桌面端（Windows / macOS / Linux）**：若不习惯安装品牌专属程序，优先推荐使用开源生态较活跃的 [Clash Verge Rev](/clients/#clash-verge-rev)、[FlClash](/clients/#flclash) 或 [v2rayN](/clients/#v2rayn)。安装前请先核对设备 CPU 架构（例如 Apple Silicon 需选 arm64，老款 Intel Mac 选 x86_64），并在导入光速云订阅后检查分流规则是否已开启绕过中国大陆地址，以免国内高清视频或网盘流量误走代理导致 69GB 或 168GB 额度快速耗尽。
- **移动端（iOS / Android）**：iOS 端由于 App Store 区域与软件付费门槛，通常使用 [Shadowrocket](/clients/#shadowrocket) 或 [Stash](/clients/#stash)；Android 端则以 [v2rayNG](/clients/#v2rayng) 与 [Clash Meta for Android](/clients/#clash-meta-for-android) 较为常见。开启手机代理前，务必留意手机系统自动更新、相册云备份（如 iCloud / Google Photos）在蜂窝或 Wi-Fi 下的同步策略。
- **日均流量估算方法**：以极速版 168GB/月为例，在 1 倍节点下平均每天可用 **5.6GB**；若按 99 元轻量版 69GB/月计算，日均可用预算约为 **2.3GB/天**。对于日常以网页检索、ChatGPT/Claude 文本对话、邮件与文档协作为主的用户，2.3GB/天通常绰绰有余；但若日常包含 1080P/4K 流媒体追剧或频繁下载 AI 模型资产，极速版甚至流光版（268GB）才更稳妥。您可以直接前往 [流量预算计算器](/traffic/calculator/) 代入自有设备数量测算，并在 [我的订阅工作台](/workspace/) 登记到期日期。

---

## 六、横向对照：光速云 vs 暮光加速 / 星岛梦 / Roxi

不做无依据的“谁最快”排行，我们仅将已公开资料中的**付款结构、流量重置与设备权益**放在同一口径下对照，助你按自身结构选择：

| 对比维度 | 光速云（主推） | [暮光加速](/brands/twilight/) | [星岛梦](/brands/xingdaomeng/) | [Roxi](/brands/roxi/) |
|---|---|---|---|---|
| 月付入门资料 | 极速版 25元/168GB | 基础版 20元/120GB | 按档位提供月付/多周期 | VIP 18.75元/300GB |
| 年付代表档 | 轻量版 99元/年（69GB/月） | 年付 109元（70GB/月） | 见品牌详情页 | VIP 年付 180元（300GB/月） |
| 一次性不限时 | 147元/247GB 总流量 | 219元/150GB、529元/400GB、959元/800GB | 见品牌详情页 | 资料未单列一次性大包（含免费档） |
| 设备数资料 | 主力套餐标注不限设备 | 见品牌详情页 | 见品牌详情页 | VIP 3台 / SVIP 5台 / 免费 1台 |
| 实测截图留档 | 有（2026-08-11 1张 + 2026-08-19 5张） | 无当前资料包截图 | 有（2026-08-11 1张） | 无当前资料包截图 |

### 实测截图静态明细索引

| 截图采集日期 | 测试工具 | 图中显示协议 | 采样局限说明 |
|---|---|---|---|
${gsyEvidenceRows}

---

## 七、续费前检查清单与常见误区纠偏

当你已经使用光速云接近一个周期，切勿直接习惯性点击续费，建议先按以下 4 步核对：

1. **回查过去 30 天实际消耗**：如果购买了 168GB 极速版但每月只用到 30GB，续费时可考虑降级到轻量版或计算 147 元一次性包是否更划算；反之若连续爆表，才应考虑流光版或量子版。
2. **核查客户端订阅可用性**：确认自己主力设备更新系统后，当前使用的订阅链接与协议（VLESS/SS）仍能正常拉取与更新。
3. **核对当前官网真实折扣**：确认历史记载的半年 9 折、年付 8 折在续费当前是否仍然生效，实付总价是否发生变化。
4. **评估是否需要备用方案**：如果你依赖网络进行高时效远程办公或跨国协同，阅读 [备用网络研究](/backup/)，判断是否有必要将一次性流量包作为低频热备，但**不要盲目因为营销焦虑同时养多个高价月付订阅**。

---

## 八、资料来源与版本核验边界

- **主要文字资料**：《推广机场品牌清单 V2.2》（第 01 号档案，2026-12-09 整理）与《主推光速云品牌信息》（2026-12-09 整理）。
- **图片实测证据**：2026-08-11 节点测速图（MAI-TEST-BOT 2.0.0-dev，Shadowsocks）及 2026-08-19 MiaoKo 5 张三网测速与解锁截图（Shadowsocks / Vless / AnyTLS）。
- **明确未核验事项**：当前时刻实时官网在售价格变动、商家书面退款政策细则、未来长期节点在线率。若您发现信息有误或套餐调整，可通过 [内容纠错](/corrections/) 或 Telegram 联系更正。

---

## 九、光速云七档套餐在不同实耗水位下的年度现金流与倍率敏感算账

光速云在原始档案里同时提供按月付、按年付（含极速/定制多周期折扣与独立轻量年付）以及 147 元一次性总量包三种完全不同的结算结构。仅盯着官网海报上的名义月价很容易买错档位——下面以 **4 个典型真实月度消耗模型（30GB / 65GB / 140GB / 350GB）** 为准绳，对照七档原始定价算清全年 12 个月实际掏出去的现金流（标注：所有折扣与价格均严格引用档案整理记录，结账前请核对实时界面）：

| 月均真实需求场景 | 极速版月付（25元×12） | 极速版年付假设（按资料8折=240元） | 轻量版年付（99元/年，不打折） | 147元一次性（247GB总量，不打折） | 流光/量子版对应月付匹配建议 |
|---|---|---|---|---|---|
| **轻量低频（每月约 15–30GB）** | 全年 300 元，每月浪费超 80% 流量 | 全年 240 元（需一次预付并承担长周期敞口） | **全年 99 元**（每月 69GB 足够覆盖，折合每有效 GB 约 0.28–0.55 元） | 一包约撑 8.2–16.5 个月（不按月清零，热备自由度最高） | 无需升级至流光/量子，重点在 99 元轻量年付 vs 147 元一次性二选一 |
| **稳定通勤/办公（每月约 65GB）** | 全年 300 元（试水前两月最灵活） | 全年 240 元（确认宽带长期稳定后按年付降本至每月 20 元） | **全年 99 元**（69GB 月度上限贴边，突发拉大文件当月会紧） | 仅能撑约 3.8 个月，全年需复购约 3.2 次（实付超 460 元，严重亏本） | 若平时守在 65GB 极少超，可在试完 1 个月极速版后切换轻量版，年省约 141–201 元 |
| **标准研发/流媒体（每月约 140GB）** | **全年 300 元**（168GB 恰留 28GB 安全冗余） | 全年 240 元（在确认本地三网稳连后性价比突出） | 彻底不够用（每月 15 号左右即耗光停机） | 仅能撑 1.76 个月，全年花费近 1,000 元，切忌用于主力 | 极速版是甜点原点；遇单月拉容器镜像或高画质看剧超 180GB 可临时改月付流光版（34元/268GB） |
| **多端家庭/4K 创作（每月约 350GB）** | 配额严重不足 | 配额不足 | 不可用 | 仅能用 21 天 | 建议直接评估 **量子版（68元/月 568GB）**，其名义单位流量成本约 0.120 元/GB 为月付各档中最低门槛，或按需求核查无界版（138元/900GB） |

### 1. 折扣代码 AMM 与长周期折扣的真实适用边界核查
- **新人优惠码 \`AMM\`**：原始品牌资料收录了新人优惠码 \`AMM\`，但未把全部七档写成无条件折上折；同时品牌清单与专项说明均明确强调 **“轻量版（99 元/年）与致敬斯诺克 147 永久套餐（147 元/次）不打折”**。在结算框填写 \`AMM\` 前务必观察右侧最终应付总价是否真切扣除，切忌把促销期待当成固定返现。
- **极速版多周期折扣边界**：原资料记载极速版与定制套餐支持 **半年 9 折、年付 8 折、两年 75 折、三年 7 折**。从消费风险收益比核算：从月付 25 元跳到年付 8 折（假设 240 元，年省 60 元），只要连续用满一年就已回收成本差价；但两年 75 折、三年 7 折虽账面单月压更低，却把数百元资金长时间锁定给单一外部服务商，一旦未来本地宽带路由变化、政策环境变动或个人工作地迁移，沉没成本极高——建议普通个人用户最长只评估到 **1 年期**。

### 2. 若某地区节点在实际使用中出现高倍率时的算账提醒
- 极速版专项资料明确记载了 **“全节点 1 倍”** 的说明，但不同时间点新增的冷门或专属落地地区未来仍可能调整倍字标记。习惯性规则是：**每当订阅列表刷新后，扫一眼节点名称尾部有无出现 \`1.5x / 2x / 3x\`**；如果发现某线路存在 2 倍扣除系数，在极速版 \`168GB\` 池下该线路的有效可用容量立减至 \`84GB\`（实际单价变为 \`0.298 元/GB\`），务必通过客户端正则规则把非 \`1x\` 节点移出自动测速组，避免在后台大文件传输或看高码视频时被翻倍扣爆。

---

## 十、6 张 MiaoKo / MAI-TEST 实测截图逐张深度解读与规避误区指南

网站在 [观测中心](/observe/) 与前文组件中完整保留了光速云 **6 张原始截图证据**（含 1 张 2026-08-11 批次与 5 张 2026-08-19 MiaoKo 批次），这组原图的真正实用价值不在于宣传“峰值跑了多少 MB/s”，而在于教会用户识别 **不同协议组、不同省份宽带出口、不同目标应用锁区风控** 的真实边界：

1. **2026-08-19 广西移动 2Gbps · Shadowsocks 62 节点测速/解锁图解读**：
   - 在移动骨干出口环境下，日本与香港专线节点整体吞吐均值稳妥，Disney+ 与 Netflix 呈现大面积解锁亮灯；但需高度留意 **OpenAI（ChatGPT）在大部分香港专线节点标注为“仅 APP（HK）”**——这意味着如果您需要在桌面浏览器使用 ChatGPT 网页版或调用特定非香港地区限制的 AI 接口，选香港节点极易遭拒，应当切向截图显示绿灯通过的 **日本、新加坡或美国节点**。
2. **2026-08-19 长沙电信与河北联通 2Gbps · Shadowsocks 62 节点对照解读**：
   - 三网交叉对照图直观反映了地区差异：同日测试中，德国 \`01\` 节点曾在当轮出现 \`43.08 KB/s\` 的极低速个案，说明即使在同一订阅池内，亚太近距离（港/日/新）与跨欧亚冷门欧洲线表现完全不在一个量级；选购或切换节点遇到特定欧洲下载卡顿时，切勿死磕低速编号。
3. **2026-08-19 珠海联通 9Gbps · 单线程 Vless / AnyTLS 70 节点解锁图解读**：
   - 这张 Vless/AnyTLS 协议对照图揭露了两个极关键的实用细节：其一，美日港台节点对 YouTube / Netflix / Disney+ / OpenAI 普遍表现活跃，但 **新加坡分组在该轮测试中出现了“送中（CN）”标识**（即目标检测判断流量落地或关联属性偏回中国区，可能导致部分 YouTube 后台播放、广告定位于异常及部分海外服务受限）；其二，同批 \`70\` 节点中美国 \`02\` 节点同样记录到 \`1.60 KB\` 低速失败异常，证明任何大节点池里都存在局部临时故障样本，客户端使用前应先做一轮组内延迟/可用性测通筛选。
4. **2026-08-11 MAI-TEST-BOT 2.0.0-dev 批次与 2026-10-19 文字记录边界**：
   - 2026-08-11 原图提供更早时段的 Shadowsocks 连通参考，而档案里另一组 2026-10-19（香港 22ms / 529Mbps 等）纯文字数据缺少原图校验，机场鸟坚持**只把它作为历史文字线索存照，不纳入当前跨品牌对比榜单**。切忌看到别人转发的单次 500Mbps 高峰数值就认定自己家里百兆宽带在晚上 21:30 也能恒定跑满相同数字。

---

## 十一、光速云全平台客户端落地与分流防偷跑实操清单

依据光速云品牌资料，其同时支持**自研客户端**与 **Clash / Shadowrocket / VLESS 第三方通用订阅**。对于拥有多台设备的普通用户与开发者而言，优先采用开源活跃维护的第三方通用端导入，比安装单一封闭端更容易做到跨设备精细防爆流：

1. **Windows 桌面端（推荐 Clash Verge Rev 或 FlClash）**：
   - 从 [客户端大厅](/clients/#clash-verge-rev) 核对官方 GitHub Release 与安装包哈希后装机。导入光速云 Clash 订阅地址后，第一步永远是确认右上角或主页模式停留在 **「规则（Rule）」** 而非「全局（Global）」。
   - 若同时在电脑使用 Cursor、Claude Code 或终端 \`git / pip / npm\` 拉取仓库，建议在软件设置检查「TUN 模式」开关（注意关闭其他游戏加速器或公司 VPN 防冲突），并在客户端配置中给 \`openai.com\`、\`claude.ai\`、\`gemini.google.com\` 指定固定 **\`Select\` 非香港 \`1x\` 节点**（例如单一美国或日本低负荷编号），避免自动测速频繁换 IP 触发账号风控。
2. **macOS（M 系列芯片 / Intel 机器）与 iOS / iPadOS（Shadowrocket / Stash）**：
   - Mac 端装机留意系统设置「隐私与安全性 → 网络扩展」授权放行；iOS 端必须在合规外区 App Store 账号下自购 Shadowrocket 或 Stash 等正版应用壳，严禁登录网上来路不明的共享 Apple ID。
   - **极重要防爆流提示**：购买 \`99 元/年\`（每月只有 69GB）的苹果生态用户，务必把 iOS 与 macOS 上的 **iCloud 照片原图备份、App Store 自动更新系统应用、macOS 系统大版本 OTA 下载** 列入直连或关闭移动蜂窝回传——一旦夜间未屏蔽走节点上传几十 GB 相册视频，单月 69GB 额度两天就会见底。
3. **Android 端（推荐 v2rayNG / FlClash / Karing）与 OpenWrt 旁路由**：
   - 安卓端务必启用 **「分应用代理（绕过中国大陆应用）」**，把微信、支付宝、各家网上银行、高德地图、B 站与国产网盘彻底设为绕过，既解决扫码支付跳异地风控提示，又把 168GB 极速版余额实打实留给真正所需的跨网网页、学术与海外流媒体。
   - 若部署在家庭 OpenWrt（如 OpenClash 或 Nikki）供全屋访问，请给电视盒子与常用终端开启基于 IP/MAC 的轻量控制，切忌让客厅监控摄像头和国产机顶盒误接入代理网关。
4. **147 元 247GB 永久套餐的“90 天保活刷新”技巧**：
   - 如果您把光速云 147 元 247GB 套餐当作主力梯子故障时的安全备线，哪怕平时几个月用不到一次，也请在手机日历设立每 90 天一次的 **「备线更新保活测试」** 提醒：切过去点一下「更新订阅（Fetch）」并连通一条节点打开一次常见网页（全过程耗流不到 \`2 MB\`），确保备线域名与节点清单永远处于新鲜可立即救火状态，并顺手把最新剩余额度更正回 [我的订阅工作台](/workspace/)。

---

## 十二、光速云购前常见六大理解误区逐条拆解

1. **误区一：“宣传说轻量版折合 8.25 元/月，那我能不能先充 10 块钱买一个月轻量版试试？”**
   - **事实澄清**：不能。轻量版规则为 **年付 99 元一次性结清**，系统随后每周期发放 69GB；想要单月最低试错门槛，只能选择 **极速版 25 元/月** 或查看本站 [优惠与其它商业品牌对比](/compare/) 的小金额月付选项。
2. **误区二：“致敬斯诺克 147 永久套餐名字里带着永久，是不是只要交一次 147 元就终身无限免费用了？”**
   - **事实澄清**：绝对不是。“永久”对应的是这笔 **247GB 总流量包不会在月底按月度重置时间强行清零作废**；只要累计传满 247GB 即结束服务，且商业服务商也不可能做出跨越数十年的绝对永久运营担保。
3. **误区三：“定制套餐（680 元/月）写着全 IPLC + 独享原生 IP + 独立带宽，那我买 25 元极速版是不是也享有同款独享 IP？”**
   - **事实澄清**：错误外推。独享原生 IP 与独立部署带宽仅限 680 元定制档合同约定，25 元至 138 元共享月付、99 元年付与 147 元一次性包均属公共多用户共享落地环境。
4. **误区四：“官方参数里出现了最高 2.5Gbps 标称上限，所以我花 25 块买回家跑测速就一定能拉满 2500Mbps 吧？”**
   - **事实澄清**：2.5Gbps 属于个别服务器端口或节点标称上限指标，您家终端真实下载速度首先受限于您本地家宽签约带宽（如 300M / 1000M）、路由器网口规格、晚高峰跨境负荷及单线程/多线程测速协议差别。
5. **误区五：“资料写着主力套餐支持不限设备，我买一个 25 元号发给全宿舍 6 个人各回自己老家用行吗？”**
   - **事实澄清**：高危操作。“不限设备”主要便利单人同时挂电脑、手机、平板使用，而非鼓励多省市、多公网宽带并发转租共享；多地并发极易触发防滥用风控拦截。
6. **误区六：“既然光速云在本站排第一，是不是速度、价格、稳定性就比第 02 到第 34 家全面压倒性第一？”**
   - **事实澄清**：不是！本站反复公开披露：第 01–15 位排列属于 **固定商业推荐位序**，绝非客观综合性能评分第一。例如当您需要纯月付极低门坎试错或高配大单流对比时，请结合 [机场客观排行榜](/ranking/) 与 [品牌对比工具](/compare/) 按自身真实预算冷静筛选。

${renderFaqSection(faqs)}
`.trim();

    writePage(
      'brands/guangsuyun/index.md',
      {
        seoTitle: b.seoTitle,
        h1: b.h1,
        description: b.metaDescription,
        shortTitle: '光速云深度评测',
        brandName: b.name,
        categoryLabel: '第一商业主推 · S级旗舰深评',
        statusLabel: '含7档套餐与6张实测截图',
        sourceLabel: '品牌清单 V2.2 + 光速云专项资料 + MiaoKo实测图',
        schemaType: 'Article',
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        faqs,
      },
      gsyBody
    );
  } else {
    const evidenceRowsMd = bEvidence
      .map(
        (ev) =>
          `| \`${ev.testedDate}\` | ${sanitizeMdText(ev.toolFamily)} | ${sanitizeMdText(ev.protocolDisplayed)} | ${sanitizeMdText((ev.limitations || []).join('；') || '单次快照证据')} |`
      )
      .join('\n');

    const evidenceBlock = bEvidence.length > 0
      ? `\n## 实测截图证据（保留原始时间戳）\n\n本站实测图库已收录 ${b.name} 的 ${bEvidence.length} 张测试截图，下方先列出静态结构化元数据（供纯文本与搜索引擎提取），再附原始截图浏览器。\n\n| 截图采集日期 | 测试工具 | 图中显示协议 | 采样局限说明 |\n|---|---|---|---|\n${evidenceRowsMd}\n\n<EvidencePanel brand-id="${b.brandId}" title="${b.name} 节点实测与解锁截图" />\n`
      : `\n## 性能资料与证据边界\n\n${b.performanceSummary || '当前资料包暂未收录该品牌的完整可比实测截图，机场鸟绝不虚构速度数值或生成假测速图表。'}\n`;

    const featuresListMd = b.features.length
      ? b.features.slice(0, 8).map((f) => `- ${sanitizeMdText(f)}`).join('\n')
      : '- 核心特性以服务商官方页面与实际购买条款为准。';

    const priceNotesMd = b.priceNotes.length
      ? b.priceNotes.map((n) => `- ${sanitizeMdText(n)}`).join('\n')
      : '- 跨周期套餐建议结合名义流量单价与自身实际月消耗对照核算。';

    let commercialDeepBlock = '';
    if (b.isCommercial) {
      const calcPlans = bPlans.filter((p) => p.price !== null && p.price > 0 && p.trafficAmount !== null && p.trafficAmount > 0);
      const calcRowsMd = calcPlans.length
        ? calcPlans
            .map((p) => {
              const cur = p.currency === 'USD' ? '美元' : '元';
              const isYear = p.billingCycle === 'yearly';
              const isQuarter = p.billingCycle === 'quarterly';
              const isHalf = p.billingCycle === 'half_yearly';
              const cycles = isYear ? 12 : isHalf ? 6 : isQuarter ? 3 : 1;
              const isMonthlyReset = p.trafficCycle === 'monthly_reset';
              const totalPeriodTraffic = isMonthlyReset ? p.trafficAmount * cycles : p.trafficAmount;
              const cost1x = (p.price / totalPeriodTraffic).toFixed(3);
              const cost15x = ((p.price / totalPeriodTraffic) * 1.5).toFixed(3);
              const dailyQuota = isMonthlyReset ? `${(p.trafficAmount / 30).toFixed(2)} GB/天` : '不限时总量自由分配';
              const monthlyRef = cycles > 1 ? `约 ${(p.price / cycles).toFixed(2)} ${cur}/月（参考折算，不拆售）` : `${p.price} ${cur}/月`;
              return `| ${p.name} | ${p.price} ${cur}（${CYCLE_ZH[p.billingCycle] || '待核实'}） | ${monthlyRef} | ${dailyQuota} | ${cost1x} ${cur}/GB | ${cost15x} ${cur}/GB |`;
            })
            .join('\n')
        : '';

      const costTableBlock = calcRowsMd
        ? `\n### 单位流量成本与 1.5x 倍率敏感度速算表\n\n下表基于原始档案报价推算（年付折合月价仅作长期摊销参考，结账时须一次性付清；若某地区节点存在更高倍率，有效单价按实测倍率等比例上浮）：\n\n| 套餐名称 | 实付总额与周期 | 折算月参考口径 | 1x 下日均预算 | 1x 名义每 GB 单价 | 若跑 1.5x 节点等效单价 |\n|---|---|---|---|---|---|\n${calcRowsMd}\n`
        : '';

      const peerSet = new Set([b.brandId]);
      const peers = [b];
      const gsyBrand = brands.find((x) => x.brandId === 'guangsuyun');
      if (gsyBrand && !peerSet.has(gsyBrand.brandId)) {
        peerSet.add(gsyBrand.brandId);
        peers.push(gsyBrand);
      }
      for (const candidate of brands) {
        if (peers.length >= 4) break;
        if (!peerSet.has(candidate.brandId) && b.compareTargets && b.compareTargets.includes(candidate.name)) {
          peerSet.add(candidate.brandId);
          peers.push(candidate);
        }
      }
      if (peers.length < 4 && b.minMonthlyPrice !== null) {
        const sortedByPrice = [...brands]
          .filter((x) => !peerSet.has(x.brandId) && x.minMonthlyPrice !== null)
          .sort((a1, a2) => Math.abs(a1.minMonthlyPrice - b.minMonthlyPrice) - Math.abs(a2.minMonthlyPrice - b.minMonthlyPrice));
        for (const candidate of sortedByPrice) {
          if (peers.length >= 4) break;
          peerSet.add(candidate.brandId);
          peers.push(candidate);
        }
      }
      const peerRowsMd = peers
        .map((p) => {
          const pEvCount = evidenceImages.filter((ev) => ev.brandId === p.brandId).length;
          return `| [${p.name}](${p.canonicalUrl}) | ${p.minMonthlyPrice !== null ? `${p.minMonthlyPrice} 元` : '见详情页'} | ${p.minYearlyPrice !== null ? `${p.minYearlyPrice} 元` : '未单列'} | ${p.minOneTimePrice !== null ? `${p.minOneTimePrice} 元` : '无/未知'} | ${sanitizeMdText((p.deviceLimitNote || p.clientSummary || '以官方面板为准').slice(0, 40))} | ${pEvCount > 0 ? `${pEvCount} 张原图` : '暂无原图'} |`;
        })
        .join('\n');

      commercialDeepBlock = `
${costTableBlock}
## 同价位竞品四方同口径对照

为方便您把 ${b.name} 放进同价格带或相近周期结构里做理性评估，下表将其与第一主推光速云及可比品牌并列对照（仅比较资料期价格、周期结构与留档证据，不作主观速度排名）：

| 品牌名称 | 资料月付起 | 资料年付起 | 资料一次性起 | 设备与客户端资料摘要 | 实测图留档 |
|---|---|---|---|---|---|
${peerRowsMd}

## 适用人群边界与续费前四步核查清单

- **优先考虑评估的群体**：${sanitizeMdText(b.recommendedReaders || '预算与付款周期匹配其主力套餐结构的用户')}。
- **暂不建议直接下单的情况**：${sanitizeMdText(b.cautionNotes || '强依赖未经证实的特定原生解锁能力、或需要跨月不限速保证的业务场景')}。
- **第 1 步（购前验证客户端）**：对照 ${sanitizeMdText(b.clientSummary || '官网支持格式')}，提前在 [客户端大厅](/clients/) 核实当前设备内核是否原生支持，避免付完款才发现封闭端缺失自己所用系统版本。
- **第 2 步（实盘核算首期成本）**：若档案记录含优惠信息（${sanitizeMdText(b.couponNote || (b.couponCode ? `参考码 ${b.couponCode}` : '当前档案未单列专用优惠码'))}），务必在支付确认页盯住实际扣款金额与折算适用范围，首月只做短周期小额验证。
- **第 3 步（72 小时记录消耗指纹）**：导入客户端并锁定 Rule 规则分流后，运行 3 天对比面板扣费与本机记录，核实是否存在未标注倍率或国内同步偷跑。
- **第 4 步（续费前 T-5 天复盘）**：在 [我的订阅工作台](/workspace/) 导出过去一周期的实耗均值，若月利用率低于 30% 及时降档或评估轻量/一次性替代，高于 90% 再上调配额。
`;
    }

    const body = `
${b.affiliateUrl ? `<AffiliateCTA brand-name="${b.name}" url="${b.affiliateUrl}" ${b.couponCode ? `coupon-code="${b.couponCode}"` : ''} />` : ''}

## 核心结论（Answer-First）

${sanitizeMdText(b.answerFirst)}

- **收录定位**：${tierZh}（第 ${String(b.rankOrder).padStart(2, '0')} 号档案，排序仅反映收录与商业约定，不代表客观速度或安全排名）。
- **核心研究焦点**：${sanitizeMdText(b.thesis || b.infoGap || '套餐计费周期、流量额度与客户端兼容性核对')}。
- **目标参考读者**：${sanitizeMdText(b.recommendedReaders || '需要对比不同计费周期与流量额度的用户')}。

## 套餐价格与流量周期实录

${planRowsMd}

### 价格口径与核算提醒

${priceNotesMd}

## 线路、协议与客户端使用条件

- **线路与地区资料**：${sanitizeMdText(b.networkSummary || '资料未详细列出专线或完整地区列表，购买前需自行确认。')}
- **客户端与设备权益**：${sanitizeMdText(b.clientSummary || '具体第三方订阅支持与同时在线设备数以商家控制台说明为准。')}
- **AI 与流媒体资料声明**：${sanitizeMdText(b.availabilitySummary || '未提供独立测试验证，实际可用性随节点与平台风控变动。')}

### 档案要点摘录

${featuresListMd}
${evidenceBlock}
${commercialDeepBlock}
## 购买前限制核对与横向比较

- **重点核对限制**：${sanitizeMdText(b.limitations || '当前档案未提供完整退款条款与实时在售核验，建议优先选择短周期试错。')}
- **不宜直接采用的情形**：${sanitizeMdText(b.cautionNotes || '若需求高度依赖未经实测证实的特定解锁能力或长期承诺，建议先行核实再购买。')}
- **建议横向比较对象**：${sanitizeMdText(b.compareTargets || '建议在品牌比较工具中挑选同价格带套餐对比。')} 您也可以直接使用 [品牌与套餐对比工具](/compare/) 或打开 [流量预算计算器](/traffic/calculator/) 测算真实每日成本，购买后可在 [我的订阅工作台](/workspace/) 登记续费提醒。

${renderFaqSection(faqs)}
`.trim();

    writePage(
      `brands/${b.slug}/index.md`,
      {
        seoTitle: b.seoTitle,
        h1: b.h1,
        description: b.metaDescription,
        shortTitle: `${b.name}评测`,
        brandName: b.name,
        categoryLabel: tierZh,
        statusLabel: bEvidence.length > 0 ? '含实测截图证据' : '原始资料待实时核验',
        sourceLabel: '推广机场品牌清单 V2.2',
        schemaType: 'Article',
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        faqs,
      },
      body
    );
  }
}

// =====================================================================
// 03. 运行全站 8 大一级/二级专题集群生成（共 45 篇万字级深度内容）
// =====================================================================
generateRecommendCluster();
generateJourneyCluster();
generateBrandsHubCluster();
generateWorkspaceCluster();
generateTrafficPricingCluster();
generateClientsCluster();
generateNetworkObserveCluster();
generateAiResourcesCluster();

// =====================================================================
// 04. 13 个可信度、合规、政策与基础设施页面
// =====================================================================
const trustPages = [
  {
    path: 'about/index.md',
    title: '关于机场鸟（jichangn.homes）｜独立网络科技媒体与订阅生活指南',
    h1: '关于机场鸟：定位、团队职责与独立价值体系',
    short: '关于我们',
    desc: '介绍机场鸟的品牌定位、三大内容体系、N-Journey 与 N-Nest 核心理念及官方联系方式。',
    body: `
**机场鸟**（\`jichangn.homes\`）定位为独立中文网络科技媒体与轻量网络生活指南，品牌口号为「${identity.tagline}」。

我们不仅提供 34 家机场品牌档案与套餐价格对照，更着眼于用户在真实购买之后的全周期刚需：**设备与客户端准备、日常流量预算测算、本地隐私账本管理、故障低风险排查与续费前冷静核查**。

- **第一商业主推**：光速云（固定展示位，与其他商业推广统一做清晰利益披露）。
- **唯一官方联系入口**：Telegram [${identity.telegramHandle}](${identity.telegramUrl})。
`,
  },
  {
    path: 'methodology/index.md',
    title: '研究方法与数据治理规范｜机场鸟',
    h1: '研究方法：数据分类、证据分级与核验流程说明',
    short: '研究方法',
    desc: '公开机场鸟如何区隔实测截图、品牌官方资料、商业信息与编辑判断，以及事实冲突的处理规范。',
    body: `
机场鸟在内容与数据治理上执行严格的“四类事实分栏”原则：

1. **实测截图证据**：仅指保留原始测试日期、工具版本、节点与协议快照的图片资产（本站当前共收录 24 张）。单次快照只证明当时测试环境，不外推为长期稳定承诺。
2. **服务商与原始档案资料**：价格、流量、线路架构（IEPL/IPLC）等若源自商家页面或资料整理，均明确标注资料日期与待实时核验属性。
3. **商业推广信息**：优惠码、推荐次序与注册入口统一登记来源并独立披露，绝不干涉客观价格表。
4. **编辑分析与数学估算**：流量单价、日均预算、多设备消耗均采用透明可复算公式，未知字段一律标记为未知而非填充默认值 0 或 1 倍。
`,
  },
  {
    path: 'editorial-policy/index.md',
    title: '编辑原则与内容规范｜机场鸟',
    h1: '编辑原则：独立评测口径、拒绝虚假评测与内容纠错承诺',
    short: '编辑原则',
    desc: '阐述机场鸟 Answer-First 写作标准、禁止编造测试数据与虚构用户评价的内部编辑守则。',
    body: `
- **Answer-First 先给结论**：所有指南与评测开篇直陈核心结论、数值、单位、周期与边界限制。
- **零虚假内容**：绝不编造“亲测晚高峰秒开”“全站五星推荐”或虚构购买评价数量。
- **商业与编辑分离**：商业推荐顺位与推广佣金不决定技术百科结论、故障排查建议或品牌横评工具的排序。
`,
  },
  {
    path: 'disclosure/index.md',
    title: '商业推广关系与联盟链接说明｜机场鸟',
    h1: '商业推广说明：推广链接披露、固定推荐位与中立工具边界',
    short: '商业推广说明',
    desc: '公开披露机场鸟网站中的商业推广链接标识、返佣关系及固定推荐位规则。',
    body: `
机场鸟作为免费公开运营的中文网络科技指南，网站部分品牌登记入口包含联盟推广参数（例如光速云、Roxi 及品牌清单内所列商家入口）。

- 所有商业推广链接在 HTML 代码中均强制携带 \`rel="nofollow sponsored noopener"\`，且在界面相邻处展示提示文本。
- 您通过本站链接注册并消费可能为本站带来一定比例推广佣金，但这**不会增加您的购买价格**。
- 站内所有工具（包括订阅工作台、流量计算器、品牌比较工具与客户端筛选）**完全免费向所有访客开放**，不存在“必须先购买某机场才解锁功能”的强制门槛。
`,
  },
  {
    path: 'privacy/index.md',
    title: '隐私政策与本地数据存储说明｜机场鸟',
    h1: '隐私政策：纯本地工作台存储、零数据上传与导入安全机制',
    short: '隐私政策',
    desc: '详述机场鸟我的订阅工作台如何仅在浏览器 localStorage 运行，不上传私人记录、不用作追踪分析，及 JSON 导入安全规范。',
    body: `
1. **个人订阅记录纯本地存储**：您在 [我的订阅工作台](/workspace/) 录入的所有订阅名称、金额、日期与备注，仅保存在您当前浏览器的 \`localStorage\` 中。机场鸟没有后端用户表，不会向任何服务器上传您的个人消费记录。
2. **不收录进搜索与分析**：工作台表单及个人数据不会进入站内 Pagefind 全文搜索，也不会被打包进任何静态页面或第三方分析脚本。
3. **JSON 导入导出安全**：导入时仅在本地解析 JSON，限制单文件 512KB、校验字段类型并过滤潜在 HTML 危险字符，绝不执行输入内容中的代码。导出内容不含任何密码或真实订阅 URL。
4. **本地缓存风险提醒**：主动清理浏览器数据或使用无痕模式关闭窗口会清除本地保存的记录，建议定期使用工作台的“导出 JSON”自行备份。
`,
  },
  {
    path: 'terms/index.md',
    title: '服务条款｜机场鸟',
    h1: '服务条款：网站使用范围、外部链接与内容引用规范',
    short: '服务条款',
    desc: '明确机场鸟提供的资讯工具性质、对第三方服务商的控制边界及合理使用原则。',
    body: `
- 机场鸟仅提供网络技术科普、公开资料整理及浏览器端辅助计算与记录工具，本站**自身不运营、不销售任何机场节点或代理网络服务**。
- 用户通过外链跳转至第三方机场官网或开源软件仓库后的所有交互、付款与服务使用，均受该第三方服务条款及适用法律法规约束。
- 未经允许不得批量镜像抓取本站原创深度评测与定制图表。
`,
  },
  {
    path: 'disclaimer/index.md',
    title: '免责声明｜机场鸟',
    h1: '免责声明：价格时效、实测局限性与合规使用边界',
    short: '免责声明',
    desc: '声明本站价格、测速与解锁截图的时效局限，以及对软件和网络服务的合规使用要求。',
    body: `
1. **价格与权益变更风险**：所有机场套餐价格、流量额度、优惠码及地区列表随时可能随服务商调整而变化，请以下单时官方页面为准。
2. **实测截图时效局限**：本站展示的 24 张节点测速与流媒体解锁截图仅记录拍摄当下的试验结果，不保证您购买后在自身本地宽带下获得同样速率或解锁效果。
3. **合法合规原则**：请严格遵守所在地法律与目标服务平台规定使用网络工具与 AI 创作资源。
`,
  },
  {
    path: 'corrections/index.md',
    title: '内容纠错与事实更新机制｜机场鸟',
    h1: '内容纠错：发现套餐涨价、链接失效或事实错漏的反馈通道',
    short: '内容纠错',
    desc: '提供品牌套餐变动、测速核验或页面排版错误的纠错提交方式及响应原则。',
    body: `
由于机场产品价格与可用域名变动较快，如果您发现某一品牌的套餐已下架、价格变更、推广入口失效或某款客户端官方地址迁移，欢迎随时提供截图或官方出处：

- **联系渠道**：Telegram [${identity.telegramHandle}](${identity.telegramUrl})
- **处理原则**：核实后我们将直接在对应品牌档案与更新记录中注明更正日期与原因，不会静默删改历史矛盾。
`,
  },
  {
    path: 'changelog/index.md',
    title: '全站更新记录｜机场鸟',
    h1: '更新记录：机场鸟全站建设、资料导入与核验日志',
    short: '更新记录',
    desc: '按 YYYY-MM-DD 格式记录机场鸟从建站初始化到资料入库、功能上线与审计修复的真实历程。',
    body: `
## 2026-12-14

- 完成机场鸟（\`jichangn.homes\`）Feather Flow 羽翼轻科技原创视觉主题与飞鸟 SVG 品牌资产构建。
- 完整导入 34 家机场品牌（含 15 家商业推荐与 19 家普通收录）、231 条原始价格行、28 款代理客户端、45 款 AI 工具、48 份免费资源、40 款 AI 短剧工具。
- 入库 24 张实测与解锁原始截图（含 2026-08-11 批次、补充截图及光速云 2026-08-19 5 张 MiaoKo 截图），同步生成无损原图索引与 WebP 浏览版。
- 全面升级全部 45 个一二级专题群集页面至万字级实战决策手册，搭配顶部全宽交互工具、桌面双栏吸顶目录与 ScrollSpy、移动端可折叠目录及线性上下篇导读。
- 完成 Pagefind 搜索主体降噪与 \`category\` 原生分类筛选、重型交互工具异步拆包、14 家重点商业品牌深评深化、真实多时间点价格走势组件（含基线诚实声明与快照 CLI 脚本），并按生产就绪默认开启 \`INDEXABLE !== 'false'\`（可通过 \`INDEXABLE=false\` 随时锁定预发布环境）。
`,
  },
  {
    path: 'contact/index.md',
    title: '联系方式｜机场鸟',
    h1: '联系机场鸟：Telegram 官方联络与商务合作边界',
    short: '联系方式',
    desc: '提供机场鸟唯一官方 Telegram 联系方式 @XXFF555333 及联系注意事项。',
    body: `
如需反馈页面事实错误、补充品牌最新套餐资料或沟通合规推广事宜，请通过唯一官方频道联络：

- **Telegram**：${identity.telegramHandle}
- **直达链接**：[打开 Telegram 会话](${identity.telegramUrl})

> 安全提示：机场鸟站长绝不会向您索要任何个人机场订阅链接、账号密码或验证码；请勿通过工作台以外的其他表单发送私人凭据。
`,
  },
  {
    path: 'sitemap/index.md',
    title: 'HTML 网站地图｜机场鸟',
    h1: '全站 HTML 网站地图：所有核心专题与 34 家品牌直达索引',
    short: 'HTML 网站地图',
    categoryLabel: '全站导航',
    schemaType: 'CollectionPage',
    fullWidth: true,
    desc: '直观浏览机场鸟全部主干栏目、工具入口、34 家机场品牌页面及政策中心。',
    body: `
## 核心栏目与交互工具

- [首页](/) ｜ [全站 34 家机场品牌数据库](/brands/)
- [机场推荐](/recommend/) ｜ [机场排行榜](/ranking/) ｜ [品牌与套餐对比](/compare/) ｜ [优惠与入口](/offers/)
- [订阅使用旅程总览](/journey/)（[认识机场](/journey/getting-started/) · [选择机场](/journey/choosing/) · [设备准备](/journey/device-setup/) · [日常使用](/journey/daily-use/) · [使用管理](/journey/management/) · [故障维护](/journey/troubleshooting/) · [续费调整](/journey/renewal/)）
- [我的订阅工作台](/workspace/)
- [流量研究总览](/traffic/) ｜ [流量计算器](/traffic/calculator/) ｜ [月度预算](/traffic/budget/) ｜ [流量倍率](/traffic/multiplier/) ｜ [多设备流量](/traffic/multi-device/)
- [套餐价格总库（231条）](/pricing/) ｜ [历史价格](/pricing/history/) ｜ [一次性流量研究](/pricing/one-time/)
- [28款代理客户端大全](/clients/)（[Windows](/clients/windows/) · [macOS](/clients/macos/) · [Android](/clients/android/) · [iOS](/clients/ios/) · [Linux](/clients/linux/) · [OpenWrt](/clients/openwrt/)） ｜ [设备连接准备](/connect/)
- [网络百科](/knowledge/) ｜ [线路协议百科](/network/) ｜ [性能观测（24张实测图）](/observe/) ｜ [故障诊断](/diagnostics/) ｜ [备用网络](/backup/) ｜ [风险情报](/intel/) ｜ [实用教程](/guides/) ｜ [应用场景](/scenarios/)
- [45款 AI 工具知识库](/ai/) ｜ [AI 网络边界](/ai/network-guide/) ｜ [AI 短剧与漫剧](/ai/short-drama/)（[工作流](/ai/short-drama/workflow/) · [短剧成本](/ai/short-drama/cost/) · [版权边界](/ai/short-drama/rights/)） ｜ [48份免费资源](/resources/)

## 34 家机场品牌页面

${brands.map((b) => `- [#${String(b.rankOrder).padStart(2, '0')} ${b.name}](${b.canonicalUrl})`).join('\n')}

## 可信度与政策中心

- [关于我们](/about/) ｜ [研究方法](/methodology/) ｜ [编辑原则](/editorial-policy/) ｜ [商业推广说明](/disclosure/) ｜ [隐私政策](/privacy/) ｜ [服务条款](/terms/) ｜ [免责声明](/disclaimer/) ｜ [内容纠错](/corrections/) ｜ [更新记录](/changelog/) ｜ [联系方式](/contact/) ｜ [站内搜索说明](/search/)
`,
  },
  {
    path: 'search/index.md',
    title: '全站搜索（Pagefind 中文全文检索）｜机场鸟',
    h1: '全站全文搜索：品牌、套餐、客户端、协议与故障问答检索',
    short: '站内搜索',
    noindex: true,
    desc: '通过顶部导航“搜索”按钮或快捷键 Cmd/Ctrl + K 打开机场鸟中文全文搜索。',
    body: `
<div data-pagefind-ignore="all">

请点击页面右上角的 **搜索** 按钮（或按下键盘快捷键 \`Cmd/Ctrl + K\`）打开全文检索面板。

支持按中文与英文检索：\`光速云\`、\`Roxi\`、\`247GB\`、\`99元年付\`、\`Clash\`、\`Shadowrocket\`、\`IEPL\`、\`IPLC\`、\`VLESS\`、\`节点超时\`、\`AI短剧\`、\`免费资源\` 等内容；如果暂未输入搜索词，也可以直接浏览 [HTML 网站地图](/sitemap/)。

</div>
`,
  },
  {
    path: '404.md',
    title: '页面未找到（404）｜机场鸟',
    layout: 'not-found',
    noindex: true,
    desc: '您访问的页面不存在或已被移除，请返回机场鸟首页继续浏览。',
    body: '页面未找到。',
  },
];

for (const tp of trustPages) {
  writePage(
    tp.path,
    {
      seoTitle: tp.title,
      h1: tp.h1,
      description: tp.desc,
      shortTitle: tp.short,
      layout: tp.layout,
      noindex: tp.noindex,
      fullWidth: tp.fullWidth,
      categoryLabel: tp.categoryLabel || '站点信任与合规',
      schemaType: tp.schemaType || 'WebPage',
      datePublished: '2026-12-14',
      dateModified: '2026-12-14',
    },
    tp.body
  );
}

console.log(`All content clusters regenerated cleanly. Brands=${brands.length}, Total entities=${stats.rawArchiveCounts.totalRawEntities}`);
