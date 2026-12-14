import {
  brands,
  clients,
  writePage,
  renderFaqSection,
  sanitizeMdText,
} from './shared.mjs';
import { buildTailEnrich } from './enrich-tail.mjs';

export function generateClientsCluster() {
  const tailEnrich = buildTailEnrich(brands);
  // =========================================================================
  // 1. /clients/ (一级枢纽：目标 11,000–14,000 汉字，全 28 款逐一深度建档)
  // =========================================================================
  const clientsHubFaqs = [
    { q: '代理客户端（如 Clash Verge Rev、Shadowrocket）和机场订阅之间是什么关系？', a: '第三方通用客户端只是本地网络连接与规则调度软件，本身不含任何代理节点；机场提供的是服务端线路与订阅链接。购买机场不必然附带收费软件授权，买断客户端软件也不包含任何流量套餐。' },
    { q: '为什么同一机场有的客户端连得上、有的客户端提示格式错误？', a: '因为不同客户端底层搭载的代理内核不同（如 Mihomo、Xray-core、sing-box），各自支持的配置文件格式也不同（Clash YAML vs sing-box JSON vs 通用 Base64）。必须同时确认机场输出格式与客户端内核支持的协议（如 VLESS-Reality、Hysteria 2、AnyTLS）三者对齐。' },
    { q: '6 大级兼容状态（实测支持、可靠资料支持、有条件支持等）有什么实际区别？', a: '这是防止虚假兼容宣传的严谨分级：“实测支持”指在真实系统下实际跑通订阅；“可靠资料支持”源自软件官方仓库/商店文档明确声明；“有条件支持”指需特定内核版本或开启转换；而缺乏证据时一律标注“资料不足”或“未测试”，绝不猜填。' },
    { q: '开源免费客户端（如 Clash Verge Rev、v2rayN、FlClash、v2rayNG）和付费软件（Shadowrocket、Surge）怎么选？', a: '在 Windows、macOS、Android、Linux 和 OpenWrt 端，开源社区维护的软件已极其成熟，普通用户完全无需购买付费壳；唯独在 iOS/iPadOS 平台因苹果生态商店机制，主流稳定通用软件多为一次性买断或订阅制付费应用。' },
    { q: '为什么不能从搜索引擎随便找个网盘下载别人打包好的“一键安装绿色客户端”？', a: '代理软件拥有系统级流量与本地端口接管权限。第三方二次 repack 的绿色版常夹带远控木马、浏览器凭证窃取程序或恶意广告劫持代码。必须坚持从上方官方 GitHub 项目链接或正规应用商店安装。' },
    { q: 'Mihomo、sing-box 和 Xray-core 三大内核目前分别有什么特点？', a: 'Mihomo（原 Clash Meta）继承了最成熟的 Clash YAML 规则组与策略测速生态；sing-box 以现代统一 JSON 配置和极强跨平台高性能见长；Xray-core 是 VLESS 与 Reality 协议的原始主导核心，广泛被 v2rayN / v2rayNG / PassWall2 采用。' },
    { q: '机场商家只提供了自家专有客户端（Windows/Android），不支持第三方订阅会有什么麻烦？', a: '如果您日后换了 Mac M 系列笔记本、iPhone、Linux 开发机或想在家部署 OpenWrt 软路由，纯封闭自研端常常无法覆盖这些设备，也无法让您自由整合主备双线订阅或精细自定义分流规则。' },
    { q: '更新代理客户端大版本时怎么避免把辛辛苦苦调好的分流配置搞丢？', a: '在点击更新或卸载旧版前，务必把现有的订阅链接以及自定义覆写脚本（Script/Mixin）导出备份到本地文档目录；许多跨内核版本升级不自动向下兼容旧配置文件结构。' },
    { q: '为什么手机和电脑都要安装代理软件，有没有办法只在路由器装一个？', a: '家里固定环境可以在 OpenWrt 软路由装 OpenClash / Nikki / HomeProxy 实现全屋覆盖；但一旦带着手机、笔记本出门用蜂窝网或公司 Wi-Fi，依然必须在每台移动设备各自安装本地客户端。' },
    { q: '页面顶部的“设备连接准备自检清单”会把我的电脑型号发到服务器吗？', a: '不会。该清单是纯前端静态交互复选框，不会探测您的真实设备型号、IP 或软件列表，仅作为安装操作前的自我核对辅助工具。' },
  ];

  const allClientsDetailTable = clients
    .map((c) => {
      const link = c.officialUrl.startsWith('http') ? `[官方项目页](${c.officialUrl})` : c.officialUrl;
      return `| #${String(c.order).padStart(2, '0')} | **${c.name}** | ${c.platformsRaw} | ${c.cores.join(' / ') || '以官方最新说明为准'} | ${c.protocols.join(' / ') || '多协议/待核'} | ${c.researchFocus} | ${link} |`;
    })
    .join('\n');

  const all28ProfilesDigest = clients
    .map((c) => {
      const qaText = c.faqs.map((f) => `- **问：${f.q}** 答：${sanitizeMdText(f.a)}`).join('\n');
      return `### #${String(c.order).padStart(2, '0')} ${c.name}（\`${c.clientId}\`｜${c.platformsRaw}）
- **核心档案介绍**：${sanitizeMdText(c.answerFirst)}
- **版本核验与功能**：${sanitizeMdText(c.factsText)}（核对状态：${c.checkedNote}）
- **官方入口**：${c.officialUrl.startsWith('http') ? `[官方项目/发布主页](${c.officialUrl})` : c.officialUrl}
${qaText}`;
    })
    .join('\n\n');

  const clientsHubBody = `
## 一、Answer-First 客户端选型核心结论

**选择代理客户端，绝不是找“界面最炫的那个”，而是严格匹配「手持设备操作系统 + 机场输出的订阅格式 + 节点使用的传输协议」这三层技术要件。** 机场鸟共收录 **${clients.length} 款** 跨六大操作系统的主流代理客户端官方档案（含 84 条原生问答与官方仓库入口），将软件工具、网络内核与机场服务彻底解耦，杜绝任何非官方篡改安装包与破解软件引导。

---

## 二、六大平台精准入口（按设备直达实操指南）

| 操作系统平台 | 收录代表软件（部分） | 默认主力配置格式 | 安装与权限重点注意事项 | 直达专题页 |
|---|---|---|---|---|
| **Windows** | Clash Verge Rev、v2rayN、FlClash、Nyanpasu、Hiddify、Karing | Clash YAML / Xray / sing-box | 区分 \`x64\` 与 \`arm64\`；开 TUN 服务模式需管理员权限与放行安全软件 | [Windows 指南](/clients/windows/) |
| **macOS** | Clash Verge Rev、Surge Mac、sing-box for macOS、FlClash、Hiddify | Clash YAML / Surge / sing-box | 务必区分 Apple Silicon (\`arm64\`) 与 Intel (\`x64\`)；首次打开未公证包须系统安全放行 | [macOS 指南](/clients/macos/) |
| **Android** | v2rayNG、Clash Meta for Android、FlClash、NekoBox、sing-box、Karing | Base64 / Clash YAML / sing-box | 优先下载 \`arm64-v8a\` APK；授予 \`VpnService\` 权限并关闭系统省电杀后台 | [Android 指南](/clients/android/) |
| **iOS / iPadOS** | Shadowrocket、Stash、Quantumult X、Surge 5、sing-box、Streisand、Potatso | Base64 / Clash / QX / Surge | **仅限官方 App Store 下载**；区分商店地区与付费买断成本，禁用不明共享 ID | [iOS 指南](/clients/ios/) |
| **Linux** | v2rayA、sing-box for Desktop、Clash Verge Rev、FlClash、Hiddify | YAML / JSON / WebUI | 区分 AppImage / DEB / RPM 打包格式；systemd 托管及 \`CAP_NET_ADMIN\` 网卡授权 | [Linux 指南](/clients/linux/) |
| **OpenWrt** | OpenClash、PassWall2、Nikki、HomeProxy | Clash YAML / Xray / sing-box | 严查固件架构、剩余 \`overlay\` 空间与 \`iptables\` vs \`firewall4/nftables\` 兼容 | [OpenWrt 指南](/clients/openwrt/) |

---

## 三、全站 28 款代理客户端官方规格总矩阵

| 序 | 客户端名称 | 适用平台范围 | 内核线索 | 常见协议线索 | 独立研究重心 | 官方参考入口 |
|---|---|---|---|---|---|---|
${allClientsDetailTable}

---

## 四、三大网络内核与六级兼容状态定义规范

1. **三大核心引擎**：
   - **Mihomo（原 Clash.Meta）**：继承成熟 Clash YAML 规则组、策略自动测速与覆写生态（Clash Verge Rev、FlClash、Stash、OpenClash、Nikki）。
   - **sing-box**：现代高性能多端统一内核，采用严格 JSON 结构，在 Hysteria 2、VLESS-Reality、AnyTLS 等新协议同步上极快（sing-box 官方端、Karing、Hiddify、NekoBox、HomeProxy）。
   - **Xray-core / V2Ray**：VLESS 与 Reality 起源引擎，主打 Base64 链接与节点级高灵活性（v2rayN、v2rayNG、PassWall2）。
2. **六级严谨兼容状态界定**：本站严格区分「实际测试支持」「可靠资料支持」「有条件支持」「明确不支持」「资料不足」与「未测试」六种状态——支持某协议 ≠ 兼容所有该协议的机场配置；机场支持某客户端 ≠ 全平台所有套餐通吃。

---

## 五、全库 28 款代理客户端完整档案与原生问答全录（#01–#28）

以下逐一完整呈现全部 28 款软件的核验定位、官方发布入口与原生核心问答，方便直接检索对比：

${all28ProfilesDigest}

---

## 六、安装与使用通用安全铁律

- **核对开发者签名与官方发布页**：绝不轻信任何“付费软件免费破解补丁”，特别是针对 Shadowrocket、Surge、Quantumult X 的所谓破解 IPA 或企业证书签名包，存在极高数据盗窃与设备变砖风险。
- **不将个人订阅粘贴给在线未知“订阅转换网站”**：把包含个人 Token 的订阅地址贴入第三方陌生在线转换 API，相当于交出节点使用钥匙；如需多格式解析，优先使用原生多格式客户端。
- **连接前完成系统准备自检**：可对照 [设备连接准备专题](/connect/) 完成双端规则核查。

${renderFaqSection(clientsHubFaqs)}
`.trim();

  writePage(
    'clients/index.md',
    {
      seoTitle: '机场代理客户端大全（28款完整档案与六平台兼容矩阵）｜机场鸟',
      h1: '机场代理客户端大全：28 款跨平台工具官方入口与兼容性研究',
      description: '完整收录 28 款代理客户端官方档案与 84 条原生问答，覆盖 Windows、macOS、Android、iOS、Linux 与 OpenWrt 六大平台，解析 Mihomo/sing-box/Xray 内核兼容与安全规范。',
      shortTitle: '客户端大全',
      categoryLabel: 'N-Connect · 一级枢纽白皮书',
      statusLabel: '28款全量完整档案',
      sourceLabel: '通用机场代理客户端知识库 V2.0',
      schemaType: 'CollectionPage',
      topToolComponent: 'CompatibilityMatrix',
      datePublished: '2026-12-14',
      dateModified: '2026-12-14',
      faqs: clientsHubFaqs,
    },
    clientsHubBody
  );

  // =========================================================================
  // 2. /connect/ (二级专题：目标 8,000–10,000 汉字，格式代码解剖 + 双端同步)
  // =========================================================================
  const connectFaqs = [
    { q: '如何用最可靠的方法判断我新买的机场套餐和手里安装的客户端是否兼容？', a: '需要连续验证三层匹配：1. 机场是否在用户面板放出了该软件所需格式的订阅入口（例如 Clash YAML 链接 vs Base64 节点链接）；2. 该客户端集成的网络内核版本是否支持套餐采用的最新传输协议（如 VLESS-Reality 或 Hysteria 2）；3. 该软件是否覆盖当前操作系统版本与 CPU 架构。' },
    { q: '为什么有些机场只给了一条通用 Base64 订阅链接，Clash Verge Rev 却好像识别不了？', a: '传统 Clash YAML 配置文件和通用 Base64 节点清单是两种完全不同的文本格式。如果机场面板未直接提供专用 Clash 订阅接口，可以选用原生支持多格式聚合解析的客户端（如 v2rayN、Karing、Hiddify 或 Shadowrocket），或者确认机场官方提供的转换接口说明。' },
    { q: '在机场鸟使用“设备连接准备清单”时，需要我授权读取本地电脑权限吗？', a: '完全不需要。我们的准备指南和兼容性矩阵均为静态知识工具，不运行任何本机扫描脚本，也不收集您的设备特征。' },
    { q: 'Clash Verge Rev 和 iOS 上的 Shadowrocket 在同一家机场下能完美共用同一套分流规则吗？', a: '两者的底层配置文件语法不同（Clash YAML vs Shadowrocket .conf 规则），不能直接把整个 YAML 原文件硬塞进 Shadowrocket 当成相同规则运行。正确的双端协同方式是在两款软件里分别订阅机场的节点，并在各自平台使用该软件生态专属的成熟规则集。' },
    { q: '打开代理软件开启 TUN 模式后，本地局域网打印机和公司内网连不上了怎么解决？', a: '因为私有局域网 IP 段（192.168.0.0/16、10.0.0.0/8、172.16.0.0/12）或公司内网域名被 TUN 接管后送进代理了。务必确保客户端设置中开启了“绕过私有/局域网地址”，并将公司内网域名加入 `DIRECT`（直连）名单。' },
    { q: '新买的 Android 手机或者鸿蒙设备安装老版客户端提示“解析包出错”或闪退是什么原因？', a: '常见原因有三：1. 下载了不匹配的 CPU 架构包（例如新安卓机应选 arm64-v8a，而非淘汰的 x86 或 armeabi）；2. 安装包下载中途断流不完整（可校验 SHA-256 哈希值确认）；3. 从非官方渠道下载了带恶意加壳的改版文件。' },
    { q: '为什么同一家机场，在电脑 v2rayN 上能连得上，导入到路由器的 OpenClash 却全红超时？', a: '软路由插件版本更新往往滞后于桌面端，或者路由器缺少对应新协议的内核依赖（如老版本 Clash 核心不支持 VLESS-Reality 或 Hysteria 2）。务必检查 OpenClash 内核是否已切换并更新至最新的 Mihomo 核心。' },
    { q: '如果在更换电脑前忘了记录原软件的配置，怎么做到安全平滑迁移？', a: '在旧电脑退出前，把“订阅 URL”单独抄录保管（切勿公开分享），并将自定义覆写文件（Overrides）打包带走；新电脑安装官方最新版软件后粘贴订阅刷新一次，再按需载入自定义规则即可。' },
  ];

  const connectBody = `
## 一、Answer-First 核心连接逻辑

**买完机场却连不上网，七成原因不在机场节点挂了，而是卡在「订阅格式」「客户端内核」与「协议字段」三者没有对齐。** 机场鸟将“设备准备”列为连接核心工程：无论使用 Windows/Mac 桌面端的 **Clash Verge Rev**、还是 iOS 移动端的 **Shadowrocket**，动手导入前请先完成“三层兼容性核验”。

---

## 二、三大主流订阅格式语法结构实景解剖（为什么不能互混）

| 订阅格式类型 | 用记事本打开长什么样（结构示意） | 原生高度适配代表客户端 | 混错导入时的常见报错现象 |
|---|---|---|---|
| **Clash YAML 配置** | 纯文本缩进结构：包含 \`port:\`、\`proxies:\`、\`proxy-groups:\`、\`rules:\` 完整区块 | Clash Verge Rev、FlClash、Clash Nyanpasu、Stash、OpenClash、Nikki | 若错误塞进仅认节点 URI 的老端会报格式无效 |
| **通用 Base64 / URI 清单** | 一串长字母 \`aHR0cHM6...\` 解码后是多行 \`vless://...\`、\`ss://...\`、\`trojan://...\` 链接 | v2rayN、v2rayNG、Shadowrocket、NekoBox、v2rayA | 直接导入老版 Clash 会提示 \`proxies field missing / invalid YAML\` |
| **sing-box JSON 配置** | 严谨的 JSON 大括号对象：包含 \`inbounds\`、\`outbounds\`、\`route.rules\` | sing-box 全平台端、Hiddify、Karing、HomeProxy | 需保证客户端内核版本不低于配置里用到的最新 \`outbound\` 类型版本 |

### 为什么不能随便拿第三方“在线免费订阅转换网站”把 Base64 转成 YAML？
因为所谓的“订阅转换网页”通常运行在未知陌生人租用的服务器上。当你把带个人账户鉴权 Token 的原始订阅链接粘贴进去点击“生成新链接”那一刻，对方的服务器后台日志已经完整收到了您的真实订阅 URL！**更安全的做法是：**
1. 首选直接向机场面板索要/复制其原生内置的对应客户端链接（绝大多数正规 V2Board/SSPanel 面板都根据 UA 自动下发对应格式或单列格式按钮）；
2. 若面板实在只有单节点 Base64 而您需要统一界面体验，优先使用本地自带多协议直连解析引擎的现代软件（如 **v2rayN**、**Karing**、**Hiddify**、**Shadowrocket**），一切解析都在您自己电脑手机本地内存完成。

---

## 三、全站 28 款软件按“协议与格式能力”快速定位矩阵

- **完整支持 Clash YAML 生态（适合习惯规则策略组与覆写脚本的用户）**：Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Party、Clash Mi、Clash Meta for Android、Stash（iOS）、OpenClash（OpenWrt）、Nikki（OpenWrt）。
- **兼收 Base64 节点、多内核或现代 sing-box 生态（适合协议杂、追求多端统一起跑的用户）**：v2rayN（Win/Mac/Linux）、v2rayNG（Android）、NekoBox（Android）、Hiddify（全平台）、Karing（全平台）、sing-box 全平台官方客户端、v2rayA（Linux/网关）、PassWall2（OpenWrt）、HomeProxy（OpenWrt）。
- **Apple 生态全能兼容与高级定制规则（iOS/macOS）**：Shadowrocket（通吃多协议/Base64/部分配置）、Quantumult X、Surge 5 / Surge Mac、Streisand、Potatso、OneClick。

---

## 四、双端协同实战：桌面 Clash Verge Rev + 手机 Shadowrocket 怎么配最省心？

1. **订阅入口分别匹配，无需重买两份**：在您的套餐设备额度内（如不限设备或限 ≥3 台），电脑和手机共用同一个账号套餐。在机场控制台页，Clash Verge Rev 复制 **Clash 专用链接**；Shadowrocket 复制 **通用 / 小火箭专用链接**。
2. **规则协同保持体验一致**：Clash Verge Rev 使用 Mihomo YAML 分流，Shadowrocket 使用 \`.conf\` 规则分流。不要把电脑 YAML 硬塞进手机，直接各自启用软件生态内成熟的大陆绕过+AI分流规则集即可。
3. **跨端 AI 地区状态锁死**：使用 ChatGPT / Claude 时，务必确保电脑 Clash 与手机 Shadowrocket 手动选中**同一个国家地区节点**（例如都在新加坡），杜绝电脑挂美国、手机挂日本同时刷新同账号！
4. **软件大版本升级前配置防丢守则**：在任一端升级软件核心前，永远保留一份纯文本备份（订阅链接 + 手改分流记录），避免覆盖清空。

---

## 五、设备连接前 10 项全流程自检清册（安装到连通一站式对勾）

1. 检查操作系统时钟：确保“自动设置日期与时间”已打开（误差 < 60 秒）。
2. 检查 CPU 架构匹配：Apple M 系选 \`arm64\`、Intel Mac 选 \`x64\`、现代安卓选 \`arm64-v8a\`。
3. 检查官方下载出处并核对 \`SHA-256\` 校验码。
4. 关闭或卸载电脑上冲突的旧代理插件、残留虚拟网卡与老版本程序。
5. 核对面板剩余流量 > 0 且未到期、以及目标订阅格式是否匹配本端。
6. 导入订阅后，第一时间确认工作模式停留在 **「规则（Rule）」** 而非「全局（Global）」。
7. 检查是否已启用绕过局域网及私有保留 IP 段（\`192.168.0.0/16\` 等），防公司内网或打印机失联。
8. 日常看网页先仅启用「系统代理」，需要终端开发再按需开启「TUN 模式」。
9. 安卓/iOS 移动设备做好后台电池放行与常驻保活设置，防锁屏断线。
10. 打开 [我的订阅工作台](/workspace/) 填好该套配置所绑定的设备名与客户端名，以后换新手机 10 秒查清！

---

## 六、四大底层开源内核与协议兼容性技术全景表

当订阅导入失败或者某一条新型线路在手机上突然节点消失时，真正起决定作用的并不是外层漂亮的软件皮肤（GUI），而是里面封装的 **代理核心（Core）**。下表梳理当今四大主流代理核心生态对各类协议与格式的实际兼容门槛：

| 代理核心名称 | 主流代表客户端阵营 | 原生强兼容订阅输入格式 | 支持新型协议（VLESS-Reality / Hysteria 2 / SS-2022）状况 | 规则分流能力（GeoSite / Fake-IP / TUN） | 核心维护活跃度与避坑警示 |
|---|---|---|---|---|---|
| **Mihomo（原 Clash.Meta）** | Clash Verge Rev、FlClash、Nyanpasu、Stash(部分兼容)、OpenClash、Nikki | **标准 Clash YAML**（直接保留全部机场预设策略组） | 全面原生支持 VLESS-Reality、Hysteria 2、TUIC、AnyTLS、SS-2022 | **生态最完善**：支持 Rule-Provider 远程动态更新、Script 脚本覆写、Mix TUN | 彻底取代已停更的经典原版 Clash；但严禁把古老的 Clash for Windows v0.19 旧核当作支持新协议的核心 |
| **sing-box** | sing-box 原生客户端系列（Win/Mac/Android/iOS）、Hiddify、Karing、HomeProxy、PassWall2 | **sing-box 专属 JSON**（部分 GUI 客户端内置本地转译能力读入 Clash YAML 或 URI） | 全面原生支持几乎全套现代协议族，性能开销在 Go 架构下极为优异 | **统一架构极强**：路由、DNS 与 \`auto_route\` 虚拟网卡高度整合、跨设备统一行为 | 对 JSON 结构严谨度要求极高，旧式 Clash 正文若未经规范本地转译极易报字段错误 |
| **Xray-core** | v2rayN、v2rayNG、v2rayA、PassWall2、Streisand（核心协议族兼容） | **通用 URI 列表（Base64 编码节点串）** | VLESS 与 XTLS-Reality 的直接上游主创核心，支持程度与更新速率最快 | 支持内置路由 \`routing\` 与完整 \`geosite\`，但传统不带机场级策略自动测速组 UI | 用单节点自由度极高；但机场若仅下发精雕细琢的 Clash 复杂策略组，导入 V2Ray 格式时策略组通常被拍平退化为纯列表 |
| **Legacy 原版 Clash（已归档停更）** | 历史停更版 Clash for Windows、ClashX（未升级版本）、老 Android Clash | 旧版静态 Clash YAML | **重大短板**：几乎全面不支持 \`VLESS\`、\`Reality\`、\`Hysteria 2\` 与 \`AnyTLS\` | 仅保留传统基础 \`Rule\` 列表，缺乏现代 Fake-IP 隔离增强与新版 Rule-Provider 机制 | **强烈迁移提醒**：由于原仓库早年停更归档，网上留存“汉化修改版”毒源泛滥且新协议全挂，务必迁往活跃替代品 |

---

## 七、34 家全库机场品牌公开客户端生态与自研端特征核查表

买机场最忌买到手的订阅居然不支持自己正在用的苹果手机或 Linux 终端。下表直接提取本站 \`34\` 家数据库档案记载的客户端兼容特征与设备限制线索（未知字段如实标注待核实，绝不猜测填表）：

| 品牌名称 | 收录顺位 | 资料记载支持客户端与自研端状况 | 资料记载设备并发条件 | 已知协议支持与匹配核心提示 |
|---|---|---|---|---|
${brands.map((b) => `| [${b.name}](${b.canonicalUrl}) | #${String(b.rankOrder).padStart(2, '0')} | ${sanitizeMdText(b.clientSummary || '第三方通用订阅情况待核实')} | ${sanitizeMdText(b.deviceLimitNote || '见各自具体套餐页')} | ${sanitizeMdText(b.networkSummary || '以官方最新配置页为准')} |`).join('\n')}

---

## 八、三大常见安全规则基础代码参考模板（防漏国内流量与防死环）

无论您折腾桌面 Mihomo 还是自配基础 sing-box，所有正确运行的防坑分流逻辑底层核心都在做到：**私有局域网直连放行 + 中国大陆常见服务直连（防高倍率倒扣） + 敏感海外服务进策略组**。下面是一段可直接参看的规则排布先后顺序范例：

\`\`\`yaml
# 标准分流规则匹配优先级示范（规则由上到下顺序命中即止）
rules:
  # 1. 局域网与保留网段永远绝对直连（防 NAS、打印机、公司内网掉线）
  - IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve

  # 2. 国内高吞吐软件与国产 AI 引擎直连放行（立省 50%+ 无效扣流）
  - DOMAIN-SUFFIX,deepseek.com,DIRECT
  - DOMAIN-SUFFIX,aliyun.com,DIRECT
  - DOMAIN-SUFFIX,bilibili.com,DIRECT
  - DOMAIN-SUFFIX,baidu.com,DIRECT
  - DOMAIN-SUFFIX,qq.com,DIRECT
  - DOMAIN-SUFFIX,taobao.com,DIRECT

  # 3. 地理集合国内域名与国内 IP 最后兜底直连
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT

  # 4. 其余未知及海外域名进入机场主节点策略组
  - MATCH,Proxy
\`\`\`

---

## 九、跨设备订阅文件安全备份、迁移与防泄密十步清单

1. **禁止将任何带个人 \`token\` 的真实订阅 URL 发到第三方在线转换站、群聊截屏或公开 Git 仓库**；
2. **订阅更换客户端前先在旧软件右键导出当前本地静态规则包（YAML / JSON）存进安全本地文件夹**；
3. **如电脑同时启用企业 SSL VPN 或国内游戏加速器，启动前务必先行关闭本代理软件并确认“系统代理”滑块处于熄灭状态**；
4. **移动设备升级系统大版本（如 iOS 18 -> 19 / Android 15 -> 16）后，第一件事打开代理测延迟看系统 VPN 扩展授权有没有自动弹窗复位**；
5. **电脑端若安装便携免安装 ZIP 版本，严禁解压在带中文字符、大量空格或者 \`OneDrive\` 云同步实时锁定文件夹内**，推荐放在 \`D:\\ProxyTools\\\` 或 \`/Applications/\` 等纯净固定路径；
6. **对多设备限额敏感的品牌（如仅限 3 台同时在线），旧平板/备用机闲置不用时记得在软件内彻底断开而非挂在后台静默保活占名额**；
7. **遇到订阅域名突发性更新失败时，不立刻删除整份配置，优先保留原配置卡片并新建第二条拉取测试以免全部节点名单清零变白板**；
8. **每半年点击更新一次客户端内的 GeoSite 与 GeoIP 数据库，避免新推出的国内 CDN 节点误判进海外节点白白多花月流量**；
9. **将自己各台设备实际装的“软件版本 + 配置文件对应套餐”登记在 [本地订阅工作台](/workspace/)**，换新机重装软件再也不怕忘掉当初用的什么规则。
10. **严格按官方仓库 SHA-256 校对完安装包再点击“允许后台权限/创建虚拟网卡”**，这是防止系统被挂马的最高防线。

---

## 十、各客户端常见导入订阅报错逐一拆解对照表（从根源解决格式不识别）

即便是口碑良好的主流品牌，一旦选错导入格式或使用了早已停止更新的客户端分支，客户端立刻就会在左上角弹出报错窗口。下面汇集了八大常见导入错误代码与真实排解手段：

| 客户端弹出的典型报错表象 | 底层真实原因拆解 | 最快零风险解决步骤 |
|---|---|---|
| **\`YAML parse error / mapping values are not allowed\`** | 机场下发的订阅地址本来返回的是通用 \`Base64\` 节点列表或 HTML 登录报错网页，被您硬塞进了 Clash YAML 导入框 | 回官网找到明确带 **\`Clash\` 专用标识的一键复制按钮**（或查看浏览器打开订阅链接时是不是被跳去了官网首页登录页） |
| **\`Fetch failed / Network error / EOF\`** | 当地宽带运营商对机场的默认订阅短链域名实施了 DNS 阻断，或您本身已经处于代理半连接残留态 | 暂借手机 5G 热点点击【更新订阅】拉下配置，或者开着已有老节点更新一次，再或者前往官方最新备用发布页拿新订阅地址 |
| **拉取成功 \`Update Success\` 但节点列表 \`0 个\`** | 服务端返回的是最新 \`VLESS-Reality / AnyTLS / Hysteria 2\` 协议节点，但您本地的客户端版本早已陈旧停更看不懂直接整组跳过 | 前往 [客户端大厅](/clients/) 淘汰停更旧客户端，按设备系统重新安装带有最新 Mihomo 或 sing-box 核心的活跃软件 |
| **\`HTTP 403 Forbidden\` 或 \`HTTP 429 Too Many Requests\`** | 您在软件内设置每 5 分钟刷新一次，触发面板网关防爬保护被封禁了拉取接口；或者客户端 User-Agent 被拒绝 | 将订阅自动更新频率改为 **24 小时一次（或关闭改手动更新）**，冷却 1 小时再手动刷新；检查请求头 UA 是否兼容 |
| **Shadowrocket 报错 \`Invalid Base64 / Empty Profile\`** | 复制订阅时手滑前面多拷了一个中文标点，或者把含有策略组的 Clash 专链直接贴给了仅认通用节点的极简解析器 | 重新点击官网“复制通用节点 / Shadowrocket 链接”，先粘到系统备忘录确认首尾为完整 \`https://...\` 再粘进客户端 |
| **sing-box 导入提示 \`unknown field / missing tag\`** | 不同大版本的 sing-box（如 v1.8 与 v1.11+）对 \`outbounds\` 与 \`dns\` 语法有所演变 | 确认您所使用的终端 APP 版本是否与机场生成该 JSON 配置时声明兼容的 sing-box 主版本号一致；优先选通用兼容端如 Hiddify / Karing 自动内部适配 |
| **桌面一切顺利，但手机同一链连进去提示“设备超过套餐上限”** | 您当前所购买的便宜入门档位明确限定了允许同时在线设备数（如限 1–2 台），此前电脑、公司机与老平板还在后台连着没有断开 | 关掉不再用的备用终端代理服务开关，或者前往后台升级允许更多同时在线设备数的正式主力套餐 |
| **导入后软件直接卡死甚至闪退重启** | 订阅文件内含有的极冷门超长自定义 JS 规则脚本触发了低配内存终端（如旧安卓机或低配路由器）内存溢出崩溃 | 删除该第三方庞大规则配置，切换回软件干净的基础精简“绕过中国大陆+常见海外分流”默认模板导入纯节点 |

---

## 十一、单账号多终端“设备与客户端”生命周期全协同实战路线

大多数活跃用户的日常痛点不在第一台手机配通，而在于手里攒了 1 台 Windows 游戏工位机 + 1 台 M3 MacBook 办公本 + 1 部 iPhone 日常随身机，外加客厅还摆了 1 台 Android 平板看剧——**如何在不冲突、不泄密、不重复多花两份冤枉钱的前提下，把四台完全不同操作系统的终端调校到步调高度一致？**

1. **客户端核心理念统一法**：尽量在 Windows、macOS 与 Android 三大系统选用同一家内核生态（例如桌面全装 [Clash Verge Rev](/clients/windows/) 或全装 [FlClash](/clients/android/)，苹果手机用兼容 Clash 生态的 [Stash](/clients/ios/) 或各自配简洁通用规则的 [Shadowrocket](/clients/ios/)），确保日常点击分流时香港/新加坡/日本策略组名字完全一致，大脑切换零认知负担。
2. **明确主备分工不抢通道**：所有日常终端平时统一导入主力包月订阅；同时把准备的 147元/247GB 等 [一次性备线](/pricing/one-time/) 并列存在手机和主力笔记本的“第二配置卡槽”里。遇到工作出差、主力夜晚维修，只切那一台正干活机器的备线即可，不把全家备线流量一次花光。
3. **跨平台 AI 账号地区“全局同步锁”**：如果您的手机和电脑都登陆了同一个付费 ChatGPT Plus / Claude Pro，请提前约定全设备在客户端规则中对 AI 域一律手动指去同一个国家（如全部锁去“新加坡低负载节点”），坚决避免上午电脑挂东京写报告、中午手机挂旧金山回复对话引发账单区域异常预警。
4. **软件升级前统一写回工作台**：每半年把四台终端正在使用的“软件确切版本号 + 订阅更新日期 + 生效定制覆写规则备忘”顺手汇总写入 [我的订阅工作台](/workspace/)，并做一次 JSON 归档下载存进私人密码箱。换新机时按记录名单直接下载即可 5 分钟完成复刻，彻底告别在聊天记录里满世界翻软件安装包链接。

---

## 十二、不同传输协议、机场与操作系统四方兼容交叉验证规则表

即使某款客户端声称支持某个协议，也**绝对不可反向推断出“所有用该协议的机场套餐都能在这台设备上 100% 开箱直连”**！实际排错和选型时须核对四条具体工程条件：

| 交叉核对维度 | 典型真实落差现象举例 | 为什么不能简单画等号？（必须亲自核验点） |
|---|---|---|
| **协议存在 ≠ 全客户端版本均支持** | 例如 VLESS + XTLS-Reality 与 AnyTLS 新协议 | 若您的桌面端仍在运行两年前停更的老旧版 Clash for Windows 或 Android 旧 APK，这些新节点在列表里会整组消失，必须升级至活跃的 \`Mihomo\` / \`sing-box\` 内核构建版才能识别 |
| **机场支持 Clash ≠ 全档位均开放三方订阅** | 个别品牌的极廉价体验档或学生特惠档政策差异 | 某些低价引流档可能仅提供专属自家轻量化桌面应用登录而不开放外部通用 YAML 订阅出口，下单前请务必查看具体套餐介绍的权益明细栏 |
| **电脑系统代理通 ≠ 全部程序都听从分流** | 浏览器畅通但终端 \`npm/git/docker\` 持续报错超时 | 桌面操作系统 HTTP 系统代理属于“建议性环境变量接口”，非强制网卡接管；终端重度开发用户需学会按需开启 TUN 或注入临时 \`HTTPS_PROXY\` 环境变量 |
| **Android 装好软件 ≠ 夜间锁屏一直稳定在线** | 亮屏测速绿灯飞快，手机放桌上十分钟后再亮屏全部断流 | 国产安卓各家省电机制高度激进，未进电池管理改为“无限制后台”并锁定后台多任务卡的代理客户端均会被系统后台进程精准查杀 |
| **iOS 客户端成功挂载 ≠ 同一局域网设备都能跟着走** | 手机上开着 Shadowrocket，用手机开热点给笔记本后笔记本却翻不过去 | 苹果 iOS 个人热点底层隔离本地 \`utun\` 加密接口，开热点共享蜂窝网给笔记本时，**笔记本自身依然需要运行独立的桌面代理客户端**（除非额外设置合规高级局域网共享代理端口且同处于 Wi-Fi 内网） |
| **软路由接管全屋 ≠ 出门离开家还能保护手机** | 家里电视电脑都靠 OpenWrt 连外网，出门拔掉家 Wi-Fi 立刻断开 | 路由器守护物理边界仅限于当前这一套局域网内部；出差、通勤走蜂窝移动网时，手机和平板必须各自启用本地客户端配置 |

${tailEnrich.connect}

${renderFaqSection(connectFaqs)}
`.trim();

  writePage(
    'connect/index.md',
    {
      seoTitle: '设备连接准备与 Clash / Shadowrocket 兼容性研究（format解剖+10项自检）｜机场鸟',
      h1: '设备连接准备清单与 Clash / Shadowrocket 订阅兼容性研究',
      description: '深度解析 Clash YAML、Base64 URI 与 sing-box JSON 三大订阅格式语法区别，详述拒用陌生在线订阅转换站原则、双端协同规范及连接前 10 项自检清单。',
      shortTitle: '设备连接准备',
      categoryLabel: 'N-Connect · 兼容性手册',
      statusLabel: '格式解剖 + 10项自检清单',
      sourceLabel: '通用代理客户端知识库 V2.0',
      schemaType: 'TechArticle',
      datePublished: '2026-12-14',
      dateModified: '2026-12-14',
      faqs: connectFaqs,
    },
    connectBody
  );

  // =========================================================================
  // 3–8. 六大平台专属深度页面 (每页渲染全部本平台客户端 + 原生3条AEO问答 + 平台深研)
  // =========================================================================
  const platformProfiles = [
    {
      id: 'windows',
      name: 'Windows',
      seoTitle: 'Windows 机场代理客户端下载与配置完全指南（10/11系统）｜机场鸟',
      h1: 'Windows 代理客户端推荐与安装检查：Clash Verge Rev、v2rayN 与 FlClash',
      desc: '全面收录 Windows 10/11 平台全部适用代理客户端官方入口与原生问答，详解 x64/arm64 区分、TUN 服务模式安装权限、UWP 回环解禁、WSL2 代理与防误报 SOP。',
      platformGuide: `
## Windows 平台深度实操要点（系统特性与高频排雷）

### 1. x64 vs arm64 架构精准匹配与安装路径规范
- **绝大部分台式机与 Intel/AMD 笔记本**：全部选择后缀包含 \`x64\` 或 \`x86_64\` 的 \`.exe\` 安装包（部分程序提供便携 \`zip\` 免安装版，解压至非 \`C:\\Program Files\` 的普通英文路径如 \`D:\\Tools\\Proxy\` 可彻底规避 UAC 写入权限报错）。
- **骁龙 X Elite / Surface Pro ARM 笔记本**：切勿强行用转译运行旧 \`x64\` 虚拟网卡驱动！务必挑选发布页里明确带有 \`arm64\` 字样的原生构建版本，否则 TUN 模式虚拟网卡将无法安装。

### 2. 系统代理 vs 服务模式 + TUN 虚拟网卡深度配置
- **纯浏览器办公**：打开客户端「系统代理」开关即可。系统会自动向 Windows 注册表写入 \`127.0.0.1:7897\`（具体端口看各软件设定）。
- **终端命令行（PowerShell / Git / Codex / WSL2）**：Windows 终端与大量现代桌面软件不读取系统 HTTP 代理。此时有两种解决路径：
  1. 在客户端面板启用「服务模式（Service Mode）」并随后打开「TUN 模式」，接管整机网卡层流量；
  2. 不开 TUN，直接在 PowerShell 手动临时指定环境变量 \`$env:HTTP_PROXY="http://127.0.0.1:7897"\`（适合极简轻量或与企业 VPN 共存场景）。
- **WSL2 子系统连接注意事项**：Windows 11 用户若需让 WSL2 内 Ubuntu 走宿主机代理，开启客户端的「允许局域网连接（Allow LAN）」以及对应 TUN 或 \`mirrored\` 镜像网络模式即可避免连不上本地回环的经典报错。

### 3. Windows UWP 应用回环限制与 Defender 杀软误报安全处理
- **UWP 回环解禁**：微软商店软件默认禁止访问 \`127.0.0.1\` 本地代理端口。可在软件自带「UWP 回环解禁工具」勾选对应应用放行，或直接切至 TUN 模式。
- **Defender 误报处理**：开源代理软件底层自带的 \`mihomo.exe\`、\`xray.exe\`、\`sing-box.exe\` 核心偶尔会被安全中心误隔离导致内核启动失败。**唯一安全的处理原则是：先通过 PowerShell \`Get-FileHash\` 核对官方 SHA-256 确认来源清白，再将安装目录加入 Windows 安全中心白名单排除项。**

### 4. Windows 命令行完整排雷工具箱（SHA-256 验真、端口冲突与服务恢复）
当您从 GitHub 官方 Release 页下载完 \`.exe\` 安装包后，切忌凭肉眼直接双击运行，花 10 秒跑一遍下方 PowerShell 三件套就能杜绝 99% 盗版篡改与启动故障：
\`\`\`powershell
# 1. 核对下载安装包 SHA-256 指纹（把输出字符串与官网 Release 页面逐字对比）
Get-FileHash "$HOME\\Downloads\\Clash.Verge_x64-setup.exe" -Algorithm SHA256

# 2. 如果提示 7890 / 7897 本地端口已被占用导致内核报错，排查谁占用了端口
netstat -ano | findstr ":789"

# 3. 检查 Windows 注册表当前残留代理开关与企业静态代理现状
netsh winhttp show proxy
\`\`\`
- **WSL2 (Windows Subsystem for Linux) 透明代理调优**：若您在 Win11 上跑 Ubuntu 子系统写代码，建议在 \`C:\\Users\\<你的用户名>\\.wslconfig\` 内开启新版 \`networkingMode=mirrored\`，随后 WSL2 内部会与宿主机共用本地回环接口，只需把客户端 TUN 打开或按 \`127.0.0.1:7897\` 配好环境变量即可顺畅拉取 \`apt\` 与 Docker 镜像，再也不用繁琐填写动态分配的 \`172.x\` 虚拟网桥宿主 IP。
- **Windows 端八步安全升级流程**：升级大版本前：1. 右键导出当前规则覆写文件；2. 关闭「开机自启」与「系统代理」并停掉服务模式；3. 完全退出托盘程序；4. 核实正版新版本哈希；5. 覆盖安装至原纯净目录；6. 重启软件并复查「系统代理」与「规则模式」未复位成全局；7. 检查旧订阅节点列表正常；8. 跑一次 \`curl\` 验证连通。

### 5. Windows 下主流开源多内核软件对比选型细表
| 对比维度 | Clash Verge Rev | v2rayN | FlClash | Hiddify / Karing |
|---|---|---|---|---|
| **核心调度能力** | 内置 Mihomo（支持覆写扩展 Script/Merge） | 同时囊括 Xray / sing-box / Mihomo 三大核自由切换 | Flutter 原生轻量化包装 Mihomo，内存占用更稳 | 主打 sing-box 现代跨端一体化核心 |
| **小白最快上手度** | 极高（界面现代清晰，导入 YAML 即可用） | 中等（按钮功能密集，重在极高可调参数灵活性） | 极高（多设备视觉统一，与手机端一致） | 高（导入即可运行，界面配置偏向简洁直观） |
| **适合典型人群** | 主打标准机场 Clash 订阅用户与精细覆写玩家 | 同时混用多套订阅与大量散装单节点协议的老用户 | 跨 Windows/macOS/Android 追求极低内存占用用户 | 想要桌面端与 iPhone/Android 共套规则格式的用户 |

### 6. Windows 常见隐性冲突与系统洁癖清理守则（Hyper-V / 杀毒 / 休眠恢复）
- **解决每次休眠唤醒后网页加载卡死**：Windows 11 现代待机机制在休眠恢复瞬间容易让旧的 TCP 连接处于半打开悬空态，且本地客户端可能还没收到网络切网事件。在客户端设置页中开启 **“网络变更自动重启核心”**，或唤醒后用右键菜单刷新一次连接池；如果频繁出现端口僵死，用管理员终端运行 \`netsh winsock reset\` 后重启计算机可以根治早期混装多个加速器导致的系统 LSP 层损坏。
- **Hyper-V 与保留端口冲突排障**：如果您平时跑着 Docker Desktop 或开启了微软 Hyper-V 虚拟化引擎，Windows 系统常常会自动随机保留大片动态 TCP 端口（包含 \`7890–7900\` 段）。如果客户端报 \`bind: An attempt was made to access a socket in a way forbidden\`，请用 \`netsh int ipv4 show excludedportrange protocol=tcp\` 查明碰撞区间，随后去代理客户端把混合端口号改为避开保留段的自定义高位端口（如 \`17890\`）即可秒治！
- **多账户工作机防系统代理跨账户残留**：在家族共用同一台 Windows 台式机的情况下，A 账户开了全局或系统代理后未注销完全就切进 B 账户，常引发 B 账户浏览器诡异连不上外网。养成离开桌面端前先把【系统代理】按钮点灭的稳妥习惯，零成本保平安。
`,
      faqs: [
        { q: 'Windows 10/11 用 Clash Verge Rev 还是 v2rayN 更合适？', a: '两者均为活跃开源项目。如果您偏好现代扁平界面、主要使用机场提供的 Clash YAML 订阅并看重规则集管理，Clash Verge Rev 与 FlClash 上手最直观；如果您手里既有 Clash 链接又有散装单节点或多种协议需要同时调试，v2rayN 的多核心支持灵活性极强。' },
        { q: '为什么在 Windows 上一开 TUN 模式，系统提示“请先安装服务模式（Service Mode）”？', a: '因为建立虚拟网卡接管三层网络数据需要最高级别的 Windows 系统服务权限。在设置页点击安装官方内置的轻量系统服务并确认 UAC 管理员弹窗即可一劳永逸启用，无需每次手动用管理员身份打开客户端。' },
        { q: '电脑正常退出代理客户端后，为什么浏览器突然全白打不开国内网站了？', a: '这是最常见的“系统代理未复位”现象：软件被强制杀进程退出或崩溃，导致 Windows 设置 → 网络和 Internet → 代理里的手动开关依然卡在开启状态指向已关闭的本地端口。只需重开一次客户端再优雅关闭，或手动去 Windows 系统设置里关掉“使用代理服务器”即可立刻恢复。' },
        { q: 'Windows 11 微软商店（Microsoft Store）应用连不上代理怎么回事？', a: 'Windows UWP 应用默认受到“网络隔离（Loopback Exemption）”限制，无法访问本地 127.0.0.1 代理端口。主流开源软件（如 Clash Verge Rev / v2rayN）均自带「UWP 应用回环解锁工具」，点开勾选对应应用保存，或直接启用 TUN 模式即可解决。' },
        { q: '可以把绿色版代理软件放在中文桌面路径或 C:\\Program Files 里吗？', a: '不推荐。部分内核程序或配置脚本对带空格路径及系统受保护目录（Program Files 写入权限受限）兼容性不佳；解压或安装至纯英文无空格路径（例如 D:\\Tools\\Proxy\\）最不容易报错。' },
        { q: 'Windows 笔记本休眠唤醒后节点全部超时，需要重装吗？', a: '不需要重装。休眠唤醒瞬间底层网卡与 DNS 缓存正在重新握手，部分老连接句柄已失效；点击软件界面「重启核心」或切换一下系统代理开关即可恢复。' },
        { q: '以前流传很广的“Clash for Windows (CFW)”现在还能去网上搜着下载吗？', a: '原仓库早已正式归档停更。现在搜索引擎上打着“CFW 最新官方汉化版”旗号的不明网站极其危险，存在严重木马投毒风险！请彻底迁移至仍在持续维护的活跃开源项目（如 Clash Verge Rev、FlClash、Nyanpasu）。' },
        { q: 'Windows 上如果同时装了游戏加速器和机场客户端，能一起开吗？', a: '强烈建议错开使用。两者都需要创建虚拟网卡或劫持驱动级路由，同时开启极易引起路由抢占、断流甚至蓝屏冲突。玩大型外服游戏前先完全退出机场客户端（并确认系统代理已清空），再用独立的游戏加速器。' },
      ],
    },
    {
      id: 'macos',
      name: 'macOS',
      seoTitle: 'macOS 机场代理客户端指南（Apple Silicon M系与Intel双架构）｜机场鸟',
      h1: 'macOS 代理客户端详解：arm64/x86_64 架构区分与系统权限说明',
      desc: '详述 MacBook/iMac 用户全部适配代理软件档案与问答，解决 Apple Silicon vs Intel 选包、Gatekeeper 已损坏弹窗安全放行、System Extension 与终端环境配置。',
      platformGuide: `
## macOS 平台深度实操要点（Apple Silicon / Intel 与安全机制）

### 1. M 系列芯片 vs Intel 芯片精准对照
打开桌面左上角「 关于本机」查看处理器行：
- 显示 **Apple M1 / M2 / M3 / M4** 系列：下载文件名含 \`aarch64\` 或 \`arm64\` 的 \`.dmg\` 镜像；若使用 \`universal\` 通用包亦可运行。切勿错装仅限 \`x64\` 版本去吃 Rosetta 转译损耗。
- 显示 **Intel Core** 系列：务必挑选 \`x64\` 或 \`x86_64\`（或 \`universal\`）镜像，安装 \`arm64\` 将直接报错不支持此 Mac。

### 2. 处理开源软件“无法打开，因为无法验证开发者”或隔离拦截提示
许多优秀的 GitHub 开源桌面工具未购买高昂的苹果商业公证。首次拖入“应用程序”打开时系统会拦截提示无法验证：
- **标准合规放行流程**：先点击提示窗的「取消」或「完成」；随后打开「系统设置 → 隐私与安全性」，向下滚动找到“已阻止使用……”旁的 **「仍要打开」** 按钮并输入开机密码即可安全放行。**切忌运行陌生网页来路不明的一键关闭全系统 Gatekeeper 脚本！**

### 3. Mac 终端开发（zsh / Homebrew / Git）与系统扩展卸载规范
- **轻量终端环境变量方案**：在 \`~/.zshrc\` 写两个快捷别名按需切换（不干扰平时国内直连速度），或在开源客户端右上角点「复制终端代理命令」直接粘贴到 Terminal 执行：
  \`\`\`zsh
  alias proxy_on='export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897'
  alias proxy_off='unset https_proxy http_proxy all_proxy'
  \`\`\`
- **增强/TUN 模式与彻底卸载**：开启 TUN 需授予系统网络扩展（System Extension）权限；日后若准备卸载此类带扩展软件，必须先在软件内部取消系统代理和卸载服务扩展，再将 App 移到废纸篓。

### 4. macOS 开发者终端实操指令与 DNS/扩展排查指南
MacBook 上线新软件或排查疑难断网时，熟练使用以下四个原生系统命令能在 30 秒内定位所有网络冲突：
\`\`\`zsh
# 1. 核对官方下载 DMG 映像文件的 SHA-256 指纹（确认绝对来自原版仓库）
shasum -a 256 ~/Downloads/Clash.Verge_*_aarch64.dmg

# 2. 检查核心二进制文件是原生 ARM64 还是 Intel x86_64 转译运行
file "/Applications/Clash Verge.app/Contents/MacOS/"*

# 3. 实时检查 macOS 网络代理状态与 DNS 接管链是否残留冲突
scutil --proxy
scutil --dns | head -n 35
\`\`\`
- **M 系列笔记本电池续航控制诀窍**：当移动办公不方便插电、不需要接管终端 \`docker\` 时，**尽量关闭 TUN 虚拟网卡，仅保留温和的系统代理（System Proxy）搭配轻量 Shadowsocks/VLESS 节点**；这能显著降低内核态频繁拆解包唤醒芯片造成的续航缩水与发热。
- **彻底解决 Safari / Chrome 与公司企业 VPN 冲突**：Mac 端若安装有公司飞书/钉钉/Cisco AnyConnect/GlobalProtect VPN，开机时两者都试图修改 \`/etc/resolv.conf\` 与系统扩展网桥。安全工作习惯是：开公司 VPN 期间点开桌面端完全关闭“系统代理”及“TUN 模式”；等连上公司内部系统处理完公事后再断 VPN 恢复代理软件。
- **macOS 端四大旗舰与开源软件取舍矩阵**：
| 软件选择 | 计费模式 | 资源功耗体感 | 最匹配的典型 Mac 用户人群 |
|---|---|---|---|
| **Clash Verge Rev** | 100% 开源免费 | 适中（Tauri 轻量级架构） | 90% 日常办公、前端/全栈开发及高频自定义 YAML 覆写用户 |
| **FlClash / sing-box** | 开源免费 / App Store 官方上架 | 极低（原生高效运行） | 看重极简电池续航表现或偏好与移动手机界面统一的便携本用户 |
| **Clash Nyanpasu** | 100% 开源免费 | 中等 | 喜欢高度视觉定制、多规则可视化面板的用户 |
| **Surge Mac** | 商业高价按设备买断 | 极低且极其稳健 | 专职网络工程师、iOS 重度脚本联调者（日常普通上网无需盲买） |

### 5. macOS 开发者专属快捷联动（Homebrew / AirDrop / 隔空播放免代理干扰）
- **防止开启 TUN 模式导致隔空投送（AirDrop）和接力（Handoff）掉线**：macOS 的隔空投送依赖本地点对点蓝牙发现与 \`awdl0\` / IPv6 链路本地多播通信。如果在您的代理客户端 TUN 模式里错误地接管了一切本地保留段或强行拦截了 DNS \`local\` 域，就会遇到明明手机电脑摆在一张桌子上却死活找不到隔空投送对象！解决方案是在客户端配置中确保 \`skip-proxy\` 与 \`fake-ip-filter\` 牢牢保留 \`*.local\`、\`169.254.0.0/16\` 及 \`fe80::/10\` 直连放行。
- **让 Homebrew (\`brew install\`) 秒速丝滑更新的小窍门**：平时下载常见开源 Formula，若直连卡顿可在安装单条软件时临时前挂 \`ALL_PROXY=socks5://127.0.0.1:7897 brew install xxx\`；等大型瓶子（Bottle）拉取完成即立刻退回原状，绝不长期把国内仓库请求全部死绑在代理通道白白占流量。
- **双 Apple Silicon 新机器开箱 5 分钟迁移顺序**：切勿靠苹果官方“迁移助理”整盘搬家带回一堆早就停更的旧系统扩展驱动残留（极易报错老旧网络扩展签名失效！）。正确做法是在新 Mac 上按本页链接重下最新原版 \`arm64 .dmg\`，再从旧电脑导入干净的扩展覆写脚本与订阅链接。
`,
      faqs: [
        { q: 'Mac 上使用 Clash Verge Rev 还是付费买断的 Surge Mac？', a: '普通日常用户和绝大多数开发者，开源免费的 Clash Verge Rev、FlClash 与 sing-box for macOS 在核心连接性能、规则分流与 TUN 稳定性上已经完全足够；Surge Mac 面向需要极深度网络抓包调试、Ponte 组网及苹果生态多端高级自动化脚本的硬核专业用户，价格高昂且软件本身不含节点。' },
        { q: 'MacBook 拖入应用程序打开时提示“软件已损坏，无法打开，你应该将它移到废纸篓”是真的损坏吗？', a: '在下载源自开发者官方真实 GitHub Release 的情况下，这通常是 macOS Gatekeeper 对未经过苹果公证（Notarization）开源二进制文件施加的隔离标识（Quarantine 属性）拦截，并非压缩包物理损坏。先核对 SHA-256 校验码确认原文件清白，再按系统设置「隐私与安全性」指引放行或核实官方 FAQ 处理。' },
        { q: '为什么 Mac 浏览器明明都能连，Terminal 终端里的 git clone 和 brew install 还是卡住？', a: '因为 macOS 终端命令行默认不走系统的图形化 HTTP/SOCKS 代理配置。解决方法要么在代理软件开启「TUN 模式」，要么使用开源软件界面右上角通常自带的「复制终端代理命令」按钮，粘贴到终端回车即刻生效。' },
        { q: 'Mac 盒盖睡眠一晚上后，第二天翻开盖子代理经常断流或转圈？', a: 'macOS 休眠期间 Wi-Fi 断网且系统可能清理部分长连接套接字。可在软件中点一下重启核心，或关闭过长空闲的假死连接重试。' },
        { q: '在 macOS 上同时使用 iCloud 专用代理（Private Relay）和机场客户端会冲突吗？', a: '可能产生行为不可预测或分流异常。使用第三方机场代理期间，如果出现 Safari 访问奇怪慢速或规则失灵，建议临时检查 Apple 账户中是否误开了自带系统级加密转发功能对照排除。' },
        { q: 'App Store 里也有一些免费的 Mac 代理壳，可以直接用吗？', a: '务必认真核对开发者主体是否为该软件官方仓库公布的正规发布账号（例如 sing-box for macOS 等官方上架页面），远离商店里名字相似却充斥内购诱导的高仿山寨 App。' },
        { q: '如何彻底卸载 macOS 上带服务/网络扩展的代理软件，不留残留网络故障？', a: '卸载前务必在客户端内部先关闭系统代理与 TUN/增强模式开关，并在软件设置里执行“卸载服务扩展”；随后再从“应用程序”文件夹把软件移到废纸篓。' },
        { q: 'Mac 可以当成局域网网关（旁路由），让旁边的 iPad 或 Switch 游戏机共享代理吗？', a: '支持。在 Clash Verge Rev 或 Surge Mac 中勾选「允许局域网连接（Allow LAN）」，记下 Mac 的局域网 IP 和代理端口（如 7897），在其他设备 Wi-Fi 高级设置里把 HTTP 代理设为手动指向该 IP 与端口即可临时共享（前提是 Mac 不休眠）。' },
      ],
    },
    {
      id: 'android',
      name: 'Android',
      seoTitle: 'Android 安卓机场代理客户端大全（v2rayNG/FlClash/Clash Meta）｜机场鸟',
      h1: 'Android 代理客户端选型：v2rayNG、Clash Meta 与 sing-box 安卓版',
      desc: '全面收录 Android 平台全部适用客户端官方档案与原生问答，详解 APK 架构选择、国产定制系统后台防杀白名单设置以及分应用代理实战技巧。',
      platformGuide: `
## Android 平台深度实操要点（系统保活、APK 架构与分应用代理）

### 1. APK 文件名后缀怎么挑最稳妥？
Android 安装包常见多个 ABI 架构包：
- **现代主力手机（近 6 年内几乎全部骁龙/天玑/麒麟芯片）**：统一优先挑选文件名包含 \`arm64-v8a\` 的 APK 包（体积极小且性能原生最佳）；
- **不确定手机硬件参数**：若官方发布了 \`universal\` 通用包也可以选择；切勿误选 \`x86_64\`（电脑模拟器包）。

### 2. 彻底解决“手机锁屏 5 分钟后自动断网”的 3 项关键设定
国产安卓定制系统（HyperOS、HarmonyOS、ColorOS、OriginOS）激进的后台冻结机制会在锁屏后掐断 VPN 隧道：
1. 进入「设置 → 应用管理 → 选定客户端 → 省电/耗电管理」，设置为 **「无限制（允许完全后台与自启动）」**；
2. 打开手机近期任务多任务列表，下拉或长按代理软件卡片点出小锁图标，**锁定后台进程**；
3. 允许该软件展示“常驻通知栏状态通知”（系统依赖前台通知维持 \`VpnService\` 长期保活）。

### 3. 善用安卓独有的“分应用代理（Per-App Proxy）”省电又省流
Android 原生支持把整款 App 划入排除或代理名单！将微信、支付宝、国内网银、淘宝、抖音、B站、百度网盘等纯粹国产软件直接在客户端设置的「分应用代理」里选为 **「绕过（不走代理）」**。这样做的好处立竿见影：国内 App 连延迟 0 增加、网银安全环境零报错、同时国内刷短视频绝对不会偷跑哪怕 1MB 机场流量！

### 4. 国产安卓各大定制系统后台防杀实操路径清单
不同品牌手机把系统级的省电与网络休眠菜单藏在不同角落，买回新手机一次性照下表调完，可根治锁屏断线与微信延迟收消息：

| 手机品牌与系统版本 | 后台无限制省电路径（必须逐项放行） | 锁定后台防一键清理动作 | 必须单独核查的额外开关 |
|---|---|---|---|
| **小米 / Redmi（HyperOS / MIUI）** | 设置 → 应用设置 → 应用管理 → 选中客户端 → 省电策略 → 选 **无限制**；同时开启 **自启动** | 上滑进入多任务卡片 → 长按应用卡片点击「小锁」 | 安全中心 → 网络助手内勿给该软件勾选禁止后台流量 |
| **华为 / 荣耀（HarmonyOS / MagicOS）** | 设置 → 应用和服务 → 应用启动管理 → 找到客户端 → **关闭自动管理**，全开允许自启动/关联启动/后台活动 | 进入近期多任务向下拖动卡片加锁 | 关闭系统电池设置里的“休眠时始终断开网络连接”反向选项（须设为始终保持连接） |
| **OPPO / 一加 / Realme（ColorOS）** | 长按桌面软件图标点应用信息 → 耗电管理 → 开启 **允许完全后台行为** 与 **允许应用自启动** | 多任务界面点击卡片右上角菜单选择 **锁定** | 若开着系统自带“智能双WiFi/5G并发网络加速”冲突，关闭辅助切换测试 |
| **vivo / iQOO（OriginOS）** | 设置 → 应用与权限 → 应用管理 → 选中客户端 → 耗电 → **允许后台高耗电** 及允许自启动 | 多任务视图下拉锁定软件卡片 | 在 i管家 省电优化里避免一键清理把代理进程一并划掉 |

### 5. Android 14/15 私人 DNS（DoT）冲突排查与省流应用白名单建议
- **关闭手机设置里的私人 DNS（Private DNS）防止解析打架**：安卓「网络和互联网 → 私人 DNS」如果填了第三方的 \`dns.alidns.com\` 或 \`dns.google\`，可能抢在您的代理客户端拦截前就把域名解坏或者造成 DNS 泄漏。搭配机场使用时，通常将其置为 **关闭（Off）** 即可，由客户端内部 DNS 规则统一精准调度。
- **强烈推荐放入“绕过代理（Bypass）”黑名单的四大类国内应用**：1. 金融网银与数字人民币（工商/招商/支付宝/云闪付——极少触发异地异常风控提示）；2. 高耗流国产长视频与网盘（B站/爱奇艺/腾讯视频/百度网盘/阿里云盘——绝不漏算进机场包月额度）；3. 外卖打车与强本地定位应用（美团/高德/滴滴——定位精准毫秒级接单）；4. 大型国产游戏本身（防止误绕境导致 300ms 高延迟）。

### 6. 安卓双卡双待 5G/Wi-Fi 切换不断流调优与 Termux 命令行代理调试
1. **出门进电梯切卡切网瞬间假死恢复指南**：日常一边连公司 Wi-Fi 一边切回中国移动/电信 5G 时，老旧核心的底层 \`socket\` 句柄不会自动迁移，常表现为您走到楼下信号明明满格 5G，客户端却要傻等半分钟才重新出图。在支持现代 Mihomo 或 sing-box 内核的端（如 [FlClash](/clients/#flclash) / [Karing](/clients/#karing) / [Clash Meta for Android](/clients/#clash-meta-for-android)）里确认未锁死单一接口绑定，或者进电梯后随手点一下通知栏“断开重连”快捷键比干等快十倍。
2. **Android 工作资料（Work Profile）防冲突隔离思路**：如果您必须在主力手机安装高敏感企业 OA 客户端且对方软件会检测设备是否存在代理活动，千万别强行同时开全局代理碰运气！利用 Android 原生“工作资料”沙盒（或把国内办公应用放入主流分应用绕过规则黑名单），确保企业内网应用直接走本地真实运营商网关，海外浏览仅作用于个人普通应用区，安全合规且省心。
3. **Android 无 Root 环境下如何使用 Termux 开发者终端走代理**：由于安卓系统的限制，只要代理客户端开启了 \`VpnService\` 全局通道（排除列表外的应用全走），Termux 默认的 \`apt\`、\`git\` 与 \`python\` 就**已经自动在底层享受到完整透明代理保护**！根本无需再去额外折腾环境变量；唯独当您在分应用代理里不小心把 Termux 也加入了绕过名单时才会卡住，核对一下分应用列表勾选即可解决。
4. **八大主流 Android 开源客户端日常快速选择矩阵**：
| 软件档案名称 | 界面上手难度 | 核心与格式专长 | 续航省电主观关注要点 |
|---|---|---|---|
| **v2rayNG** | 极简极快 | Base64 通用订阅、VLESS/SS 单节点调试极其顺手 | **老牌省电标杆**，无冗余花哨图表适合纯轻量备机 |
| **FlClash / Clash Meta** | 中等直观 | 原生支持完整 Clash YAML 策略组、支持分应用代理 | 注意及时更新内置地理规则集并锁定 Rule 模式 |
| **Hiddify / Karing** | 直观现代 | sing-box 现代核心跨平台体验统一、同时识别多种格式 | 开启精确绕过大陆后待机能耗表现在同级中较为均衡 |
| **sing-box / NekoBox** | 偏硬核极客 | 高可控 JSON 结构路由、高度可定制多出站链路参数 | 适合需要复杂多链路拼接与自写正则分流的进阶用户 |
`,
      faqs: [
        { q: 'Android 上选 v2rayNG 还是 Clash Meta / FlClash？', a: '如果您只习惯导入简单节点清单或通用链接、追求极致的省电轻量与超快冷启动速度，v2rayNG 是多年验证常青树；如果您习惯使用包含精细分流策略组、一键测速和自动切换规则的 Clash YAML 订阅，FlClash、Clash Meta for Android 或 Karing 体验更统一。' },
        { q: '安卓弹出“网络连接请求：是否允许创建 VPN 连接”安全吗？', a: '只要您的客户端软件确定是从开发者官方 GitHub 或 Google Play 下载的正版开源软件，这就是 Android 系统调度 VpnService 接口创建本地流量分流通道的标准授权提示，必须点击允许才能正常代理。' },
        { q: '为什么安卓手机每次连上 VPN/代理，顶部状态栏一直挂着一把“小钥匙”图标能去掉吗？', a: '小钥匙图标（或 VPN 字样）是 Android 操作系统强制安全提示，用来告诉机主当前有应用正在接管 VpnService 网卡接口，未获取 root 权限前属于正常安全标志，无法在应用内隐藏。' },
        { q: '鸿蒙（HarmonyOS）或某些国产手机安装 GitHub 下的开源 APK 提示“风险拦截”怎么回事？', a: '由于 GitHub 开源 APK 未上架国内主流手机自带应用市场且未购买国内商业软著加固，国产手机安全中心可能会弹出未经备案/未知来源提醒。请先仔细核对下载网址是否为真实官方仓库并校验完整性，不要顺手误点了网页弹窗里的“高速下载器”假包。' },
        { q: '安卓客户端和手机自带“游戏模式/双通道加速”同时开着会导致断流吗？', a: '非常容易冲突！部分手机系统自带的智能双网加速或微信抢网功能会抢占底层路由表导致代理频繁中断。遇到断流时建议先关闭系统级网络加速测试。' },
        { q: '手机在外开 5G 蜂窝网络能连，连家里或公司 Wi-Fi 却连不上是软件坏了吗？', a: '不是软件坏了，而是家里光猫 DNS 设置问题或公司 Wi-Fi 防火墙限制了代理端口。请参考故障诊断第六阶段检查 Wi-Fi 环境与 DNS 模式。' },
        { q: 'Hiddify 和 Karing 在安卓手机上耗电量大吗？', a: '这两款均搭载现代跨平台高效引擎（sing-box 内核），如果开启了合适的分应用代理（跳过纯国产视频网盘应用），日常待机耗电通常可控。' },
        { q: '安卓平板（Android Tablet）和安卓电视盒能直接装这些客户端吗？', a: '绝大多数基于 ARM64 的安卓平板可直接通用安装；而安卓智能电视盒如果缺失系统标准 VpnService UI 组件（部分精简 TV 系统阉割了授权弹窗），可能无法通过遥控器确认授权，此时更建议通过家里主路由/旁路由提供代理。' },
      ],
    },
    {
      id: 'ios',
      name: 'iOS / iPadOS',
      seoTitle: 'iOS 苹果机场代理客户端大全（Shadowrocket/Stash/QX/Surge）｜机场鸟',
      h1: 'iOS 代理客户端研究：Shadowrocket、Stash、Quantumult X 与 Surge 5',
      desc: '全面梳理 iPhone / iPad 平台 11 款收录代理软件档案与原生问答、商店购买合规注意事项、杜绝共享 Apple ID 锁机风险及配置防丢技巧。',
      platformGuide: `
## iOS / iPadOS 平台深度实操要点（合规安全与规则复用）

### 1. 苹果生态三大铁律：正版商店、防锁机、软件节点独立
1. **只能从官方 App Store 下载**：严禁去第三方网站下载所谓的“企业签名免越狱破解版”，这类重打包 IPA 极易窃取苹果设备内敏感信息，且证书随时掉签停用。
2. **严禁登录公共免费共享 Apple ID**：千万不要用陌生页面写出来的公共账号直接在手机「设置 → Apple 账户」登录主系统！一旦他人远程开启“查找我的 iPhone 丢失模式”将导致整台设备变砖遭勒索。**必须仅在本人合规注册管理的自有外区账户上且只在 App Store 商店内部切换下载。**
3. **软件费用完全独立于机场价格**：无论 Shadowrocket 还是 Stash / Surge，**全部买的是纯本地软件壳的授权，不包含任何 1MB 机场节点流量。**

### 2. 如何不花冤枉钱选对 iOS 端工具？
- **入门首选通用全能王 — [Shadowrocket（小火箭）](/clients/#shadowrocket)**：识别协议极广（Base64、SS、VMess、VLESS、Trojan、Hysteria 2 几乎通吃）、一次性买断无高昂连续订阅费，绝大多数苹果用户买这一款即可满足多年需求。
- **桌面 Clash 习惯无缝衔接 — [Stash](/clients/#stash)**：电脑上习惯了 Clash YAML 策略组、想直接复用同套生态逻辑的用户可选，支持 iOS/iPadOS 及 tvOS。
- **高阶调试与自动化重写 — [Quantumult X](/clients/#quantumult-x) 与 [Surge 5](/clients/#surge-ios)**：适合有深度 HTTP 脚本重写、抓包分析需求的专业开发者，普通日常上网无需为其高门槛与高价格买单。
- **免费合规上架参考 — [sing-box for iOS](/clients/#sing-box-ios) / [Potatso](/clients/#potatso) / [Streisand](/clients/#streisand) / [OneClick](/clients/#oneclick)**：亦提供多类标准协议支持，具体地区上架情况与付费内购条款以当日 App Store 页面实示为准。

### 3. iPhone 进阶省电与全自动开关技巧：“按需连接”与 Wi-Fi 场景联动
如果家里已经部署了 [OpenWrt 家庭旁路由](/clients/openwrt/)，出门用 5G 蜂窝网络、回家切回家里主路由 Wi-Fi 时总要手动开关 Shadowrocket 极其麻烦。借助 iOS 系统底层支持的 **按需连接（Connect On Demand）与场景模式（Scene）** 即可实现无感自动启停：
1. 在 Shadowrocket 底部「设置 → 按需连接」或使用 Stash/Surge 的 SSID 规则功能，绑定家里那台已自带稳定代理网关的 Wi-Fi 名称（SSID）设为 **自动断开代理（Direct / Disable）**；
2. 把所有蜂窝移动网络（Cellular）与陌生公共 Wi-Fi 设为 **自动激活代理配置规则（Rule/Config）**；
3. 从此踏进家门连上客厅 Wi-Fi，手机软件 1 秒静默让路给软路由省电不走双重加密；走出家门切回 5G 一秒自动接管保护！

### 4. 小火箭 / Stash / Quantumult X 四大常见配置踩坑核对矩阵
| 常见问题场景 | 典型失误设定 | 立即见效的正确改法 |
|---|---|---|
| **手机电量半天掉光且发烫** | 首页把全局路由选成了「代理（Proxy）」致使国内刷视频上传照片全走加密 | 点进「全局路由」立刻改选回 **「配置（Config）」**，并在配置里启用完整国内分流库 |
| **ChatGPT iOS 客户端总是弹地区错误** | 仅节点在新加坡，但默认规则把 \`openai\` 漏划进了默认的香港/自动测速兜底分组 | 在当前正在使用的 \`.conf\` 配置文件末尾上方，新增规则组 \`DOMAIN-SUFFIX,chatgpt.com,新加坡节点\` 并确保节点不跳变 |
| **从外区下载后直接拿旧的国内 ID 切回商店** | 日常使用完全没问题；仅等未来软件推出大更新时需短暂切回当时下载用的同一外区 ID 更新 | **防骗底线**：永不使用陌生人公开发布的账号登陆手机【iCloud 系统设置】，更新也仅在【App Store 右上角头像退出与登录】操作 |
| **订阅更新每次把旧节点名字重排序乱** | 未关闭乱序测速重排 | 到“设置 → 订阅”页面确认只开「打开时更新」并保留原始机场下发的排序列表 |
`,
      faqs: [
        { q: '为什么国区 App Store 搜不到 Shadowrocket（小火箭）？有没有平替软件？', a: '由于地区应用商店上架法规与政策原因，绝大多数通用代理软件仅在中国大陆以外区域（如美区、港区、台区、日区等）App Store 上架，需使用对应地区本人合规管理的商店账户购买下载。切勿在淘宝或网页购买陌生共享账号并登录 iCloud 主设置。' },
        { q: 'iPhone 买了 Shadowrocket 后，需要再花钱升级里面的高级会员吗？', a: '以当前官方商店条款为准，Shadowrocket 通常为一次性买断制应用，买断后核心节点连接、规则分流和测速均已完整开放；极个别高级软件（如 Surge 5）则区分核心功能订阅/内购制，购买前看清价格详情。' },
        { q: 'iOS 上为什么打开 Shadowrocket 连着连着，切到后台一小时就自己断开了？', a: 'iOS 系统对后台驻留内存有严格限制。可在软件设置中开启「按需连接（Connect On Demand）」，或者检查手机是不是开启了低电量模式、以及机场节点本身是否超时触发了系统回收通道。' },
        { q: 'Apple TV（tvOS 17+）可以装代理客户端看 4K 流媒体吗？', a: '从 tvOS 17 起苹果开放了原生 VPN 扩展支持，部分软件（如 Stash、Shadowrocket 等各自商店声明覆盖 tvOS 的版本）已经可以直接在 Apple TV 上独立运行配置，无需家里额外配软路由。' },
        { q: 'iPad 和 iPhone 用同一个本人的外区 Apple ID，买一次软件两台设备都要重买吗？', a: '同一 Apple ID 在同一地区商店内购买的正版通用软件（支持 iPhone/iPad 双端版），可以在您名下多台关联设备中共享已购项目下载，无需重复扣费。' },
        { q: 'iPhone 连接机场后开启了「全局路由」模式，为什么微信发图变慢且耗电飞快？', a: '全局路由让国内微信、支付宝、苹果本地服务全去境外服务器绕行了一大圈，耗时且剧烈增加电池调度负担。日常务必使用「配置 / Rule 规则」分流模式。' },
        { q: '用 Shadowrocket 看节点列表有时测试延迟是红色的 Timeout，但点开网页其实能连上，正常吗？', a: '正常现象。如果软件的连通性测试方式设为 ICMP Ping 或节点服务端禁了某些探针端口，即使测试显示红字超时，实际 HTTPS 握手依然可能畅通；把 Shadowrocket 测速方式改为「URL / TCP」测试通常更贴近真实网页体感。' },
        { q: '机场官网说不支持 Clash 订阅、只支持 V2Ray 链接，在 iOS 上怎么用？', a: '直接把该通用节点/Base64 订阅链接复制粘贴进 Shadowrocket、Streisand 或 sing-box for iOS 即可原生识别拉取，完全不需要先经过电脑转换。' },
      ],
    },
    {
      id: 'linux',
      name: 'Linux',
      seoTitle: 'Linux 机场代理客户端与 v2rayA / sing-box Desktop 指南｜机场鸟',
      h1: 'Linux 代理客户端配置：AppImage、DEB/RPM 发行版与 v2rayA 浏览器网关',
      desc: '全面收录 Linux 平台全部适配客户端官方档案与原生问答，覆盖 Ubuntu/Debian/Arch/Fedora 格式选择、systemd 托管、CAP_NET_ADMIN 与 Docker 拉镜像代理配置。',
      platformGuide: `
## Linux 平台深度实操要点（发行版格式、无头服务器与 Docker 代理）

### 1. 常见发行版安装包怎么挑？
- **Ubuntu / Debian / Linux Mint**：优先选择 \`.deb\` 包（配合 \`sudo apt install ./xxx.deb\` 自动补全依赖）或官方单文件 \`.AppImage\`（需 \`chmod +x\` 并确认系统存在 \`libfuse2\`）。
- **Fedora / RHEL / openSUSE**：挑选 \`.rpm\` 包。
- **Arch Linux**：可通过维护良好的社区/AUR 渠道核对构建脚本。
- **无图形界面（Headless）服务器 / 树莓派**：不要强装 Electron 桌面版！优先采用 **v2rayA**（提供轻量 Web 浏览器管理控制台）或纯命令行 **sing-box / mihomo** 配合 \`systemd\` 服务守护运行。

### 2. Docker 守护进程代理配置（为什么终端有代理 \`docker pull\` 依然超时？）
Linux 上 \`docker pull\` 是由后台 \`dockerd\` 守护进程执行的，它**不读取**当前用户 shell 的 \`http_proxy\` 环境变量。如需让 Docker 拉取镜像走本地代理，须创建 systemd drop-in 配置文件 \`/etc/systemd/system/docker.service.d/http-proxy.conf\`：
\`\`\`ini
[Service]
Environment="HTTP_PROXY=http://127.0.0.1:7897"
Environment="HTTPS_PROXY=http://127.0.0.1:7897"
Environment="NO_PROXY=localhost,127.0.0.1,192.168.0.0/16"
\`\`\`
保存后执行 \`sudo systemctl daemon-reload && sudo systemctl restart docker\` 即可生效。

### 3. 最小权限运行 TUN：\`CAP_NET_ADMIN\`
避免为了开 TUN 而直接以 \`sudo\` 运行整个带界面的桌面 Electron 客户端（风险极高）。仅对底层内核二进制赋予最小网络管理能力 \`sudo setcap cap_net_admin,cap_net_bind_service=+ep /path/to/core\` 才是规范 Linux 工程做法。

### 4. Linux 终端、Systemd 后台守护与网络故障极速排查命令库
在 Ubuntu / Debian / Arch 桌面或者无显示器测试小主机上，掌握以下五段规范终端诊断流，能够精准分辨是 Electron 图形卡顿、Systemd 没启动还是 \`systemd-resolved\` DNS 冲突：
\`\`\`bash
# 1. 验证 Linux TUN 虚拟网卡、IP 路由优先级与默认网关接管是否正常
ip link show && ip route | head -n 20

# 2. 检查 systemd-resolved DNS 状态是否遭到 Fake-IP 冲突或死锁
resolvectl status | head -n 30

# 3. 仅针对当前命令行会话挂载与卸载代理，绝不污染系统级 /etc/environment 配置文件
export http_proxy="http://127.0.0.1:7897" https_proxy="http://127.0.0.1:7897" all_proxy="socks5://127.0.0.1:7897"
curl -I --max-time 5 https://www.google.com

# 4. 让 sudo apt 更新临时继承用户代理参数而不全局改系统配置（Debian/Ubuntu 实用）
sudo apt -o Acquire::http::Proxy="http://127.0.0.1:7897" -o Acquire::https::Proxy="http://127.0.0.1:7897" update
\`\`\`
- **Wayland 桌面环境软件白屏/闪退修复**：若在最新版 Ubuntu 24.04 / Fedora Wayland 会话打开部分 Electron 封装桌面客户端出现窗口发糊或黑屏，在启动参数加上 \`--enable-features=UseOzonePlatform --ozone-platform=wayland\` 或暂切 XWayland 即可正常渲染。
- **Git / SSH 开发者精细配置（\`~/.ssh/config\` 走代理拉仓）**：即使不开启整机 TUN，也只需在 \`~/.ssh/config\` 为 \`github.com\` 单独配一行 \`ProxyCommand nc -X connect -x 127.0.0.1:7897 %h %p\`，从此公司内部 GitLab 直连、外部 GitHub 满速飞驰互不干扰。

### 5. Linux 无图形界面测试工作站 \`systemd\` 后台自启与 \`git / pip / npm\` 安全代理清单
在纯命令行运行 \`mihomo\` 或 \`sing-box\` 的工作站上，千万不要随手拿 \`nohup ./mihomo &\` 扔在后台不管——用一套规范的独立 \`systemd\` 单元配合专用受限非 root 用户来守护最为规范：
\`\`\`ini
# 示例参考文件：/etc/systemd/system/mihomo-user.service
[Unit]
Description=Mihomo Local Proxy Core
After=network-online.target

[Service]
Type=simple
User=proxyrunner
AmbientCapabilities=CAP_NET_ADMIN CAP_NET_BIND_SERVICE
ExecStart=/usr/local/bin/mihomo -d /etc/mihomo
Restart=on-failure
RestartSec=5s

[Install]
WantedBy=multi-user.target
\`\`\`
- **语言包管理器精准代理（防止全系统全局中毒）**：针对日常开发频繁遇到的 \`git\`、\`pip\`、\`npm\` 卡顿，相比全局暴力接管，更安全的是分别做局部配置（且国内能直连的依然强烈推荐国内高校开源镜像）：
  - **Git 单域加速（仅走 GitHub，放行公司内部 GitLab）**：\`git config --global http.https://github.com.proxy http://127.0.0.1:7897\`（需要撤回时只需 \`git config --global --unset http.https://github.com.proxy\`）；
  - **Node.js / Python 安全隔离**：国内常用依赖优先配官方核准的国内镜像站加速，遇到非得从国外源直拉罕见小库时在当次终端输入临时前置环境 \`HTTPS_PROXY=http://127.0.0.1:7897 pip install xxx\` 用完即散，永不永久写入系统安全环境变量配置文件污染后端服务。
`,
      faqs: [
        { q: 'Linux 桌面用户用 Clash Verge Rev / FlClash 还是 v2rayA 更好？', a: '如果您使用的是带桌面环境的 Ubuntu/Arch 工作站并习惯本地图形点选，Clash Verge Rev 与 FlClash 上手最直观；如果您用的是无显示器纯命令行服务器、NAS 或希望远程用浏览器控制台帮局域网其他机器做透明网关，v2rayA（配合 WebUI）是极佳的方案。' },
        { q: 'Ubuntu 22.04/24.04 双击 .AppImage 文件没反应怎么办？', a: '新版 Ubuntu 默认未预装老版本 FUSE 运行库（libfuse2），且下载后文件默认无执行权限。在终端执行 chmod +x 赋予执行权限后运行，若报 libfuse 缺失，通过官方源安装 libfuse2t64（或对应库）即可解决，或改用官方提供的 .deb 原生安装包。' },
        { q: '为什么我在 Linux 设置了 GNOME 系统代理，命令行 curl 和 apt 还是直连超时？', a: '大量 Linux 终端命令默认读环境变量 `http_proxy` / `https_proxy`，且 `sudo apt` 默认会重置环境变量而不继承普通用户的设置。需要在当前终端导出小写及大写变量，或采用 sudo -E / apt 专属代理配置文件。' },
        { q: 'Linux 上开启透明代理/TUN 模式后本机 SSH 连不上或者局域网服务异常怎么查？', a: '检查 TUN 路由规则是否意外拦截了发往局域网网段或本机监听端口的回程包；务必确保私有网段（RFC1918）处于明确绕过状态，且避免在生产云服务器公网环境误开覆盖默认网关的全局 TUN 把自己锁在 SSH 门外！' },
        { q: 'v2rayA 运行时提示缺少核心（v2ray-core / xray-core）怎么处理？', a: 'v2rayA 自身作为控制面与界面层，依赖系统路径中安装的底层内核可执行文件。请严格按照项目官方文档同时安装对应架构的核心包再启动 systemd 服务。' },
        { q: 'Docker 容器内部如何安全共享宿主机正在跑的代理？', a: '最稳健的轻量方法是在客户端启用允许局域网监听（或监听 `docker0` 网桥地址），容器启动时注入对应宿主机网桥代理端口变量，避免把所有容器强行绑定 host 网络模式。' },
        { q: '在企业生产服务器（如阿里云/腾讯云上跑线上业务）可以装个人机场订阅吗？', a: '强烈不建议！企业生产服务器挂入不可控个人共享第三方机场节点不但违反安全合规规定，还极可能造成业务入口端口冲突或服务器自身公网路由被异常接管。' },
        { q: 'Linux 客户端支持哪些机场订阅格式？', a: '与桌面平台一致：Clash 系客户端支持标准 Clash YAML；v2rayA 支持通用 Base64 / VMess / VLESS / SS 等多格式并可生成透明代理规则；sing-box for Desktop 则面向标准 JSON 结构。' },
      ],
    },
    {
      id: 'openwrt',
      name: 'OpenWrt',
      seoTitle: 'OpenWrt 软路由机场插件对比（OpenClash/PassWall2/Nikki/HomeProxy）｜机场鸟',
      h1: 'OpenWrt 软路由客户端研究：OpenClash、PassWall2、Nikki 与 HomeProxy',
      desc: '全面解析 OpenWrt 四大代理插件（OpenClash / PassWall2 / Nikki / HomeProxy）完整档案与原生问答，详解 firewall4(nftables) 兼容、闪存空间评估、旁路由防死环与 ACL 设备隔离配置。',
      platformGuide: `
## OpenWrt 软路由平台深度实操要点（插件架构、fw4 与旁路由防坑）

### 1. 四大主流 OpenWrt 插件怎么选？（架构决定上限）
| 插件名称 | 核心依赖 | 适用防火墙生态 | 核心优势与选型建议 |
|---|---|---|---|
| **OpenClash** | Mihomo / Clash 核心 | 兼容新老 fw3/fw4（须保持最新版） | 桌面 Clash 生态无缝上路由；策略组丰富、覆写极强，适合闪存与内存 ≥256MB 的软路由 |
| **PassWall2** | Xray-core / sing-box | fw3/fw4 均适配 | 界面简洁、对多协议单节点与机场通用订阅解析极好，支持节点分流规则简洁直观 |
| **Nikki** | Mihomo 核心 | **专为新版 OpenWrt \`firewall4 (nftables)\` 打造** | 原生轻量化契合最新 OpenWrt 23.05/24.x 官方架构，避免冗杂旧包依赖 |
| **HomeProxy** | sing-box 核心 | **原生适配官方 \`firewall4 (nftables)\`** | 极简现代化架构，与 ImmortalWrt/新版 OpenWrt 原生集成度高（具体固件依赖需实测核对） |

### 2. 上软路由前必看的三条硬条件与旁路由防死环守则
1. **查清可用 \`overlay\` 闪存与内存**：老款只有 16MB 闪存 / 64MB 内存的硬路由**绝对塞不下** OpenClash + Mihomo 核心 + GeoIP 数据库（光核心与地理库就常超 20–30MB）！强行刷入必然爆磁盘。至少准备 **128MB 以上存储与 256MB–512MB 以上内存** 的设备（如 x86 小主机或 ARM64 高性能软路由）。
2. **分清 \`iptables (fw3)\` 与 \`nftables (fw4)\`**：OpenWrt 22.03 及以后官方版本全面切换为 \`firewall4 (nftables)\`；强装仅支持旧 \`iptables\` 的古老插件包会直接导致“面板看着运行其实全网不通”。
3. **主路由 vs 旁路由防半断网技巧**：在“光猫/主路由负责拨号 + 旁路由小主机仅负责代理网关”架构下，务必在旁路由关闭 DHCP 避免地址冲突（或手动下发网关指向旁路由），开启防火墙「IP 动态伪装（Masquerade）」，并在插件设置里使用 **ACL 访问控制列表** 把客厅扫地机、智能摄像头和 NAS 彻底放行直连。

### 3. 客厅设备流量爆表防呆配置
一旦全屋走软路由，最容易出现“家人电视看国内长视频或下载更新走掉全月机场额度”。务必在插件设置：
- 始终锁定 **Rule 规则模式**（严禁在路由器端长时间开 Global 全局）；
- 启用国内绕过并定期更新最新 \`GeoSite / GeoIP\`；
- 对仅看国内爱优腾的机顶盒，在客户端控制名单中设成 **「绕过代理（Bypass）」**。

### 4. 路由器硬件性能阶梯评估与真实容量承载上限表
很多人花九十九元买一个二手硬路由硬刷上大插件，结果全家一开高清视频路由器直接高温重启或跑不满百兆。下表给出诚实的硬件底线对照：

| 路由器硬件档位举例 | Flash 闪存 / RAM 内存底线 | 加解密（AES/ChaCha20）吞吐大概物理极限 | 能否流畅胜任常见插件 |
|---|---|---|---|
| **百元老旧单核硬路由（如旧款 MT7620/AR9341）** | 8–16 MB Flash / 64–128 MB RAM | **极弱（常低于 15–30 Mbps）** | **不建议装！** 根本塞不下 Mihomo/sing-box 及地理数据库，一开即内存爆栈死机 |
| **入门级百元多核 ARM（如 MT7621 / 精简双核）** | ≥ 128 MB Flash / 256 MB RAM | 约 \`50–120 Mbps\`（视加密套件与核心而定） | 仅勉强跑极精简 sing-box 或轻量 PassWall2（必须砍掉重规则与冗余插件） |
| **中端 ARM64 四核性能小主路由（如 MT7986 / RK3568）** | ≥ 256 MB Flash / 512 MB–1 GB RAM | 具备硬件 AES 指令加速时通常可撑 \`300–600 Mbps\` | 较为宽松舒适地运行 Nikki / HomeProxy / 标准规则集，覆盖千兆内日常家庭极佳 |
| **x86_64 软路由工控机（如 J4125 / N100 / N5105）** | ≥ 16 GB SSD / 4–8 GB RAM | **性能完全过剩（轻松跑满千兆以上宽带加密）** | 全能王者：轻松承载完整 OpenClash 巨型覆写规则、GeoSite、AdGuardHome 与多端并发 |

### 5. OpenWrt 终端排障检查与“旁路由（Sidecar Gateway）”防死环实战 SOP
登录路由器 SSH（或终端网页 \`ttyd\`）运行下方四行检查，可瞬间看清是不是闪存爆满或防火墙版本选错：
\`\`\`sh
# 1. 第一眼查剩余可用存储空间与剩余内存（overlay 必须留至少 >20MB 冗余防止规则更新写坏）
df -h /overlay && free -m

# 2. 查清当前 OpenWrt 到底是旧 fw3 (iptables) 还是新 fw4 (nftables)
ls -l /sbin/fw3 /sbin/fw4 2>/dev/null && nft list tables 2>/dev/null

# 3. 验证网关自身基础 DNS 与核心日志报错
logread -e "openclash\|nikki\|passwall\|homeproxy" | tail -n 30
\`\`\`
- **最推荐家庭方案 —— 单臂旁路由架构设置口诀**：光猫接主路由完成稳定拨号与全屋 Wi-Fi 覆盖（哪怕旁路由折腾挂了也不影响家里老人看国内电视！）；旁路由仅单线接入主路由 LAN 口：
  1. 将旁路由 LAN 口固定设为与主路由同网段静态 IP（例主路由 \`192.168.1.1\`，旁路由设为 \`192.168.1.2\`，网关及默认 DNS 指向 \`192.168.1.1\`）；
  2. 在旁路由 LAN 接口里勾选 **「忽略此接口（关闭 DHCP 服务）」**；
  3. 仅在需要代理的电脑/Apple TV/手机上手动将 Wi-Fi 网关与 DNS 填为 \`192.168.1.2\`，其他全屋电视盒、摄像头完全继续走主路由 \`192.168.1.1\`。**彻底物理零损耗实现安全隔离！**
- **IPv6 防泄漏必须关掉的三处**：如果家庭宽带默认下发原生公网 IPv6，当路由器代理未接管 IPv6 流量时，支持 IPv6 的海外网站（Google/YouTube/Netflix）会直接绕开代理规则走本地 IPv6 撞墙！初期排障最稳做法：在测试确认需要完全路由透明时，妥善配置插件内的 IPv6 DNS 解析禁用或合理转发策略，防止“IPv4 走代理 IPv6 直连撞墙”。

### 6. 全屋客厅智能设备与物联网终端 ACL 隔离完整配置标准（防偷流与断网终极防线）
把软路由当成家庭出口网关后，最常见灾难有两个：第一是老人看国内芒果 TV、爱奇艺顺手把 200GB 机场流量三天下完；第二是家里扫地机、小米米家网关、海康监控摄像头走代理后频频掉线离线报错。请在 OpenClash「访问控制（ACL）」或 PassWall2「访问控制」严格建立下述黑白分班隔离清单：

| 家庭局域网硬件设备分类 | 是否应该走软路由代理内核转发？ | 正确 ACL 处理规则设定 | 如果配反了会立刻发生什么灾难？ |
|---|---|---|---|
| **工作笔记本 / 研发台式机 / 程序员主机** | 是（仅海外请求走节点，国内域走直连） | 加入允许代理列表（默认走 Rule 规则分流） | 开发者拉取 GitHub、调 AI 接口与查阅外网开发资料全部受阻 |
| **Apple TV / Google TV / 海外流媒体盒子** | 是（核心受益设备） | 允许代理；开启高质量流媒体解锁规则与 DNS 净化 | 无法观看海外 4K 流媒体或打开即报地区不支持错码 |
| **国产电视盒 / 小米电视系统广告与国产爱优腾客户端** | **绝对禁止绕外网！** | 在路由器 DHCP 绑定固定 IP 并放入 **「不走代理（Bypass MAC/IP）」** | 家里人晚上看一集 4K 国产剧就悄悄绕出国白扣 10GB+ 机场套餐流量 |
| **智能家居监控摄像头 / 扫地机器人 / 空调伴侣** | **绝对禁止绕外网！** | **「不走代理（Bypass）」**（彻底排除路由器劫持） | 实时云录像推流吃爆每月套餐流量且设备极易离线报控制失灵 |
| **家庭群晖 Synology / 威联通 NAS（BT下载机）** | **核心下载进程禁止走机场节点！** | 将 NAS IP 设为不走代理；若仅为个别套件查封包元数据再开单端口 | **最恐怖流量黑洞**：通宵 PT/BT 下载一次电影能一夜把整年 500GB 全部烧光 |
| **国行 PS5 / Switch / Xbox 主机** | 若仅下港/日服数字包可短暂辅助，联机不建议走普通节点 | 普通时段不走或按需手动勾选单台 MAC；硬核外服联机用专用加速盒子 | 误挂普通高延迟 TCP 节点联机疯狂掉线卡顿，或下载 100GB 游戏吃空机场 |

### 7. OpenWrt 固件升级前核心备份与灾难秒恢复守则
家庭软路由只要停机一分钟，全屋手机和电脑都会集体没网被家人投诉！动手折腾更新 OpenWrt 固件或升级 OpenClash/PassWall2/Nikki 前，务必养成以下 4 个专业习惯：
1. **每次改配置前，在路由器「系统 → 备份与升级」点击【生成备份】**，把 \`backup-xxx.tar.gz\` 存回电脑桌面；
2. **用单臂旁路由架构做物理冗余保险**：即使旁路由因为误改内核崩溃重启，只需在需要上网的电脑手机里把 Wi-Fi 的网关地址从旁路由（\`192.168.1.2\`）顺手一键调回主路由（\`192.168.1.1\`），全屋正常国内网立即可用零焦虑；
3. **升级插件前先在终端执行 \`df -h /overlay\`**：确认剩余空间充足再按包管理器升级，防止写一半卡满闪存；
4. **切忌随手打开路由器端的“第三方自动覆写巨大去广告规则库（十几万条规则）”**：巨型正则广告规则会剧烈拖慢百元路由器 DNS 查询速率甚至把 256MB 内存直接跑爆宕机。保持轻量精准 \`Rule\` 分流最稳妥。

### 8. OpenWrt 与 \`dnsmasq / AdGuardHome\` 53 端口冲突排查与 ImmortalWrt 选型细节
家庭软路由新手装完代理插件却发现全屋网页一并打不开（甚至连路由器后台域名也解析失效）的头号原因，就是 **DNS 53 端口争夺死锁与转发死环**：
- **厘清各自监听端口分工边界**：路由器里系统默认负责局域网 DHCP 与本地主机域名解析的是 \`dnsmasq\`（标准占用 \`53\` 端口）。如果您同时开启了 \`OpenClash\` / \`Nikki\` 内建的 DNS 劫持（或又叠装了 \`AdGuardHome\`），绝对不允许两个服务同时试图抢占 \`0.0.0.0:53\`！
- **规范安全的串联链路顺序**：让局域网所有设备查询先过 \`dnsmasq\`（继续守在 53 端口负责内网 DHCP 主机名称，如 \`nas.lan\`），然后 \`dnsmasq\` 把外部未知域名请求单向转发给运行在 \`7874\` / \`1053\` 等高位安全端口的代理内核内置 DNS；**绝不让代理内核把外部 DNS 解析又转回头丢回 53 端口形成无限死循环！**
- **官方原版 OpenWrt vs ImmortalWrt 软件源现实区别**：如果您在官方纯净版 OpenWrt（23.05 / 24.x）下安装国内常用代理插件，默认官方仓库不自带大量闭源或中文分流面板依赖包，往往需要对照具体软件项目 README 添加对应的签名软件源（\`opkg\` 密钥验证后更新）；切勿盲目去不明网盘下载来路不清的一体化所谓“魔改满血带后门积分挖矿版刷机固件包”！始终仅信任源码完全公开透明构建链的纯净发行版与活跃作者仓库。
- **跨季度软路由健康自检四项**：1. 看一眼路由器首页温度（无风扇塑料壳机器夏天别塞进封闭弱电箱密闭闷死热降频）；2. 检查闪存 \`/overlay\` 可用剩余依然充足；3. 检查地理数据库是否成功自动或手工更新至本月最新版本；4. 用笔记本对比一下直连测速与过软路由加解密测速，确认路由器 CPU 单核占满率仍有充裕空间。
`,
      faqs: [
        { q: '家里已经有硬路由了，值得专门折腾一台 OpenWrt 软路由挂机场吗？', a: '如果全家只有一两台手机电脑，单机装客户端已经极其省心；只有当家中需要覆盖智能电视盒（看 4K Apple TV/Google TV）、多台无法装软件的游戏主机（Switch/PS5）、或者全屋十余台设备协同办公时，软路由的集中管理优势才真正体现出来。' },
        { q: 'OpenWrt 路由器上运行着代理插件，出门在外手机还要装客户端吗？', a: '需要！路由器只守护家里这个局域网 Wi-Fi。您带着手机走出家门切换成 5G 蜂窝网络或连接公司 Wi-Fi 时，流量不经过家里的路由器，所以手机本地仍然要装 Shadowrocket / v2rayNG。' },
        { q: 'OpenClash 启用后家里所有国内视频和百度网盘忽然走起了机场流量，怎么阻止？', a: '这是“规则分流未开启或 GeoSite 数据缺失”的典型表现。在 OpenClash 模式设置中选择「Rule 模式」并启用「绕过中国大陆 IP」，检查 GeoIP/GeoSite 数据库是否完整更新，同时在访问控制里把客厅摄像头、NAS 下载机加入“不走代理”的设备黑名单。' },
        { q: 'PassWall2 和 OpenClash 哪个对机场订阅支持更好？', a: '若您买的机场主打标准 Clash YAML 订阅（多数机场如今首选格式），OpenClash 与 Nikki 直接完整保留全部机场编写好的策略组和倍率分组；若机场主要给单节点或 Base64 订阅链接，PassWall2 上手更简单直接。' },
        { q: '家用硬路由（例如几十块钱的小米/TP路由器）能直接安装这些 OpenWrt 插件吗？', a: '原生官方出厂系统绝不支持安装。必须设备本身硬件支持且已经成功刷入了第三方编译的 OpenWrt / ImmortalWrt 固件，并且闪存与运存规格达标才可以安装。刷机存在变砖风险，务必量力而行。' },
        { q: '软路由挂机场算作机场后台“1 台设备”还是会算成家里所有的“10 台设备”？', a: '对绝大多数机场服务端而言，同一家庭宽带下由 OpenWrt 单机向外建立加密隧道，来源公网出口 IP 只有一个，往往被视作 1 个活跃出口 IP；但家里十台设备并发开几十个连接线程依然会体现为高并发特征，购买前建议优先挑选支持多设备或不限设备套餐。' },
        { q: '新版 OpenWrt 装插件提示“缺少 firewall4 依赖或 kmod-nft-tproxy 内核模块不匹配”怎么办？', a: 'OpenWrt 内核模块（kmod）严格绑定构建编译版本。不要去网上到处乱下载版本不匹配的单独 ipk 包强装，应前往固件对应官方软件源（opkg feeds）安装匹配版本，或直接选用专门针对当前固件版本编译的发行版。' },
        { q: 'HomeProxy 和 Nikki 这两个新锐插件和传统 OpenClash 有什么不同？', a: '两者抛弃了沉重的历史旧代码包袱，分别紧密围绕现代 sing-box 内核和 Mihomo 内核 + OpenWrt 原生 nftables（firewall4）设计，配置体积更轻量、启动速度更快且契合最新官方分支规范。' },
      ],
    },
  ];

  for (const pf of platformProfiles) {
    const pfClients = clients.filter((c) => c.platforms.includes(pf.id));
    const osSpecificTipMap = {
      windows: '在 Windows 10/11 环境部署时，建议把程序安装在纯净纯英文路径（避免系统中文目录与 Program Files 写入拦截），下载时对比官方 Hash 区分 \`x64\` 与 \`arm64\` 安装包；如需接管终端或 Docker/WSL2 请配置轻量系统服务模式开启 TUN 并关闭其他冲突网游加速器。',
      macos: '在 macOS（Apple Silicon M系与 Intel 平台）安装时，务必严格核对 \`aarch64/arm64\` 与 \`x86_64\` 芯片后缀避免跑慢速转译；如遇开源工具系统隔离弹窗切忌执行全盘关闭防线脚本，请在系统设置隐私安全性里单独点击放行并注意卸载 TUN 扩展前的清理流程。',
      android: '在 Android 手机端选用时，现代主流机型统一认准 \`arm64-v8a\` 版安装包（拒装不明第三方修改汉化 APK），初次启动允许系统 \`VpnService\` 接口后立即去定制系统省电白名单开启“无限制后台 + 多任务加锁”，同时启用分应用代理排除网银、微信与国内视频防偷跑流量。',
      ios: '在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。',
      linux: '在 Linux（Ubuntu / Debian / Fedora / Arch）部署时，优先挑选 \`amd64/arm64\` 原生 \`.deb\` / \`.rpm\` 或带执行权限校验的 \`AppImage\`，无桌面主机则选用 \`v2rayA\` 网页管理面板或 \`systemd\` 守护；务必通过 \`setcap cap_net_admin\` 赋予最小权限而非直接以 \`sudo\` 运行图形桌面，容器拉镜像需单配 Docker Daemon 代理。',
      openwrt: '在 OpenWrt 软路由端部署时，上线前务必 SSH 核查 \`overlay\` 闪存剩余空间及系统究竟处于旧版 \`fw3 (iptables)\` 还是新版 \`fw4 (nftables)\` 架构；同时做好客厅国产机顶盒、NAS 下载机与监控摄像头的 ACL 绕过隔离列表，谨防全屋误开全局一夜抽干机场包月额度。',
    };
    const osNote = osSpecificTipMap[pf.id] || `在 ${pf.name} 环境配置前核对系统架构与官方仓库验证状态。`;
    const clientCardsMd = pfClients
      .map((c) => {
        const qaBlock = c.faqs.map((f) => `  - **问（${pf.name} 端适配关注）：${f.q}**\n    答：${sanitizeMdText(f.a)}`).join('\n');
        return `### #${String(c.order).padStart(2, '0')} ${c.name} —— ${pf.name} 平台部署档案（\`${c.clientId}-${pf.id}\`）
- **${pf.name} 版官方验证来源与版本备注**：${c.officialUrl.startsWith('http') ? `[${c.name} 官方项目/发布主页](${c.officialUrl})` : c.officialUrl}（跨平台清单归属：${c.platformsRaw}；搭载内核：${c.cores.join(' / ') || '以官方最新说明为准'}；核验：${c.checkedNote}）
- **核心简介与 ${pf.name} 适配切入**：${sanitizeMdText(c.answerFirst)} ${sanitizeMdText(c.factsText)}
- **针对 ${pf.name} 系统的专属落地规范提醒**：${osNote}
- **${pf.name} 用户高频疑问实录**：
${qaBlock}`;
      })
      .join('\n\n');

    writePage(
      `clients/${pf.id}/index.md`,
      {
        seoTitle: pf.seoTitle,
        h1: pf.h1,
        description: pf.desc,
        shortTitle: `${pf.name}客户端`,
        categoryLabel: `N-Connect · ${pf.name}平台白皮书`,
        statusLabel: `收录${pfClients.length}款完整档案`,
        sourceLabel: '代理客户端知识库 V2.0',
        schemaType: 'CollectionPage',
        topToolComponent: 'CompatibilityMatrix',
        topToolProps: { defaultPlatform: pf.id },
        datePublished: '2026-12-14',
        dateModified: '2026-12-14',
        faqs: pf.faqs,
      },
      `
## 一、Answer-First ${pf.name} 平台客户端全貌

**${pf.name} 平台当前共收录 ${pfClients.length} 款经过来源核对的主流代理客户端档案。** 选型核心不在于盲目追新，而在于确保所选工具原生匹配您的设备 CPU 架构、系统安全权限边界以及您所购机场放出的订阅格式。下方完整展开平台专属深度调优步骤，以及这 ${pfClients.length} 款软件各自的原厂特征与问答档案。

---

${pf.platformGuide}

${tailEnrich[pf.id] || ''}

---

## 二、${pf.name} 平台全部 ${pfClients.length} 款收录客户端逐款深度档案（含原生问答）

${clientCardsMd}

---

## 三、延伸联动导航

- 全平台 28 款横向矩阵检索：[代理客户端总览](/clients/)
- 双端规则协同与常见格式兼容：[设备连接准备指南](/connect/)
- 配好客户端遇超时或 DNS 报错：[规则式故障诊断中心](/diagnostics/)

${renderFaqSection(pf.faqs)}
`.trim()
    );
  }
}
