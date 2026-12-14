---
seoTitle: "机场代理客户端大全（28款完整档案与六平台兼容矩阵）｜机场鸟"
h1: "机场代理客户端大全：28 款跨平台工具官方入口与兼容性研究"
description: "完整收录 28 款代理客户端官方档案与 84 条原生问答，覆盖 Windows、macOS、Android、iOS、Linux 与 OpenWrt 六大平台，解析 Mihomo/sing-box/Xray 内核兼容与安全规范。"
shortTitle: "客户端大全"
categoryLabel: "N-Connect · 一级枢纽白皮书"
statusLabel: "28款全量完整档案"
sourceLabel: "通用机场代理客户端知识库 V2.0"
schemaType: "CollectionPage"
topToolComponent: "CompatibilityMatrix"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faqs:
  - q: "代理客户端（如 Clash Verge Rev、Shadowrocket）和机场订阅之间是什么关系？"
    a: "第三方通用客户端只是本地网络连接与规则调度软件，本身不含任何代理节点；机场提供的是服务端线路与订阅链接。购买机场不必然附带收费软件授权，买断客户端软件也不包含任何流量套餐。"
  - q: "为什么同一机场有的客户端连得上、有的客户端提示格式错误？"
    a: "因为不同客户端底层搭载的代理内核不同（如 Mihomo、Xray-core、sing-box），各自支持的配置文件格式也不同（Clash YAML vs sing-box JSON vs 通用 Base64）。必须同时确认机场输出格式与客户端内核支持的协议（如 VLESS-Reality、Hysteria 2、AnyTLS）三者对齐。"
  - q: "6 大级兼容状态（实测支持、可靠资料支持、有条件支持等）有什么实际区别？"
    a: "这是防止虚假兼容宣传的严谨分级：“实测支持”指在真实系统下实际跑通订阅；“可靠资料支持”源自软件官方仓库/商店文档明确声明；“有条件支持”指需特定内核版本或开启转换；而缺乏证据时一律标注“资料不足”或“未测试”，绝不猜填。"
  - q: "开源免费客户端（如 Clash Verge Rev、v2rayN、FlClash、v2rayNG）和付费软件（Shadowrocket、Surge）怎么选？"
    a: "在 Windows、macOS、Android、Linux 和 OpenWrt 端，开源社区维护的软件已极其成熟，普通用户完全无需购买付费壳；唯独在 iOS/iPadOS 平台因苹果生态商店机制，主流稳定通用软件多为一次性买断或订阅制付费应用。"
  - q: "为什么不能从搜索引擎随便找个网盘下载别人打包好的“一键安装绿色客户端”？"
    a: "代理软件拥有系统级流量与本地端口接管权限。第三方二次 repack 的绿色版常夹带远控木马、浏览器凭证窃取程序或恶意广告劫持代码。必须坚持从上方官方 GitHub 项目链接或正规应用商店安装。"
  - q: "Mihomo、sing-box 和 Xray-core 三大内核目前分别有什么特点？"
    a: "Mihomo（原 Clash Meta）继承了最成熟的 Clash YAML 规则组与策略测速生态；sing-box 以现代统一 JSON 配置和极强跨平台高性能见长；Xray-core 是 VLESS 与 Reality 协议的原始主导核心，广泛被 v2rayN / v2rayNG / PassWall2 采用。"
  - q: "机场商家只提供了自家专有客户端（Windows/Android），不支持第三方订阅会有什么麻烦？"
    a: "如果您日后换了 Mac M 系列笔记本、iPhone、Linux 开发机或想在家部署 OpenWrt 软路由，纯封闭自研端常常无法覆盖这些设备，也无法让您自由整合主备双线订阅或精细自定义分流规则。"
  - q: "更新代理客户端大版本时怎么避免把辛辛苦苦调好的分流配置搞丢？"
    a: "在点击更新或卸载旧版前，务必把现有的订阅链接以及自定义覆写脚本（Script/Mixin）导出备份到本地文档目录；许多跨内核版本升级不自动向下兼容旧配置文件结构。"
  - q: "为什么手机和电脑都要安装代理软件，有没有办法只在路由器装一个？"
    a: "家里固定环境可以在 OpenWrt 软路由装 OpenClash / Nikki / HomeProxy 实现全屋覆盖；但一旦带着手机、笔记本出门用蜂窝网或公司 Wi-Fi，依然必须在每台移动设备各自安装本地客户端。"
  - q: "页面顶部的“设备连接准备自检清单”会把我的电脑型号发到服务器吗？"
    a: "不会。该清单是纯前端静态交互复选框，不会探测您的真实设备型号、IP 或软件列表，仅作为安装操作前的自我核对辅助工具。"
---

## 一、Answer-First 客户端选型核心结论

**选择代理客户端，绝不是找“界面最炫的那个”，而是严格匹配「手持设备操作系统 + 机场输出的订阅格式 + 节点使用的传输协议」这三层技术要件。** 机场鸟共收录 **28 款** 跨六大操作系统的主流代理客户端官方档案（含 84 条原生问答与官方仓库入口），将软件工具、网络内核与机场服务彻底解耦，杜绝任何非官方篡改安装包与破解软件引导。

