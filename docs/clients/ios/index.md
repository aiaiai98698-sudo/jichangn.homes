---
seoTitle: "iOS 苹果机场代理客户端大全（Shadowrocket/Stash/QX/Surge）｜机场鸟"
h1: "iOS 代理客户端研究：Shadowrocket、Stash、Quantumult X 与 Surge 5"
description: "全面梳理 iPhone / iPad 平台 11 款收录代理软件档案与原生问答、商店购买合规注意事项、杜绝共享 Apple ID 锁机风险及配置防丢技巧。"
shortTitle: "iOS / iPadOS客户端"
categoryLabel: "N-Connect · iOS / iPadOS平台白皮书"
statusLabel: "收录11款完整档案"
sourceLabel: "代理客户端知识库 V2.0"
schemaType: "CollectionPage"
topToolComponent: "CompatibilityMatrix"
topToolProps:
  defaultPlatform: "ios"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faqs:
  - q: "为什么国区 App Store 搜不到 Shadowrocket（小火箭）？有没有平替软件？"
    a: "由于地区应用商店上架法规与政策原因，绝大多数通用代理软件仅在中国大陆以外区域（如美区、港区、台区、日区等）App Store 上架，需使用对应地区本人合规管理的商店账户购买下载。切勿在淘宝或网页购买陌生共享账号并登录 iCloud 主设置。"
  - q: "iPhone 买了 Shadowrocket 后，需要再花钱升级里面的高级会员吗？"
    a: "以当前官方商店条款为准，Shadowrocket 通常为一次性买断制应用，买断后核心节点连接、规则分流和测速均已完整开放；极个别高级软件（如 Surge 5）则区分核心功能订阅/内购制，购买前看清价格详情。"
  - q: "iOS 上为什么打开 Shadowrocket 连着连着，切到后台一小时就自己断开了？"
    a: "iOS 系统对后台驻留内存有严格限制。可在软件设置中开启「按需连接（Connect On Demand）」，或者检查手机是不是开启了低电量模式、以及机场节点本身是否超时触发了系统回收通道。"
  - q: "Apple TV（tvOS 17+）可以装代理客户端看 4K 流媒体吗？"
    a: "从 tvOS 17 起苹果开放了原生 VPN 扩展支持，部分软件（如 Stash、Shadowrocket 等各自商店声明覆盖 tvOS 的版本）已经可以直接在 Apple TV 上独立运行配置，无需家里额外配软路由。"
  - q: "iPad 和 iPhone 用同一个本人的外区 Apple ID，买一次软件两台设备都要重买吗？"
    a: "同一 Apple ID 在同一地区商店内购买的正版通用软件（支持 iPhone/iPad 双端版），可以在您名下多台关联设备中共享已购项目下载，无需重复扣费。"
  - q: "iPhone 连接机场后开启了「全局路由」模式，为什么微信发图变慢且耗电飞快？"
    a: "全局路由让国内微信、支付宝、苹果本地服务全去境外服务器绕行了一大圈，耗时且剧烈增加电池调度负担。日常务必使用「配置 / Rule 规则」分流模式。"
  - q: "用 Shadowrocket 看节点列表有时测试延迟是红色的 Timeout，但点开网页其实能连上，正常吗？"
    a: "正常现象。如果软件的连通性测试方式设为 ICMP Ping 或节点服务端禁了某些探针端口，即使测试显示红字超时，实际 HTTPS 握手依然可能畅通；把 Shadowrocket 测速方式改为「URL / TCP」测试通常更贴近真实网页体感。"
  - q: "机场官网说不支持 Clash 订阅、只支持 V2Ray 链接，在 iOS 上怎么用？"
    a: "直接把该通用节点/Base64 订阅链接复制粘贴进 Shadowrocket、Streisand 或 sing-box for iOS 即可原生识别拉取，完全不需要先经过电脑转换。"
---

## 一、Answer-First iOS / iPadOS 平台客户端全貌