---

## 二、六大平台精准入口（按设备直达实操指南）

| 操作系统平台 | 收录代表软件（部分） | 默认主力配置格式 | 安装与权限重点注意事项 | 直达专题页 |
|---|---|---|---|---|
| **Windows** | Clash Verge Rev、v2rayN、FlClash、Nyanpasu、Hiddify、Karing | Clash YAML / Xray / sing-box | 区分 `x64` 与 `arm64`；开 TUN 服务模式需管理员权限与放行安全软件 | [Windows 指南](/clients/windows/) |
| **macOS** | Clash Verge Rev、Surge Mac、sing-box for macOS、FlClash、Hiddify | Clash YAML / Surge / sing-box | 务必区分 Apple Silicon (`arm64`) 与 Intel (`x64`)；首次打开未公证包须系统安全放行 | [macOS 指南](/clients/macos/) |
| **Android** | v2rayNG、Clash Meta for Android、FlClash、NekoBox、sing-box、Karing | Base64 / Clash YAML / sing-box | 优先下载 `arm64-v8a` APK；授予 `VpnService` 权限并关闭系统省电杀后台 | [Android 指南](/clients/android/) |
| **iOS / iPadOS** | Shadowrocket、Stash、Quantumult X、Surge 5、sing-box、Streisand、Potatso | Base64 / Clash / QX / Surge | **仅限官方 App Store 下载**；区分商店地区与付费买断成本，禁用不明共享 ID | [iOS 指南](/clients/ios/) |
| **Linux** | v2rayA、sing-box for Desktop、Clash Verge Rev、FlClash、Hiddify | YAML / JSON / WebUI | 区分 AppImage / DEB / RPM 打包格式；systemd 托管及 `CAP_NET_ADMIN` 网卡授权 | [Linux 指南](/clients/linux/) |
| **OpenWrt** | OpenClash、PassWall2、Nikki、HomeProxy | Clash YAML / Xray / sing-box | 严查固件架构、剩余 `overlay` 空间与 `iptables` vs `firewall4/nftables` 兼容 | [OpenWrt 指南](/clients/openwrt/) |

---

## 三、全站 28 款代理客户端官方规格总矩阵

| 序 | 客户端名称 | 适用平台范围 | 内核线索 | 常见协议线索 | 独立研究重心 | 官方参考入口 |
|---|---|---|---|---|---|---|
| #01 | **Clash Verge Rev** | Windows、macOS、Linux | Mihomo | 多协议/待核 | Mihomo、Clash YAML、系统代理与TUN | [官方项目页](https://github.com/clash-verge-rev/clash-verge-rev) |
| #02 | **v2rayN** | Windows、macOS、Linux | sing-box / Xray-core / Clash系内核 | 多协议/待核 | 多核心、节点管理与配置格式 | [官方项目页](https://github.com/2dust/v2rayN) |
| #03 | **FlClash** | Windows、Android、macOS、Linux | Clash系内核 | 多协议/待核 | 跨平台规则管理与Clash配置 | [官方项目页](https://github.com/concord-net/FlClash) |
| #04 | **Clash Nyanpasu** | Windows、macOS、Linux | Clash系内核 | 多协议/待核 | 桌面配置增强、内核与迁移 | [官方项目页](https://github.com/LibNyanpasu/clash-nyanpasu) |
| #05 | **Hiddify** | Windows、Android、iOS/iPadOS、macOS、Linux | sing-box / Xray-core | 多协议/待核 | 跨平台多协议及配置导入 | [官方项目页](https://github.com/hiddify/hiddify-app) |
| #06 | **Karing** | Windows、Android、iOS/iPadOS、macOS、Linux | sing-box / Clash系内核 | 多协议/待核 | 多订阅、路由规则与sing-box生态 | [官方项目页](https://github.com/KaringX/karing) |
| #07 | **Clash Mi** | Windows、Android、iOS/iPadOS、macOS、Linux | Mihomo | 多协议/待核 | 跨平台Mihomo与YAML配置 | [官方项目页](https://github.com/KaringX/clashmi) |
| #08 | **Clash Party** | Windows（原资料）；macOS、Linux安装包需按发行版核对 | Mihomo | 多协议/待核 | 项目更名、配置迁移及覆写 | [官方项目页](https://github.com/mihomo-party-org/clash-party) |
| #09 | **v2rayNG** | Android | Xray-core / Clash系内核 | 多协议/待核 | Android节点管理、Xray与v2fly | [官方项目页](https://github.com/2dust/v2rayNG) |
| #10 | **Clash Meta for Android** | Android | Xray-core / Clash系内核 | 多协议/待核 | Android规则配置、VPN权限及订阅 | [官方项目页](https://github.com/MetaCubeX/ClashMetaForAndroid) |
| #11 | **NekoBox for Android** | Android | Xray-core / Clash系内核 | 多协议/待核 | 历史客户端、维护归档及迁移 | [官方项目页](https://github.com/MatsuriDayo/NekoBoxForAndroid) |
| #12 | **sing-box for Android** | Android | sing-box | 多协议/待核 | 官方图形客户端与原生配置 | [官方项目页](https://sing-box.sagernet.org/clients/) |
| #13 | **Shadowrocket** | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 以官方最新说明为准 | 多协议/待核 | Apple设备规则代理、订阅及购买条件 | [官方项目页](https://apps.apple.com/us/app/shadowrocket/id932747118) |
| #14 | **Stash** | iOS/iPadOS（原资料）；Apple TV等以商店为准 | Mihomo | 多协议/待核 | Clash风格规则、策略组与覆写 | [官方项目页](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) |
| #15 | **Quantumult X** | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | Clash系内核 | 多协议/待核 | 规则、请求重写、脚本与DNS | [官方项目页](https://apps.apple.com/us/app/quantumult-x/id1443988620) |
| #16 | **Surge 5** | iOS/iPadOS | 以官方最新说明为准 | 多协议/待核 | 移动端网络诊断、规则与授权 | [官方项目页](https://apps.apple.com/us/app/surge-5/id1442620678) |
| #17 | **sing-box for iOS** | iOS/iPadOS | sing-box | 多协议/待核 | Apple官方客户端、配置及分发状态 | [官方项目页](https://sing-box.sagernet.org/clients/apple/) |
| #18 | **Streisand** | iOS/iPadOS | 以官方最新说明为准 | VLESS / VMess / Trojan / Hysteria 2 | 多协议节点及Apple端版本条件 | [官方项目页](https://apps.apple.com/us/app/streisand/id6450534064) |
| #19 | **Potatso** | iOS/iPadOS（原资料） | Mihomo | Shadowsocks | 协议兼容、产品变化及软件付费 | [官方项目页](https://apps.apple.com/us/app/potatso/id1239860606) |
| #20 | **OneClick** | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 以官方最新说明为准 | VMess / Trojan / Shadowsocks | 轻量客户端与软件身份辨别 | [官方项目页](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197) |
| #21 | **Surge Mac** | macOS | Clash系内核 | 多协议/待核 | 桌面网络调试、授权及版本迁移 | [官方项目页](https://nssurge.com/support/mac/release-notes/) |
| #22 | **sing-box for macOS** | macOS | sing-box / Clash系内核 | 多协议/待核 | Apple原生配置与独立安装包 | [官方项目页](https://sing-box.sagernet.org/clients/apple/) |
| #23 | **v2rayA** | Linux、部分路由与网关（原资料）；项目亦列Windows、macOS | Xray-core / Clash系内核 | 多协议/待核 | Web管理、Linux主机及透明代理 | [官方项目页](https://github.com/v2rayA/v2rayA) |
| #24 | **sing-box for Desktop** | Linux（原资料）；官方目录另列Windows | sing-box / Xray-core | 多协议/待核 | 官方桌面客户端与核心程序区分 | [官方项目页](https://sing-box.sagernet.org/clients/) |
| #25 | **OpenClash** | OpenWrt | Mihomo | 多协议/待核 | 路由器规则代理与依赖核查 | [官方项目页](https://github.com/vernesong/OpenClash) |
| #26 | **PassWall2** | OpenWrt | sing-box / Xray-core / Clash系内核 | 多协议/待核 | LuCI、多核心及访问控制 | [官方项目页](https://github.com/Openwrt-Passwall/openwrt-passwall2) |
| #27 | **Nikki** | OpenWrt | Mihomo | 多协议/待核 | Mihomo透明代理与固件前置条件 | [官方项目页](https://github.com/nikkinikki-org/OpenWrt-nikki) |
| #28 | **HomeProxy** | OpenWrt/ImmortalWrt环境（具体固件需核实） | Mihomo / sing-box / Xray-core | VLESS / VMess / Trojan / Shadowsocks | sing-box路由代理、固件与架构 | [官方项目页](https://github.com/immortalwrt/homeproxy) |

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