**iOS / iPadOS 平台当前共收录 11 款经过来源核对的主流代理客户端档案。** 选型核心不在于盲目追新，而在于确保所选工具原生匹配您的设备 CPU 架构、系统安全权限边界以及您所购机场放出的订阅格式。下方完整展开平台专属深度调优步骤，以及这 11 款软件各自的原厂特征与问答档案。

---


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
| **ChatGPT iOS 客户端总是弹地区错误** | 仅节点在新加坡，但默认规则把 `openai` 漏划进了默认的香港/自动测速兜底分组 | 在当前正在使用的 `.conf` 配置文件末尾上方，新增规则组 `DOMAIN-SUFFIX,chatgpt.com,新加坡节点` 并确保节点不跳变 |
| **从外区下载后直接拿旧的国内 ID 切回商店** | 日常使用完全没问题；仅等未来软件推出大更新时需短暂切回当时下载用的同一外区 ID 更新 | **防骗底线**：永不使用陌生人公开发布的账号登陆手机【iCloud 系统设置】，更新也仅在【App Store 右上角头像退出与登录】操作 |
| **订阅更新每次把旧节点名字重排序乱** | 未关闭乱序测速重排 | 到“设置 → 订阅”页面确认只开「打开时更新」并保留原始机场下发的排序列表 |




---

## 二、iOS / iPadOS 平台全部 11 款收录客户端逐款深度档案（含原生问答）