### #01 Clash Verge Rev（`clash-verge-rev`｜Windows、macOS、Linux）
- **核心档案介绍**：Clash Verge Rev是面向Windows、macOS、Linux的网络配置与连接管理软件档案。本文重点研究Mihomo、Clash YAML、系统代理与TUN，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。桌面图形客户端，项目说明支持Windows、macOS与Linux；原资料记录Mihomo、规则及TUN。
- **版本核验与功能**：桌面图形客户端，项目说明支持Windows、macOS与Linux；原资料记录Mihomo、规则及TUN。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/clash-verge-rev/clash-verge-rev)
- **问：开启系统代理是否就等于开启TUN？** 答：不是。系统代理依赖应用遵循代理设置，TUN是另一类流量接管机制；具体权限、路由及行为取决于系统和客户端版本。
- **问：Clash Verge Rev官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/clash-verge-rev/clash-verge-rev)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Clash Verge Rev能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Verge Rev当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #02 v2rayN（`v2rayn`｜Windows、macOS、Linux）
- **核心档案介绍**：v2rayN是面向Windows、macOS、Linux的网络配置与连接管理软件档案。本文重点研究多核心、节点管理与配置格式，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明支持Xray、sing-box等核心及三大桌面平台；具体协议按选用核心与版本核对。
- **版本核验与功能**：项目说明支持Xray、sing-box等核心及三大桌面平台；具体协议按选用核心与版本核对。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/2dust/v2rayN)
- **问：为什么同一节点换核心后可能无法连接？** 答：核心实现、传输参数与版本能力可能不同；应核对节点协议、TLS及传输配置，不能认为所有核心完全兼容。
- **问：v2rayN官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/2dust/v2rayN)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：v2rayN能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及v2rayN当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #03 FlClash（`flclash`｜Windows、Android、macOS、Linux）
- **核心档案介绍**：FlClash是面向Windows、Android、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台规则管理与Clash配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。原仓库chen08209/FlClash本次访问跳转至concord-net/FlClash；保留原地址供历史教程识别。项目基于ClashMeta。
- **版本核验与功能**：原仓库chen08209/FlClash本次访问跳转至concord-net/FlClash；保留原地址供历史教程识别。项目基于ClashMeta。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/concord-net/FlClash)
- **问：旧版下载链接是否需要更新？** 答：需要检查项目迁移后的发布页与安装包签名；旧仓库跳转不代表任意镜像或同名安装包都可信。
- **问：FlClash官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/concord-net/FlClash)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：FlClash能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及FlClash当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #04 Clash Nyanpasu（`clash-nyanpasu`｜Windows、macOS、Linux）
- **核心档案介绍**：Clash Nyanpasu是面向Windows、macOS、Linux的网络配置与连接管理软件档案。本文重点研究桌面配置增强、内核与迁移，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。原资料记录桌面配置管理及多内核；各核心与平台的具体发行资产以项目版本为准。
- **版本核验与功能**：原资料记录桌面配置管理及多内核；各核心与平台的具体发行资产以项目版本为准。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/LibNyanpasu/clash-nyanpasu)
- **问：能直接复用其他Clash客户端的全部设置吗？** 答：不能保证。订阅内容、应用偏好、覆写脚本与内核设置是不同层次，迁移时须分别核对。
- **问：Clash Nyanpasu官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/LibNyanpasu/clash-nyanpasu)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Clash Nyanpasu能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Nyanpasu当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #05 Hiddify（`hiddify`｜Windows、Android、iOS/iPadOS、macOS、Linux）
- **核心档案介绍**：Hiddify是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台多协议及配置导入，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目资料列出sing-box、Xray及多种协议支持；具体功能以平台发行版为准。
- **版本核验与功能**：项目资料列出sing-box、Xray及多种协议支持；具体功能以平台发行版为准。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/hiddify/hiddify-app)
- **问：自动选择节点是否保证最快？** 答：不保证。选择逻辑依赖测试目标、网络波动与配置；一次探测的结果不等于长期体验。
- **问：Hiddify官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/hiddify/hiddify-app)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Hiddify能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Hiddify当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #06 Karing（`karing`｜Windows、Android、iOS/iPadOS、macOS、Linux）
- **核心档案介绍**：Karing是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究多订阅、路由规则与sing-box生态，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明支持Clash/sing-box路由规则；原资料将其列为sing-box系跨平台客户端。
- **版本核验与功能**：项目说明支持Clash/sing-box路由规则；原资料将其列为sing-box系跨平台客户端。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/KaringX/karing)
- **问：支持Clash规则是否意味着所有Clash YAML都能直接使用？** 答：不是。规则支持、配置解析与节点协议兼容性分别核对，不能以其中一项推断全部兼容。
- **问：Karing官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/KaringX/karing)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Karing能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Karing当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #07 Clash Mi（`clash-mi`｜Windows、Android、iOS/iPadOS、macOS、Linux）
- **核心档案介绍**：Clash Mi是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台Mihomo与YAML配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。
- **版本核验与功能**：项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/KaringX/clashmi)
- **问：Clash Mi和Karing是同一个软件吗？** 答：不是。它们是不同软件实体；应分别记录内核、配置能力、发行渠道与适用条件。
- **问：Clash Mi官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/KaringX/clashmi)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Clash Mi能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Mi当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #08 Clash Party（`clash-party`｜Windows（原资料）；macOS、Linux安装包需按发行版核对）
- **核心档案介绍**：Clash Party是面向Windows（原资料）；macOS、Linux安装包需按发行版核对的网络配置与连接管理软件档案。本文重点研究项目更名、配置迁移及覆写，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。本次核验项目已使用Clash Party名称，官方发布页仍可见发布记录。旧名称保留为别名。
- **版本核验与功能**：本次核验项目已使用Clash Party名称，官方发布页仍可见发布记录。旧名称保留为别名。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/mihomo-party-org/clash-party)
- **问：Mihomo Party是不是停更了？** 答：不能仅凭旧名称判断。原项目已以Clash Party名称发布；旧教程须标注对应版本，升级前备份配置。
- **问：Clash Party官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/mihomo-party-org/clash-party)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Clash Party能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Party当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #09 v2rayNG（`v2rayng`｜Android）
- **核心档案介绍**：v2rayNG是面向Android的网络配置与连接管理软件档案。本文重点研究Android节点管理、Xray与v2fly，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为Android客户端，支持Xray及v2fly核心；不要与桌面v2rayN混同。
- **版本核验与功能**：项目说明为Android客户端，支持Xray及v2fly核心；不要与桌面v2rayN混同。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/2dust/v2rayNG)
- **问：v2rayNG和v2rayN有什么区别？** 答：前者面向Android，后者是桌面客户端，核心、界面及配置导入能力须按各自版本判断。
- **问：v2rayNG官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/2dust/v2rayNG)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：v2rayNG能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及v2rayNG当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #10 Clash Meta for Android（`clash-meta-for-android`｜Android）
- **核心档案介绍**：Clash Meta for Android是面向Android的网络配置与连接管理软件档案。本文重点研究Android规则配置、VPN权限及订阅，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方仓库说明为Android规则隧道应用；包名com.github.metacubex.clash.meta。
- **版本核验与功能**：官方仓库说明为Android规则隧道应用；包名com.github.metacubex.clash.meta。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/MetaCubeX/ClashMetaForAndroid)
- **问：与旧Clash for Android是什么关系？** 答：两者不能仅凭名称视为相同发行包。应核实项目仓库、包名、维护状态与配置能力，旧教程单独标注。
- **问：Clash Meta for Android官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/MetaCubeX/ClashMetaForAndroid)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Clash Meta for Android能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Meta for Android当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #11 NekoBox for Android（`nekobox-android`｜Android）
- **核心档案介绍**：NekoBox for Android是面向Android的网络配置与连接管理软件档案。本文重点研究历史客户端、维护归档及迁移，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。原项目于2026-11-21归档；原资料亦记录其同名Google Play版本被第三方控制的警告。
- **版本核验与功能**：原项目于2026-11-21归档；原资料亦记录其同名Google Play版本被第三方控制的警告。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/MatsuriDayo/NekoBoxForAndroid)
- **问：现在还适合把NekoBox列为首选吗？** 答：不宜无条件推荐原归档项目。可保留历史资料与合法迁移指南，其他同名或分叉项目须单独验证。
- **问：NekoBox for Android官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/MatsuriDayo/NekoBoxForAndroid)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：NekoBox for Android能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及NekoBox for Android当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #12 sing-box for Android（`sing-box-android`｜Android）
- **核心档案介绍**：sing-box for Android是面向Android的网络配置与连接管理软件档案。本文重点研究官方图形客户端与原生配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方客户端目录确认Android入口；配置与协议应按sing-box文档及实际版本核对。
- **版本核验与功能**：官方客户端目录确认Android入口；配置与协议应按sing-box文档及实际版本核对。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://sing-box.sagernet.org/clients/)
- **问：SFA能否导入任意机场订阅？** 答：不能保证。原生配置、节点URI及其他客户端订阅格式不是同一概念，应核实当前客户端实际解析能力。
- **问：sing-box for Android官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://sing-box.sagernet.org/clients/)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：sing-box for Android能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及sing-box for Android当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #13 Shadowrocket（`shadowrocket`｜iOS/iPadOS（原资料）；其他Apple设备以商店为准）
- **核心档案介绍**：Shadowrocket是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究Apple设备规则代理、订阅及购买条件，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；软件是网络工具，不附送机场服务或节点。
- **版本核验与功能**：App Store产品页已核对；软件是网络工具，不附送机场服务或节点。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://apps.apple.com/us/app/shadowrocket/id932747118)
- **问：购买小火箭后还需要购买机场吗？** 答：如果没有已有的兼容网络服务或服务器配置，仍需要另行取得合法可用的服务；软件购买与服务订阅不是同一费用。
- **问：Shadowrocket官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/shadowrocket/id932747118)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Shadowrocket能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Shadowrocket当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #14 Stash（`stash`｜iOS/iPadOS（原资料）；Apple TV等以商店为准）
- **核心档案介绍**：Stash是面向iOS/iPadOS（原资料）；Apple TV等以商店为准的网络配置与连接管理软件档案。本文重点研究Clash风格规则、策略组与覆写，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；具体协议、覆写及平台支持参考对应版本。
- **版本核验与功能**：App Store产品页已核对；具体协议、覆写及平台支持参考对应版本。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)
- **问：Stash支持Clash配置是否代表完全兼容Mihomo？** 答：不能如此推断。配置字段、策略组、覆写和协议实现存在版本差异，须核对文档与实际配置。
- **问：Stash官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Stash能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Stash当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #15 Quantumult X（`quantumult-x`｜iOS/iPadOS（原资料）；其他Apple设备以商店为准）
- **核心档案介绍**：Quantumult X是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究规则、请求重写、脚本与DNS，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料记录高级规则、重写、脚本功能。
- **版本核验与功能**：App Store产品页已核对；原资料记录高级规则、重写、脚本功能。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://apps.apple.com/us/app/quantumult-x/id1443988620)
- **问：Quantumult X能直接使用所有Clash订阅吗？** 答：不保证。应区分专用配置格式、节点订阅及规则资源，第三方脚本或证书须审慎审核。
- **问：Quantumult X官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/quantumult-x/id1443988620)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Quantumult X能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Quantumult X当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #16 Surge 5（`surge-ios`｜iOS/iPadOS）
- **核心档案介绍**：Surge 5是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究移动端网络诊断、规则与授权，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料记录应用内购买，具体授权和功能按地区与版本核对。
- **版本核验与功能**：App Store产品页已核对；原资料记录应用内购买，具体授权和功能按地区与版本核对。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://apps.apple.com/us/app/surge-5/id1442620678)
- **问：购买iOS版本是否自动获得Mac授权？** 答：不能假定。不同平台及授权类型可能具有不同购买条件，以官方授权说明为准。
- **问：Surge 5官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/surge-5/id1442620678)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Surge 5能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Surge 5当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #17 sing-box for iOS（`sing-box-ios`｜iOS/iPadOS）
- **核心档案介绍**：sing-box for iOS是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究Apple官方客户端、配置及分发状态，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方Apple平台文档确认SFI/SFM/SFT命名体系；App Store名称与分发渠道可能变化，实际入口需从该文档复核。
- **版本核验与功能**：官方Apple平台文档确认SFI/SFM/SFT命名体系；App Store名称与分发渠道可能变化，实际入口需从该文档复核。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://sing-box.sagernet.org/clients/apple/)
- **问：找不到旧名称的sing-box应用怎么办？** 答：先检查项目官方Apple分发文档及当前商店入口；不能仅凭名称安装同名应用，也不建议使用来历不明的安装包。
- **问：sing-box for iOS官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://sing-box.sagernet.org/clients/apple/)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：sing-box for iOS能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及sing-box for iOS当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #18 Streisand（`streisand`｜iOS/iPadOS）
- **核心档案介绍**：Streisand是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究多协议节点及Apple端版本条件，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料列举VLESS、VMess、Trojan及Hysteria等，具体版本支持需确认。
- **版本核验与功能**：App Store产品页已核对；原资料列举VLESS、VMess、Trojan及Hysteria等，具体版本支持需确认。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://apps.apple.com/us/app/streisand/id6450534064)
- **问：是否支持所有Hysteria版本？** 答：不能只凭协议家族名称确认。Hysteria与Hysteria 2以及传输参数应按当前版本逐项核对。
- **问：Streisand官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/streisand/id6450534064)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Streisand能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Streisand当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #19 Potatso（`potatso`｜iOS/iPadOS（原资料））
- **核心档案介绍**：Potatso是面向iOS/iPadOS（原资料）的网络配置与连接管理软件档案。本文重点研究协议兼容、产品变化及软件付费，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。本次商店资料称其兼容Mihomo(Clash)，并列出月订阅、年订阅或一次性购买；原旧协议描述作为历史资料。
- **版本核验与功能**：本次商店资料称其兼容Mihomo(Clash)，并列出月订阅、年订阅或一次性购买；原旧协议描述作为历史资料。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://apps.apple.com/us/app/potatso/id1239860606)
- **问：Potatso还是只支持旧版Shadowsocks吗？** 答：不是可靠的当前概括。当前商店说明已涉及Mihomo兼容，具体协议与收费规则应按版本及地区重新核对。
- **问：Potatso官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/potatso/id1239860606)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Potatso能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Potatso当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #20 OneClick（`oneclick`｜iOS/iPadOS（原资料）；其他Apple设备以商店为准）
- **核心档案介绍**：OneClick是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究轻量客户端与软件身份辨别，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。商店资料列出Shadowsocks、Trojan、VMess等；原资料还记录订阅链接能力，须按版本核对。
- **版本核验与功能**：商店资料列出Shadowsocks、Trojan、VMess等；原资料还记录订阅链接能力，须按版本核对。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197)
- **问：OneClick是否代表所有同名应用都兼容？** 答：不是。必须根据App Store产品ID及开发者身份确定软件，不能按同名搜索结果随意下载安装。
- **问：OneClick官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：OneClick能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及OneClick当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #21 Surge Mac（`surge-mac`｜macOS）
- **核心档案介绍**：Surge Mac是面向macOS的网络配置与连接管理软件档案。本文重点研究桌面网络调试、授权及版本迁移，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方网站提供Mac版本发布说明，官方购买FAQ明确Mac版并非Mac App Store分发。
- **版本核验与功能**：官方网站提供Mac版本发布说明，官方购买FAQ明确Mac版并非Mac App Store分发。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://nssurge.com/support/mac/release-notes/)
- **问：Surge Mac应该去哪里下载？** 答：从开发者官网的发布与下载入口核对适用版本；不要把iOS应用商店版本与Mac独立安装程序混为一谈。
- **问：Surge Mac官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://nssurge.com/support/mac/release-notes/)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Surge Mac能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Surge Mac当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #22 sing-box for macOS（`sing-box-macos`｜macOS）
- **核心档案介绍**：sing-box for macOS是面向macOS的网络配置与连接管理软件档案。本文重点研究Apple原生配置与独立安装包，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方Apple平台文档列出SFM，具体安装方式与CPU架构以官方文档和发布资产为准。
- **版本核验与功能**：官方Apple平台文档列出SFM，具体安装方式与CPU架构以官方文档和发布资产为准。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://sing-box.sagernet.org/clients/apple/)
- **问：SFM与sing-box命令行内核相同吗？** 答：不是同一交付形态。图形客户端提供平台管理功能，命令行核心侧重配置执行；版本及安装包须分别核对。
- **问：sing-box for macOS官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://sing-box.sagernet.org/clients/apple/)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：sing-box for macOS能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及sing-box for macOS当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #23 v2rayA（`v2raya`｜Linux、部分路由与网关（原资料）；项目亦列Windows、macOS）
- **核心档案介绍**：v2rayA是面向Linux、部分路由与网关（原资料）；项目亦列Windows、macOS的网络配置与连接管理软件档案。本文重点研究Web管理、Linux主机及透明代理，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为Web客户端，涉及Xray系核心及Linux、Windows、macOS；各平台透明代理能力需按文档确认。
- **版本核验与功能**：项目说明为Web客户端，涉及Xray系核心及Linux、Windows、macOS；各平台透明代理能力需按文档确认。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/v2rayA/v2rayA)
- **问：没有桌面环境的Linux设备能使用v2rayA吗？** 答：原资料将其列为适合无传统桌面的场景。需核对服务运行环境、权限、管理界面访问范围与网络配置。
- **问：v2rayA官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/v2rayA/v2rayA)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：v2rayA能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及v2rayA当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #24 sing-box for Desktop（`sing-box-desktop`｜Linux（原资料）；官方目录另列Windows）
- **核心档案介绍**：sing-box for Desktop是面向Linux（原资料）；官方目录另列Windows的网络配置与连接管理软件档案。本文重点研究官方桌面客户端与核心程序区分，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。本次官方图形客户端目录已明确列出Windows及Linux的Desktop入口。
- **版本核验与功能**：本次官方图形客户端目录已明确列出Windows及Linux的Desktop入口。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://sing-box.sagernet.org/clients/)
- **问：sing-box Desktop和命令行版本需要分别写教程吗？** 答：可以合并在一个软件实体下分章节，明确图形版及核心程序的安装、配置方式差异，不应混用安装命令。
- **问：sing-box for Desktop官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://sing-box.sagernet.org/clients/)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：sing-box for Desktop能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及sing-box for Desktop当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #25 OpenClash（`openclash`｜OpenWrt）
- **核心档案介绍**：OpenClash是面向OpenWrt的网络配置与连接管理软件档案。本文重点研究路由器规则代理与依赖核查，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为OpenWrt的Clash客户端；原资料记录Mihomo/Clash规则代理及透明代理。
- **版本核验与功能**：项目说明为OpenWrt的Clash客户端；原资料记录Mihomo/Clash规则代理及透明代理。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/vernesong/OpenClash)
- **问：为什么路由器能安装插件却可能无法正常联网？** 答：插件、核心、CPU架构、固件、防火墙和DNS配置分别影响运行；应依据日志定位，不宜盲目替换网络规则。
- **问：OpenClash官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/vernesong/OpenClash)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：OpenClash能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及OpenClash当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #26 PassWall2（`passwall2`｜OpenWrt）
- **核心档案介绍**：PassWall2是面向OpenWrt的网络配置与连接管理软件档案。本文重点研究LuCI、多核心及访问控制，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明为OpenWrt LuCI代理应用；原资料记录Xray、sing-box及访问控制。
- **版本核验与功能**：项目说明为OpenWrt LuCI代理应用；原资料记录Xray、sing-box及访问控制。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/Openwrt-Passwall/openwrt-passwall2)
- **问：PassWall2与PassWall是同一个安装包吗？** 答：不应混同。确认项目名、插件包名、固件及依赖，分别阅读文档并保留恢复方案。
- **问：PassWall2官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/Openwrt-Passwall/openwrt-passwall2)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：PassWall2能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及PassWall2当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #27 Nikki（`nikki`｜OpenWrt）
- **核心档案介绍**：Nikki是面向OpenWrt的网络配置与连接管理软件档案。本文重点研究Mihomo透明代理与固件前置条件，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。本次项目README列出OpenWrt不低于24.10、Linux内核不低于5.13及firewall4。
- **版本核验与功能**：本次项目README列出OpenWrt不低于24.10、Linux内核不低于5.13及firewall4。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/nikkinikki-org/OpenWrt-nikki)
- **问：OpenWrt 23.05可以直接使用当前Nikki吗？** 答：当前所查README要求OpenWrt 24.10及以上，不能按当前版本直接承诺兼容23.05；历史版本单独核实。
- **问：Nikki官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/nikkinikki-org/OpenWrt-nikki)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：Nikki能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Nikki当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #28 HomeProxy（`homeproxy`｜OpenWrt/ImmortalWrt环境（具体固件需核实））
- **核心档案介绍**：HomeProxy是面向OpenWrt/ImmortalWrt环境（具体固件需核实）的网络配置与连接管理软件档案。本文重点研究sing-box路由代理、固件与架构，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。
- **版本核验与功能**：项目说明定位ImmortalWrt，明确ARM64/AMD64；不能将其描述为适配全部OpenWrt设备。（核对状态：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **官方入口**：[官方项目/发布主页](https://github.com/immortalwrt/homeproxy)
- **问：所有OpenWrt路由器都支持HomeProxy吗？** 答：不能保证。应检查固件分支、CPU架构、依赖包及项目支持范围，先备份再进行合法网络管理。
- **问：HomeProxy官方下载入口在哪里？** 答：本次核对的项目或产品页为[官方参考入口](https://github.com/immortalwrt/homeproxy)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
- **问：HomeProxy能使用所有机场套餐吗？** 答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及HomeProxy当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

---

## 六、安装与使用通用安全铁律

- **核对开发者签名与官方发布页**：绝不轻信任何“付费软件免费破解补丁”，特别是针对 Shadowrocket、Surge、Quantumult X 的所谓破解 IPA 或企业证书签名包，存在极高数据盗窃与设备变砖风险。
- **不将个人订阅粘贴给在线未知“订阅转换网站”**：把包含个人 Token 的订阅地址贴入第三方陌生在线转换 API，相当于交出节点使用钥匙；如需多格式解析，优先使用原生多格式客户端。
- **连接前完成系统准备自检**：可对照 [设备连接准备专题](/connect/) 完成双端规则核查。

## 常见问题深度解答（FAQ）

### 代理客户端（如 Clash Verge Rev、Shadowrocket）和机场订阅之间是什么关系？

第三方通用客户端只是本地网络连接与规则调度软件，本身不含任何代理节点；机场提供的是服务端线路与订阅链接。购买机场不必然附带收费软件授权，买断客户端软件也不包含任何流量套餐。

### 为什么同一机场有的客户端连得上、有的客户端提示格式错误？

因为不同客户端底层搭载的代理内核不同（如 Mihomo、Xray-core、sing-box），各自支持的配置文件格式也不同（Clash YAML vs sing-box JSON vs 通用 Base64）。必须同时确认机场输出格式与客户端内核支持的协议（如 VLESS-Reality、Hysteria 2、AnyTLS）三者对齐。

### 6 大级兼容状态（实测支持、可靠资料支持、有条件支持等）有什么实际区别？

这是防止虚假兼容宣传的严谨分级：“实测支持”指在真实系统下实际跑通订阅；“可靠资料支持”源自软件官方仓库/商店文档明确声明；“有条件支持”指需特定内核版本或开启转换；而缺乏证据时一律标注“资料不足”或“未测试”，绝不猜填。

### 开源免费客户端（如 Clash Verge Rev、v2rayN、FlClash、v2rayNG）和付费软件（Shadowrocket、Surge）怎么选？

在 Windows、macOS、Android、Linux 和 OpenWrt 端，开源社区维护的软件已极其成熟，普通用户完全无需购买付费壳；唯独在 iOS/iPadOS 平台因苹果生态商店机制，主流稳定通用软件多为一次性买断或订阅制付费应用。

### 为什么不能从搜索引擎随便找个网盘下载别人打包好的“一键安装绿色客户端”？

代理软件拥有系统级流量与本地端口接管权限。第三方二次 repack 的绿色版常夹带远控木马、浏览器凭证窃取程序或恶意广告劫持代码。必须坚持从上方官方 GitHub 项目链接或正规应用商店安装。

### Mihomo、sing-box 和 Xray-core 三大内核目前分别有什么特点？

Mihomo（原 Clash Meta）继承了最成熟的 Clash YAML 规则组与策略测速生态；sing-box 以现代统一 JSON 配置和极强跨平台高性能见长；Xray-core 是 VLESS 与 Reality 协议的原始主导核心，广泛被 v2rayN / v2rayNG / PassWall2 采用。

### 机场商家只提供了自家专有客户端（Windows/Android），不支持第三方订阅会有什么麻烦？

如果您日后换了 Mac M 系列笔记本、iPhone、Linux 开发机或想在家部署 OpenWrt 软路由，纯封闭自研端常常无法覆盖这些设备，也无法让您自由整合主备双线订阅或精细自定义分流规则。

### 更新代理客户端大版本时怎么避免把辛辛苦苦调好的分流配置搞丢？

在点击更新或卸载旧版前，务必把现有的订阅链接以及自定义覆写脚本（Script/Mixin）导出备份到本地文档目录；许多跨内核版本升级不自动向下兼容旧配置文件结构。

### 为什么手机和电脑都要安装代理软件，有没有办法只在路由器装一个？

家里固定环境可以在 OpenWrt 软路由装 OpenClash / Nikki / HomeProxy 实现全屋覆盖；但一旦带着手机、笔记本出门用蜂窝网或公司 Wi-Fi，依然必须在每台移动设备各自安装本地客户端。

### 页面顶部的“设备连接准备自检清单”会把我的电脑型号发到服务器吗？

不会。该清单是纯前端静态交互复选框，不会探测您的真实设备型号、IP 或软件列表，仅作为安装操作前的自我核对辅助工具。