### #05 Hiddify —— iOS / iPadOS 平台部署档案（`hiddify-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[Hiddify 官方项目/发布主页](https://github.com/hiddify/hiddify-app)（跨平台清单归属：Windows、Android、iOS/iPadOS、macOS、Linux；搭载内核：sing-box / Xray-core；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：Hiddify是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台多协议及配置导入，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目资料列出sing-box、Xray及多种协议支持；具体功能以平台发行版为准。 项目资料列出sing-box、Xray及多种协议支持；具体功能以平台发行版为准。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：自动选择节点是否保证最快？**
    答：不保证。选择逻辑依赖测试目标、网络波动与配置；一次探测的结果不等于长期体验。
  - **问（iOS / iPadOS 端适配关注）：Hiddify官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://github.com/hiddify/hiddify-app)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：Hiddify能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Hiddify当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #06 Karing —— iOS / iPadOS 平台部署档案（`karing-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[Karing 官方项目/发布主页](https://github.com/KaringX/karing)（跨平台清单归属：Windows、Android、iOS/iPadOS、macOS、Linux；搭载内核：sing-box / Clash系内核；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：Karing是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究多订阅、路由规则与sing-box生态，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目说明支持Clash/sing-box路由规则；原资料将其列为sing-box系跨平台客户端。 项目说明支持Clash/sing-box路由规则；原资料将其列为sing-box系跨平台客户端。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：支持Clash规则是否意味着所有Clash YAML都能直接使用？**
    答：不是。规则支持、配置解析与节点协议兼容性分别核对，不能以其中一项推断全部兼容。
  - **问（iOS / iPadOS 端适配关注）：Karing官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://github.com/KaringX/karing)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：Karing能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Karing当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #07 Clash Mi —— iOS / iPadOS 平台部署档案（`clash-mi-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[Clash Mi 官方项目/发布主页](https://github.com/KaringX/clashmi)（跨平台清单归属：Windows、Android、iOS/iPadOS、macOS、Linux；搭载内核：Mihomo；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：Clash Mi是面向Windows、Android、iOS/iPadOS、macOS、Linux的网络配置与连接管理软件档案。本文重点研究跨平台Mihomo与YAML配置，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。 项目名称及说明明确覆盖上述五类系统；具体发布包和系统要求以版本为准。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：Clash Mi和Karing是同一个软件吗？**
    答：不是。它们是不同软件实体；应分别记录内核、配置能力、发行渠道与适用条件。
  - **问（iOS / iPadOS 端适配关注）：Clash Mi官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://github.com/KaringX/clashmi)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：Clash Mi能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Clash Mi当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #13 Shadowrocket —— iOS / iPadOS 平台部署档案（`shadowrocket-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[Shadowrocket 官方项目/发布主页](https://apps.apple.com/us/app/shadowrocket/id932747118)（跨平台清单归属：iOS/iPadOS（原资料）；其他Apple设备以商店为准；搭载内核：以官方最新说明为准；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：Shadowrocket是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究Apple设备规则代理、订阅及购买条件，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；软件是网络工具，不附送机场服务或节点。 App Store产品页已核对；软件是网络工具，不附送机场服务或节点。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：购买小火箭后还需要购买机场吗？**
    答：如果没有已有的兼容网络服务或服务器配置，仍需要另行取得合法可用的服务；软件购买与服务订阅不是同一费用。
  - **问（iOS / iPadOS 端适配关注）：Shadowrocket官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/shadowrocket/id932747118)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：Shadowrocket能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Shadowrocket当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #14 Stash —— iOS / iPadOS 平台部署档案（`stash-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[Stash 官方项目/发布主页](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)（跨平台清单归属：iOS/iPadOS（原资料）；Apple TV等以商店为准；搭载内核：Mihomo；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：Stash是面向iOS/iPadOS（原资料）；Apple TV等以商店为准的网络配置与连接管理软件档案。本文重点研究Clash风格规则、策略组与覆写，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；具体协议、覆写及平台支持参考对应版本。 App Store产品页已核对；具体协议、覆写及平台支持参考对应版本。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：Stash支持Clash配置是否代表完全兼容Mihomo？**
    答：不能如此推断。配置字段、策略组、覆写和协议实现存在版本差异，须核对文档与实际配置。
  - **问（iOS / iPadOS 端适配关注）：Stash官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：Stash能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Stash当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #15 Quantumult X —— iOS / iPadOS 平台部署档案（`quantumult-x-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[Quantumult X 官方项目/发布主页](https://apps.apple.com/us/app/quantumult-x/id1443988620)（跨平台清单归属：iOS/iPadOS（原资料）；其他Apple设备以商店为准；搭载内核：Clash系内核；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：Quantumult X是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究规则、请求重写、脚本与DNS，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料记录高级规则、重写、脚本功能。 App Store产品页已核对；原资料记录高级规则、重写、脚本功能。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：Quantumult X能直接使用所有Clash订阅吗？**
    答：不保证。应区分专用配置格式、节点订阅及规则资源，第三方脚本或证书须审慎审核。
  - **问（iOS / iPadOS 端适配关注）：Quantumult X官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/quantumult-x/id1443988620)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：Quantumult X能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Quantumult X当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #16 Surge 5 —— iOS / iPadOS 平台部署档案（`surge-ios-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[Surge 5 官方项目/发布主页](https://apps.apple.com/us/app/surge-5/id1442620678)（跨平台清单归属：iOS/iPadOS；搭载内核：以官方最新说明为准；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：Surge 5是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究移动端网络诊断、规则与授权，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料记录应用内购买，具体授权和功能按地区与版本核对。 App Store产品页已核对；原资料记录应用内购买，具体授权和功能按地区与版本核对。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：购买iOS版本是否自动获得Mac授权？**
    答：不能假定。不同平台及授权类型可能具有不同购买条件，以官方授权说明为准。
  - **问（iOS / iPadOS 端适配关注）：Surge 5官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/surge-5/id1442620678)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：Surge 5能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Surge 5当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #17 sing-box for iOS —— iOS / iPadOS 平台部署档案（`sing-box-ios-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[sing-box for iOS 官方项目/发布主页](https://sing-box.sagernet.org/clients/apple/)（跨平台清单归属：iOS/iPadOS；搭载内核：sing-box；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：sing-box for iOS是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究Apple官方客户端、配置及分发状态，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。官方Apple平台文档确认SFI/SFM/SFT命名体系；App Store名称与分发渠道可能变化，实际入口需从该文档复核。 官方Apple平台文档确认SFI/SFM/SFT命名体系；App Store名称与分发渠道可能变化，实际入口需从该文档复核。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：找不到旧名称的sing-box应用怎么办？**
    答：先检查项目官方Apple分发文档及当前商店入口；不能仅凭名称安装同名应用，也不建议使用来历不明的安装包。
  - **问（iOS / iPadOS 端适配关注）：sing-box for iOS官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://sing-box.sagernet.org/clients/apple/)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：sing-box for iOS能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及sing-box for iOS当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #18 Streisand —— iOS / iPadOS 平台部署档案（`streisand-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[Streisand 官方项目/发布主页](https://apps.apple.com/us/app/streisand/id6450534064)（跨平台清单归属：iOS/iPadOS；搭载内核：以官方最新说明为准；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：Streisand是面向iOS/iPadOS的网络配置与连接管理软件档案。本文重点研究多协议节点及Apple端版本条件，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。App Store产品页已核对；原资料列举VLESS、VMess、Trojan及Hysteria等，具体版本支持需确认。 App Store产品页已核对；原资料列举VLESS、VMess、Trojan及Hysteria等，具体版本支持需确认。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：是否支持所有Hysteria版本？**
    答：不能只凭协议家族名称确认。Hysteria与Hysteria 2以及传输参数应按当前版本逐项核对。
  - **问（iOS / iPadOS 端适配关注）：Streisand官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/streisand/id6450534064)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：Streisand能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Streisand当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #19 Potatso —— iOS / iPadOS 平台部署档案（`potatso-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[Potatso 官方项目/发布主页](https://apps.apple.com/us/app/potatso/id1239860606)（跨平台清单归属：iOS/iPadOS（原资料）；搭载内核：Mihomo；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：Potatso是面向iOS/iPadOS（原资料）的网络配置与连接管理软件档案。本文重点研究协议兼容、产品变化及软件付费，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。本次商店资料称其兼容Mihomo(Clash)，并列出月订阅、年订阅或一次性购买；原旧协议描述作为历史资料。 本次商店资料称其兼容Mihomo(Clash)，并列出月订阅、年订阅或一次性购买；原旧协议描述作为历史资料。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：Potatso还是只支持旧版Shadowsocks吗？**
    答：不是可靠的当前概括。当前商店说明已涉及Mihomo兼容，具体协议与收费规则应按版本及地区重新核对。
  - **问（iOS / iPadOS 端适配关注）：Potatso官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/potatso/id1239860606)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：Potatso能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及Potatso当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

### #20 OneClick —— iOS / iPadOS 平台部署档案（`oneclick-ios`）
- **iOS / iPadOS 版官方验证来源与版本备注**：[OneClick 官方项目/发布主页](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197)（跨平台清单归属：iOS/iPadOS（原资料）；其他Apple设备以商店为准；搭载内核：以官方最新说明为准；核验：2026-12-09；入口已查阅，具体安装包与授权条件待发布前核验。）
- **核心简介与 iOS / iPadOS 适配切入**：OneClick是面向iOS/iPadOS（原资料）；其他Apple设备以商店为准的网络配置与连接管理软件档案。本文重点研究轻量客户端与软件身份辨别，并将软件功能与机场服务、实际套餐权益、订阅格式和具体版本条件分别说明。商店资料列出Shadowsocks、Trojan、VMess等；原资料还记录订阅链接能力，须按版本核对。 商店资料列出Shadowsocks、Trojan、VMess等；原资料还记录订阅链接能力，须按版本核对。
- **针对 iOS / iPadOS 系统的专属落地规范提醒**：在 iPhone 与 iPad 等 iOS 设备部署时，所有软件均须严格通过本人合规管理的对应地区 App Store 商店获取正版授权（严禁登录网贴公共 iCloud 账号谨防远程锁机）；软件购置费与机场流量彼此独立，使用期间务必将全局路由停在配置规则模式并用按需连接功能节能。
- **iOS / iPadOS 用户高频疑问实录**：
  - **问（iOS / iPadOS 端适配关注）：OneClick是否代表所有同名应用都兼容？**
    答：不是。必须根据App Store产品ID及开发者身份确定软件，不能按同名搜索结果随意下载安装。
  - **问（iOS / iPadOS 端适配关注）：OneClick官方下载入口在哪里？**
    答：本次核对的项目或产品页为[官方参考入口](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197)。应根据实际系统、架构及发行版选择相应入口，安装前核实发布者及文件完整性；本站不提供未经核实的镜像。
  - **问（iOS / iPadOS 端适配关注）：OneClick能使用所有机场套餐吗？**
    答：不能保证。需要同时核对机场是否提供第三方订阅、具体套餐权限以及OneClick当前版本支持的格式和协议；仅有品牌宣传或同类软件支持记录时，应保留未知状态。

---

## 三、延伸联动导航

- 全平台 28 款横向矩阵检索：[代理客户端总览](/clients/)
- 双端规则协同与常见格式兼容：[设备连接准备指南](/connect/)
- 配好客户端遇超时或 DNS 报错：[规则式故障诊断中心](/diagnostics/)

## 常见问题深度解答（FAQ）

### 为什么国区 App Store 搜不到 Shadowrocket（小火箭）？有没有平替软件？

由于地区应用商店上架法规与政策原因，绝大多数通用代理软件仅在中国大陆以外区域（如美区、港区、台区、日区等）App Store 上架，需使用对应地区本人合规管理的商店账户购买下载。切勿在淘宝或网页购买陌生共享账号并登录 iCloud 主设置。

### iPhone 买了 Shadowrocket 后，需要再花钱升级里面的高级会员吗？

以当前官方商店条款为准，Shadowrocket 通常为一次性买断制应用，买断后核心节点连接、规则分流和测速均已完整开放；极个别高级软件（如 Surge 5）则区分核心功能订阅/内购制，购买前看清价格详情。

### iOS 上为什么打开 Shadowrocket 连着连着，切到后台一小时就自己断开了？

iOS 系统对后台驻留内存有严格限制。可在软件设置中开启「按需连接（Connect On Demand）」，或者检查手机是不是开启了低电量模式、以及机场节点本身是否超时触发了系统回收通道。

### Apple TV（tvOS 17+）可以装代理客户端看 4K 流媒体吗？

从 tvOS 17 起苹果开放了原生 VPN 扩展支持，部分软件（如 Stash、Shadowrocket 等各自商店声明覆盖 tvOS 的版本）已经可以直接在 Apple TV 上独立运行配置，无需家里额外配软路由。

### iPad 和 iPhone 用同一个本人的外区 Apple ID，买一次软件两台设备都要重买吗？

同一 Apple ID 在同一地区商店内购买的正版通用软件（支持 iPhone/iPad 双端版），可以在您名下多台关联设备中共享已购项目下载，无需重复扣费。

### iPhone 连接机场后开启了「全局路由」模式，为什么微信发图变慢且耗电飞快？

全局路由让国内微信、支付宝、苹果本地服务全去境外服务器绕行了一大圈，耗时且剧烈增加电池调度负担。日常务必使用「配置 / Rule 规则」分流模式。

### 用 Shadowrocket 看节点列表有时测试延迟是红色的 Timeout，但点开网页其实能连上，正常吗？

正常现象。如果软件的连通性测试方式设为 ICMP Ping 或节点服务端禁了某些探针端口，即使测试显示红字超时，实际 HTTPS 握手依然可能畅通；把 Shadowrocket 测速方式改为「URL / TCP」测试通常更贴近真实网页体感。

### 机场官网说不支持 Clash 订阅、只支持 V2Ray 链接，在 iOS 上怎么用？

直接把该通用节点/Base64 订阅链接复制粘贴进 Shadowrocket、Streisand 或 sing-box for iOS 即可原生识别拉取，完全不需要先经过电脑转换。
