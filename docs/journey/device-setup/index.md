---
seoTitle: "第三阶段：多平台设备准备、SHA-256校验与六大系统安全安装SOP｜机场鸟"
h1: "设备准备指南：六大系统客户端选择、官方来源验证与安装前检查"
description: "全面梳理 Windows、macOS、Android、iOS、Linux 与 OpenWrt 的 CPU 架构识别、SHA-256 完整性校验命令、权限授权与旧配置备份 SOP。"
shortTitle: "设备准备"
categoryLabel: "N-Journey · 二级阶段白皮书"
statusLabel: "万字实操 + 清单"
sourceLabel: "机场鸟订阅生命周期研究"
schemaType: "Article"
datePublished: "2026-12-14"
dateModified: "2026-12-14"
faqs:
  - q: "为什么同一款软件（比如 Clash Verge Rev）在下载列表里有十几个安装包，选哪个才对？"
    a: "因为同一软件要适配不同的操作系统与 CPU 架构。例如 Windows 主流笔记本选 x64-setup.exe；苹果 M1/M2/M3/M4 芯片 Mac 选 aarch64/arm64 的 .dmg；老款 Intel Mac 选 x64 的 .dmg；选错架构将无法安装或性能严重下降。"
  - q: "为什么强烈禁止从百度搜索下载第三方网盘里的“中文绿色汉化加速版”客户端？"
    a: "代理客户端在系统内享有极高的网络流量接管权限。非官方渠道二次打包的客户端极易被植入恶意木马、劫持加密货币剪贴板、或暗中窃取您的个人订阅链接与账号 Cookie。务必坚持从软件官方 GitHub Release 或正规官方商店下载。"
  - q: "iPhone / iPad 在国区 App Store 搜不到 Shadowrocket 或 Stash 怎么办？"
    a: "由于相关网络工具在部分区域商店未上架，需要使用对应上架地区的合规 Apple ID 登录商店购买下载（部分软件如 Shadowrocket、Stash、Surge 属于付费买断或订阅制应用）。切勿登录陌生网页公开共享的公共 Apple ID 以防设备被远程锁死（ID 锁）。"
  - q: "安装完客户端后，“升级”或“换另一款软件”前一定要先做什么？"
    a: "一定要先备份现有的订阅 URL 与自定义的 YAML/JSON 分流规则文件。部分软件跨大版本升级或卸载重装时会清空本地配置目录，提前保留一份纯文本备份可以保证 1 分钟内无痛复原。"
  - q: "Windows 开启 TUN 模式提示“需要管理员权限”或“安装虚拟网卡服务失败”正常吗？"
    a: "正常。TUN 模式需要在操作系统内核层注册一张虚拟网卡（如 Wintun / Clash 服务模式），标准受限用户权限无法创建系统级网络适配器，必须以管理员身份运行安装服务扩展并按官方指引授予权限。"
  - q: "OpenWrt 软路由装代理插件前最容易踩什么坑？"
    a: "最常见的坑是新老固件防火墙架构冲突（旧版 iptables vs 新版 OpenWrt 22.03+ 的 firewall4/nftables）以及路由闪存剩余空间不足。例如新版 OpenWrt 环境优先核对 Nikki、HomeProxy 或新版 OpenClash 对 nftables 的适配状态。"
  - q: "在公司的受控办公电脑上可以随便装代理客户端开启 TUN 模式吗？"
    a: "不建议。企业级电脑往往带有终端安全审计软件（EDR）或固定内网 VPN 路由，擅自安装虚拟网卡极易造成公司内网断连或触发安全告警。请遵守企业 IT 合规要求。"
  - q: "怎么验证机场鸟网站上的客户端连接准备清单是否自动扫描了我的电脑？"
    a: "我们的连接准备清单是纯前端交互核对表，绝不执行任何本机扫描脚本、不读取系统版本或注册表，所有勾选仅用于辅助您自己逐项确认准备工作。"
---

## 一、Answer-First 核心原则：架构选对、来源纯正、权限最小化

**配端失败 80% 源于三件小事：安装包选错了 CPU 架构、从非官方网盘下了被篡改的安装包、或者升级替换前没备份原有配置文件。** 开始导入任何机场订阅前，请用 10 分钟按照自己持有的设备完成以下标准化准备。

---

## 二、六大操作系统精准选包与核心推荐对照表（从 28 款全库筛选）

| 目标操作系统 | 最快确认自己 CPU 架构的操作方式 | 最容易选错的错误包名特征 | 本库优先核对推荐入口 |
|---|---|---|---|
| **Windows 10/11** | 设置 → 系统 → 系统信息 → 查看「系统类型」（基于 x64 vs ARM） | 普通 Intel/AMD 本错下成 `arm64`；Surface ARM 本错装 `x64` | [Clash Verge Rev](/clients/windows/) / [v2rayN](/clients/windows/) / [FlClash](/clients/windows/) |
| **macOS** | 左上角苹果图标  → 关于本机 → 看「芯片（M1/M2/M3/M4）」还是「处理器 Intel」 | M 系列电脑错下 `x64`（走慢速转译）或 `arm64` 与老 Intel 混装报错 | [Clash Verge Rev](/clients/macos/) / [sing-box macOS](/clients/macos/) / [FlClash](/clients/macos/) |
| **Android** | 2019 年后主力手机几乎 100% 属 64 位 ARM，优先挑带 `arm64-v8a` 的 APK | 错点 `armeabi-v7a`（32位老包）或错点网页里的广告 `x86_64` 包 | [v2rayNG](/clients/android/) / [FlClash](/clients/android/) / [Clash Meta](/clients/android/) |
| **iOS / iPadOS** | iOS 系统全部通过合规应用商店自动下发匹配架构 | 去百度乱搜下载“企业签免费免越狱版 IPA”（极易窃密并随时掉签） | [Shadowrocket](/clients/ios/) / [Stash](/clients/ios/) / [sing-box iOS](/clients/ios/) |
| **Linux 桌面/无头机** | 终端一行命令 `uname -m`（`x86_64` 对 `amd64`；`aarch64` 对 `arm64`） | 无图形界面服务器硬装桌面 Electron 应用报缺失 X11 依赖失败 | [v2rayA](/clients/linux/) / [sing-box Desktop](/clients/linux/) / [Clash Verge Rev](/clients/linux/) |
| **OpenWrt 软路由** | 系统概览页看架构（x86_64/aarch64）并 SSH 查 `df -h /overlay` 看闪存余量 | 老旧 16MB 闪存路由器硬刷 30MB 大插件直接塞死系统分区变半砖 | [OpenClash](/clients/openwrt/) / [PassWall2](/clients/openwrt/) / [Nikki](/clients/openwrt/) / [HomeProxy](/clients/openwrt/) |

---

## 三、三端本地终端一行命令：下载完立刻验证 SHA-256 安全指纹（零木马底线）

所有正版开源 GitHub Release 页面最底部都会在资产包旁公布一个校验文件或十六进制 `SHA-256` 字符串。花 5 秒运行对应系统的系统原生检验命令，对比出字符完全相同再双击安装：

```powershell
# Windows PowerShell（打开下载文件夹后运行）
Get-FileHash ".\Clash.Verge_x64-setup.exe" -Algorithm SHA256
```

```zsh
# macOS Terminal（校验下载的 DMG 安装包）
shasum -a 256 ~/Downloads/Clash.Verge_*_aarch64.dmg
```

```bash
# Linux 终端（校验 deb / AppImage 文件）
sha256sum ./clash-verge_*.deb
```

**严格警告**：若页面弹窗让您下载一个名叫 `高速下载器.exe`、`绿色免安装破解合集.zip`，或者要求先输入微信手机号验证码才能解锁压缩包密码，**100% 属于投毒广告站点，立刻直接关闭清理下载目录！**

---

## 四、首次启动必须经过的四类系统安全权限解释（哪些能给、哪些死守）

1. **Windows UAC 管理员与 Defender 白名单**：只有启用接管底层命令行的 **服务模式 + TUN 虚拟网卡** 时才需点击 UAC 确认允许服务安装；若确认官方哈希无误后仍遇杀软误杀核心程序，单独将软件所在的纯英文工作目录添加进排除项即可。
2. **macOS Gatekeeper「无法验证开发者」合规放行**：GitHub 开源免费作者多无预算向苹果年缴开发者公证费。遇到提示时**切勿运行未知网站写的全局永久关闭安全防线命令行**，规范操作是在「系统设置 → 隐私与安全性」内仅针对此一个刚刚拦截过的应用点击 **「仍要打开」** 输入开机密码放行。
3. **Android 的 `VpnService` 创建授权与后台防休眠**：手机系统拦截创建本地分流接口属正常安全弹窗，请放行；之后必须顺手去手机电池管理将此客户端改为「无限制后台运行」并加锁任务卡片，否则锁屏五分钟全断线。
4. **iOS 严禁登录公共共享 Apple ID 至设置主 iCloud**：即使暂时借用合法合规的外区商店账户，也**只能打开「App Store 右上角头像」退出现有商店登录，绝对禁止去系统「设置顶部第一栏 Apple ID / iCloud」登录任何不属于您本人的外区账号**，谨防被开启远程定位擦除锁变砖勒索！

---

## 五、更换客户端与升级软件前的四步安全备份流

准备将旧版软件（特别是历史早已停更的老旧版 Clash for Windows）更换到现代活跃客户端前，按如下顺序做好防失联保护：
1. 在旧软件「订阅」页面右键导出留存现有正在使用的所有订阅原始 URL 纯文本；
2. 导出软件内自己编写过的覆写规则脚本（Overrides）或 `.conf` 配置文件；
3. 先将老软件彻底关闭系统代理滑块开关、卸载内建 TUN 服务模式后再退出卸载，**绝不直接在连着代理时强行卸载删文件夹**，否则系统会陷入断网残留态；
4. 在 [我的订阅工作台](/workspace/) 记下当前各端所用的客户端名字及版本备忘。

---

## 六、准备阶段排错速查与全站直达衔接

- 打算先按操作系统逐一阅读各自软件官方入口清单与细节图文指南？直达：[Windows](/clients/windows/)、[macOS](/clients/macos/)、[Android](/clients/android/)、[iOS](/clients/ios/)、[Linux](/clients/linux/)、[OpenWrt](/clients/openwrt/)。
- 想检查“购买的机场套餐支持什么订阅格式，跟我的手机软件能不能完美对接”？前往 [设备连接兼容性研究](/connect/)。

---

## 七、全站 28 款合规代理客户端多端覆盖与官方仓库校验清单（一表找齐安全来源）

下载安装客户端是所有安全风险的头号爆发点。绝不在陌生网盘、群分享链接或付费搜索广告站随便下包裹！下表汇总全站已建档全部 28 款软件的平台范围、底层内核、核心技术切入点以及经核对的官方主页入口，确保您手里每一台手机、笔记本和路由器装入干净源码包：

| 编号与软件名称 | 适用系统全覆盖 | 运行代理核心 | 主要技术研究聚焦 | 官方核准主页与仓库 |
|---|---|---|---|---|
| #01 Clash Verge Rev | Windows、macOS、Linux | Mihomo | Mihomo、Clash YAML、系统代理与TUN | [官方核准入口](https://github.com/clash-verge-rev/clash-verge-rev) |
| #02 v2rayN | Windows、macOS、Linux | sing-box / Xray-core / Clash系内核 | 多核心、节点管理与配置格式 | [官方核准入口](https://github.com/2dust/v2rayN) |
| #03 FlClash | Windows、Android、macOS、Linux | Clash系内核 | 跨平台规则管理与Clash配置 | [官方核准入口](https://github.com/concord-net/FlClash) |
| #04 Clash Nyanpasu | Windows、macOS、Linux | Clash系内核 | 桌面配置增强、内核与迁移 | [官方核准入口](https://github.com/LibNyanpasu/clash-nyanpasu) |
| #05 Hiddify | Windows、Android、iOS/iPadOS、macOS、Linux | sing-box / Xray-core | 跨平台多协议及配置导入 | [官方核准入口](https://github.com/hiddify/hiddify-app) |
| #06 Karing | Windows、Android、iOS/iPadOS、macOS、Linux | sing-box / Clash系内核 | 多订阅、路由规则与sing-box生态 | [官方核准入口](https://github.com/KaringX/karing) |
| #07 Clash Mi | Windows、Android、iOS/iPadOS、macOS、Linux | Mihomo | 跨平台Mihomo与YAML配置 | [官方核准入口](https://github.com/KaringX/clashmi) |
| #08 Clash Party | Windows（原资料）；macOS、Linux安装包需按发行版核对 | Mihomo | 项目更名、配置迁移及覆写 | [官方核准入口](https://github.com/mihomo-party-org/clash-party) |
| #09 v2rayNG | Android | Xray-core / Clash系内核 | Android节点管理、Xray与v2fly | [官方核准入口](https://github.com/2dust/v2rayNG) |
| #10 Clash Meta for Android | Android | Xray-core / Clash系内核 | Android规则配置、VPN权限及订阅 | [官方核准入口](https://github.com/MetaCubeX/ClashMetaForAndroid) |
| #11 NekoBox for Android | Android | Xray-core / Clash系内核 | 历史客户端、维护归档及迁移 | [官方核准入口](https://github.com/MatsuriDayo/NekoBoxForAndroid) |
| #12 sing-box for Android | Android | sing-box | 官方图形客户端与原生配置 | [官方核准入口](https://sing-box.sagernet.org/clients/) |
| #13 Shadowrocket | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 以官方最新说明为准 | Apple设备规则代理、订阅及购买条件 | [官方核准入口](https://apps.apple.com/us/app/shadowrocket/id932747118) |
| #14 Stash | iOS/iPadOS（原资料）；Apple TV等以商店为准 | Mihomo | Clash风格规则、策略组与覆写 | [官方核准入口](https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349) |
| #15 Quantumult X | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | Clash系内核 | 规则、请求重写、脚本与DNS | [官方核准入口](https://apps.apple.com/us/app/quantumult-x/id1443988620) |
| #16 Surge 5 | iOS/iPadOS | 以官方最新说明为准 | 移动端网络诊断、规则与授权 | [官方核准入口](https://apps.apple.com/us/app/surge-5/id1442620678) |
| #17 sing-box for iOS | iOS/iPadOS | sing-box | Apple官方客户端、配置及分发状态 | [官方核准入口](https://sing-box.sagernet.org/clients/apple/) |
| #18 Streisand | iOS/iPadOS | 以官方最新说明为准 | 多协议节点及Apple端版本条件 | [官方核准入口](https://apps.apple.com/us/app/streisand/id6450534064) |
| #19 Potatso | iOS/iPadOS（原资料） | Mihomo | 协议兼容、产品变化及软件付费 | [官方核准入口](https://apps.apple.com/us/app/potatso/id1239860606) |
| #20 OneClick | iOS/iPadOS（原资料）；其他Apple设备以商店为准 | 以官方最新说明为准 | 轻量客户端与软件身份辨别 | [官方核准入口](https://apps.apple.com/us/app/oneclick-safe-easy-fast/id1545555197) |
| #21 Surge Mac | macOS | Clash系内核 | 桌面网络调试、授权及版本迁移 | [官方核准入口](https://nssurge.com/support/mac/release-notes/) |
| #22 sing-box for macOS | macOS | sing-box / Clash系内核 | Apple原生配置与独立安装包 | [官方核准入口](https://sing-box.sagernet.org/clients/apple/) |
| #23 v2rayA | Linux、部分路由与网关（原资料）；项目亦列Windows、macOS | Xray-core / Clash系内核 | Web管理、Linux主机及透明代理 | [官方核准入口](https://github.com/v2rayA/v2rayA) |
| #24 sing-box for Desktop | Linux（原资料）；官方目录另列Windows | sing-box / Xray-core | 官方桌面客户端与核心程序区分 | [官方核准入口](https://sing-box.sagernet.org/clients/) |
| #25 OpenClash | OpenWrt | Mihomo | 路由器规则代理与依赖核查 | [官方核准入口](https://github.com/vernesong/OpenClash) |
| #26 PassWall2 | OpenWrt | sing-box / Xray-core / Clash系内核 | LuCI、多核心及访问控制 | [官方核准入口](https://github.com/Openwrt-Passwall/openwrt-passwall2) |
| #27 Nikki | OpenWrt | Mihomo | Mihomo透明代理与固件前置条件 | [官方核准入口](https://github.com/nikkinikki-org/OpenWrt-nikki) |
| #28 HomeProxy | OpenWrt/ImmortalWrt环境（具体固件需核实） | Mihomo / sing-box / Xray-core | sing-box路由代理、固件与架构 | [官方核准入口](https://github.com/immortalwrt/homeproxy) |

---

## 八、装机完成上线前：防止毒源与残余冲突的 10 项工程安全验收流

从软件官网把 `.exe` / `.dmg` / `.apk` 下到桌面点击运行的那一刻起，您的终端安全权限就已经交出去一半。走完下面这十步细致的验收查对，才能踏实导入个人私密订阅链接：

1. **验源头域名一字不差**：确认浏览器历史记录里下载文件的网站是该项目真实的 GitHub Official Release 页面（如 `github.com/clash-verge-rev/clash-verge-rev`）或苹果官方商店，而非任何以 `xxx-clash-download.com` 或 `baidu-netdisk-xxx` 开头的二手搬运网页。
2. **核查文件夹不包含奇怪附件**：解压压缩包后里面只应有干净的可执行软件本体及少数核心组件，绝不应该出现什么 `激活破解补丁.bat`、`一键高速修复工具.exe` 或诱导先安装其他国产软件卫士全家桶引导。
3. **跑一遍 SHA-256 哈希命令比对**：利用 PowerShell `Get-FileHash` 或 macOS/Linux `shasum -a 256` 核对下载下来的安装文件指纹跟 GitHub 页面上文字写的严丝合缝一致，零位偏差才双击跑安装向导。
4. **Windows/macOS 提前清空此前乱装的遗留代理插件或停更老端**：把几年前早就已经停止更新归档的 `Clash for Windows`、老 `SSR` 小飞机等在控制面板彻底关掉系统代理后再行规范卸载，避免装完新软件后两个系统代理或残留服务在后台争夺监听 `7890` 端口。
5. **给安装目录定在纯净、无空格无中文路径下**：Windows 用户装绿色免安装压缩包强烈建议新建一个诸如 `D:\ProxyTools\ClashVerge\` 的干净目录。别放进 `C:\Users\张三\Desktop\新文件夹 (2)\` 里，大量底层 C++/Go 网络配置读取中文与括号目录极其容易崩溃闪退！
6. **初次安装时坚决不点选盲目的默认全局开关**：软件刚启动完处于白板状态时，提前先把主界面里的【系统代理】保持关掉、把顶层工作模式点在 **【规则（Rule）】**，先搞好订阅导入验证再点亮总开关。
7. **苹果设备用户额外死守“商店账号与系统 iCloud 彻底分离”红线**：哪怕您暂时借用朋友正规持有的外区账户去 App Store 下载小火箭（Shadowrocket），只进蓝色图标【App Store】右上角退出与登录商店！绝对不在手机系统桌面【设置】最顶栏登入任何别人的账号以防全机锁死。
8. **安卓手机装完立刻做“防杀进程与免清理锁卡”**：还没加到省电白名单和近期任务小锁前别急着开重型应用——一次性去手机设置把后台运行改为无限制，随后再体验丝滑持续不断联感受。
9. **初次导入前，确保您的订阅面板没有残留多余中文空格**：复制 URL 建议粘进纯文本编辑器先核实首尾没有任何隐性换行符，再送入软件新建订阅框里。
10. **刚部署完第一周留出旧工具退路文档**：在老版本确实无用之前留好旧 JSON/YAML 纯文本配置文件备忘存于私人文件夹，确保万一某项扩展功能在新软不习惯时可以 1 分钟退回熟悉环境，绝不陷入完全失联困境。

---

## 九、六大操作系统安全彻底卸载规范（不留断网残留端口与遗留虚拟网卡驱动）

许多用户升级换机或从老软件（尤其是停止维护的旧客户端）切到新端时图省事直接“把桌面上软件图标拖进废纸篓或直接 Delete 删目录”，结果下一次开机发现哪怕连国内百度都彻底打不开！记住**凡是在系统注册过系统代理或安装过虚拟网卡服务（TUN / System Extension）的软件，必须倒序清理卸载**：
- **Windows**：先打开软件面板点击关闭「系统代理」与关闭「TUN」→ 在设置中先点击「卸载服务模式 (Uninstall Service)」→ 优雅完全退出右下角托盘图标 → 再走 Windows 控制面板卸载安装，或手动清理完无用纯英文目录。
- **macOS**：先在软件内部关闭系统代理并点击「卸载网络扩展/清理权限」→ 按 `Cmd+Q` 彻底退出进程 → 打开系统网络代理页确认无 `127.0.0.1` 残留 → 再将 `/Applications` 内的应用程序移入废纸篓清空。
- **Android / iOS**：手机端系统由操作系统沙盒强制保管 `VpnService / NEPacketTunnel` 接口，在关闭连通开关并长按删除软件那一刻，系统会在底层自动同步销毁对应的虚拟连接配置，最为干净无残留。
- **Linux / OpenWrt**：桌面或服务端先行执行 `systemctl disable --now mihomo` 停止守护服务并确认 `ip route` 不留残余默认路由后再行卸载软件包包体；OpenWrt 卸载后须确认 `/etc/config` 与防重路由防火墙规则重启干净复位。

---

## 十、六大系统环境常见硬件兼容性、权限冲突与安装包防雷完整实操深度解析

光知道点击 GitHub 官方链接还不够，真正动手在多台设备间部署时，以下六个极具代表性的实操难题往往让初次接触终端的读者直接卡死在桌面弹窗门口。逐条掌握它们的底层成因与安全通过手法，配端效率将从“折腾一整晚”缩减到“五分钟搞定”：

1. **Windows 10/11 环境下“系统内置 Defender 安全卫士把刚解压出的 `mihomo.exe` 一秒删掉”怎么安全处理？**：
   - 开源网络内核由于具备拦截重定向主机流量和建立本地监听接口的行为特征，常常被商业杀毒引擎按启发式安全策略打上误报标记自动隔离。**严禁直接彻底关掉整个 Windows 实时保护防火墙！** 标准合安动作顺序是：第一，核对官网 `SHA-256` 校验串验证下载的原文件字节毫无遭到任何三方篡改；第二，打开客户端所在纯净英文独立文件夹（如 `D:\ProxyTools\ClashVerge\`）；第三，打开「Windows 安全中心 → 病毒和威胁防护 → 管理设置 → 添加或删除排除项」，**仅仅只对这一特定干净软件文件夹路径** 加入白名单排除，随即从历史记录还原该官方核实核心文件即可安全运转，绝不放松对其它盘符的安全防线！
2. **macOS Apple Silicon 芯片电脑装完开源应用提示“Apple 无法检查其是否包含恶意软件”或“已损坏请移至废纸篓”？**：
   - 注意看清提示原因：非 Mac App Store 上架的免费开源个人作者软件绝大部分没有每年花费数百美元向苹果申请商业企业公证（Notarization），当浏览器下载的压缩包打上苹果 `com.apple.quarantine` 隔离标记时就会拦截弹窗。首先在 Terminal 用 `shasum -a 256` 核对软件原压缩文件无丝毫被调包篡改；接着按官方指引去「系统设置 → 隐私与安全性 → 安全性」底部手动点击 **【仍要打开】** 并用指纹解锁授权这单一软件放行。切勿去不明网站执行所谓一键关停全系统 Gatekeeper 校验的全局危险命令！
3. **Android 安装包下载列表一堆 `armeabi-v7a / arm64-v8a / universal / x86_64` 怎么闭眼选不出错？**：
   - `arm64-v8a` 适用于过去六年间出产的绝大部分主流中高端骁龙、天玑、麒麟 64 位 Android 手机与主流平板（体积极小、运行内存最省、加密指令集最快）；`armeabi-v7a` 仅保留给十年前极端老旧 32 位安卓老古董机或精简老旧电视盒子；`universal` 虽然四合一通吃全架构但安装包体积通常会暴涨三倍；`x86_64` 专供电脑安卓模拟器与少见工控平板。因此 98% 主力安卓手机统一盯准 `arm64-v8a.apk` 下载安装即可！
4. **iPhone/iPad 多终端用户为什么一定要在安装初期就弄明白“App 买断账”和“节点订阅账”彻底两码事？**：
   - 每年都有大量刚买苹果手机的新用户因为看了某视频下评论区误导，掏了二十块钱买完正版小火箭（Shadowrocket），点开界面看见空空如也的一个添加按钮便生气骂商店软件是诈骗收智商税。实际上小火箭开发者提供的是极高水准的本地协议解析器与配置引擎源码服务，完全不涉足任何服务器节点租赁生意；只有配合导入一份合法购得或自建的节点订阅链接，整套系统才能跑出完整跨境体验。反之亦然，买机场月付也不等于免费白送苹果商店闭源 App 授权。
5. **Linux 无桌面工作机（Debian / Ubuntu Server）安装报错 missing `systemd-resolved` 或权限被拒怎么破？**：
   - 在极简服务器发行版环境，安装配置 `sing-box` / `mihomo` 核心后不要直接以 root 全盘启动，应新建无登录权限系统服务账户并赋予内核 `setcap cap_net_admin,cap_net_bind_service=+ep` 最小网络能力；且切忌把公司生产业务集群或对外暴露公网端口的 VPS 宿主机盲目套入个人全局代理路由，以免直接打断对外公网响应包造成连接死循环与合规事故。
6. **家庭老旧路由器（例如几年前百元 16MB 闪存芯片）强刷 OpenWrt 代理插件引发无限崩溃变砖警告**：
   - 运行现代规则分流内核加完整 GeoSite/GeoIP 地理匹配库，静态占用磁盘空间就已超过 `15–25 MB`，再加上处理多设备并发时的内存张量开销常常吃掉上百兆 RAM。**低于 `128 MB Flash / 256 MB RAM` 的百元老旧硬件路由器直接彻底放弃刷机幻想！** 把钱省下来，或者安心留在单机各自装开源端，或者等到未来有明确客厅多设备 4K 大屏刚需时，花百元级预算购入一台支持硬件加速的四核 ARM64 或 x86 低功耗专门旁路由设备来跑稳如泰山。

---

## 十一、公司受控办公计算机、双系统电脑及多终端环境下的设备合规安装守则

很多白领工程师想在自己平时写代码的公司配发电脑上配好客户端以便查开发文档，却往往忽视公司机器与纯私人电脑之间存在极其本质的安全规范差异。以下五条准备原则能帮您避开企业 IT 合规雷区与驱动崩溃风险：

1. **检查公司终端是否受 EDR / 资产监控合规限制（不可越权私装底层系统驱动）**：大型机构、金融机构、研发保密单位下发的笔记本普遍预装端点安全审计与企业零信任网关客户端。如果您在此类电脑未经管理员报备擅自开启 **TUN 虚拟网卡（需写入 Windows Service 或 macOS System Extension 驱动级接口）**，极易瞬间拉断企业内网邮箱与 VPN 隧道并在后台告警平台触发安全警告！如确实需要在合规权限下辅助检索资料，优先向 IT 了解明确边界或只在纯私人便携电脑完成个人学习查询。
2. **明确分离企业内网 VPN 启用窗口与代理开启窗口**：就算是在允许自主装软件的自由研发工作室主机上，如果需要挂着公司 SSL VPN（如 Cisco AnyConnect、FortiClient、WireGuard 内网）连回公司仓库，**务必提前把本地代理软件的「系统代理」与「TUN 模式」全部拨回关闭熄灭状态**！两套接管全局路由的软件同时启动，会引发数据包迷路循环甚至导致整个网卡陷入断流僵死。
3. **双系统电脑（Windows + Linux / macOS）务必先做硬件时钟 UTC 校准**：如果一台台式机装了两个系统且不时切换启动，准备客户端的第一天就该执行 Windows 注册表 `RealTimeIsUniversal = 1` 修复配置，一劳永逸消除时间错位 8 小时导致全线节点超时拒绝连接的玄学毛病。
4. **装机完成并导入测试通过后的“六项防丢失收尾动作”**：
   - 第一，在桌面客户端把原始干净导入配置以及自己手写过的一两行自定义扩展覆写规则单独导出另存一份在密码箱 `clean-config-backup.yaml`；
   - 第二，进 [我的订阅工作台](/workspace/) 按设备真实型号名字（例如 `公司开发本-ClashVergeRev`、`个人随身Phone-Shadowrocket`）逐行记下对应记录以便日后清点覆盖范围；
   - 第三，检查所有端自动订阅更新节奏均稳在 12–24 小时或完全手动，防止超高频刷接口封 IP；
   - 第四，测试打开国内常见视频与网银页面确认丝滑直连不卡顿；
   - 第五，关闭软件自带无用的开机全部自启或随心清理多余历史旧代理浏览器插件，确保只保留一个干净清晰的总控核心在运行；
   - 第六，检查电脑“Internet 选项 / 系统代理”设置中没有遗留奇奇怪怪以前装过的第三方不明 PAC 脚本链接，保证机器网络底座清白顺畅！

---

## 十二、装机后“六大操作系统”首次启动 10 分钟通断与权限联调手册

在把合规开源客户端安装到磁盘之后，不同操作系统在初次拉起网络调度通道时会弹出完全不同的系统安全拦截与权限提示。提前看懂每一步弹窗的真实含义，既不会盲目拒绝导致全局失灵，也不会糊里糊涂放行多余权限：

1. **Windows 10 / 11 首次运行与防火墙放行动作**：第一次点击启动客户端内核（如 `Mihomo` 或 `xray`）并切换「系统代理」或「TUN 模式」时，Windows Defender 防火墙会弹出“是否允许此应用在专用网络或公用网络进行通信”确认窗。如果您只在家里路由器使用，勾选「专用网络」放行即可；如果经常带着笔记本连接机场咖啡厅 Wi-Fi，也可一并允许。若需要使用虚拟网卡 TUN 模式接管 Docker、WSL2 与命令行工具，切记在桌面快捷方式属性确认一次性安装服务组件，但日常绝不要把整机长期运行在来路不明的高权限未知二进制下。此外部分国产安全管家会误把单文件解压绿色包判定为敏感转发工具，请提前对照 [客户端官方仓库大厅](/clients/) 核验发布页 `SHA-256` 校验码一致后，再将固定装机目录加入本地信任区。
2. **macOS Apple Silicon（M1–M4）与 Intel 机器的系统扩展审批流**：苹果桌面端应用（如 Clash Verge Rev、FlClash、Surge Mac）在首次开启增强接管时，系统会弹窗提示“程序尝试加载系统网络扩展，已被系统阻止”。此时千万不要反复死点客户端开关，正确动作是前往 **系统设置 → 隐私与安全性 → 向下滚动至安全性区域 → 点击允许该明确签名开发者的网络扩展加载**，并在随后弹出的本地代理配置授权框输入指纹或开机密码确认。另一项 macOS 用户高频遗漏的是“局域网发现权限（Local Network）”：升级 macOS Sequoia 及后续版本后，系统首次询问是否允许应用查找局域网设备时务必点击允许，否则路由器与群晖 NAS 等内网资产可能无法直连互通。
3. **Android 端防后台杀进程与“分应用绕过”底层联动**：安卓系统（尤其是定制 UI 较激进的国产深度定制系统）一旦屏幕熄灭超过十五分钟，电源管理极易把后台代理 `VpnService` 默默冻杀导致微信推送延迟或切换前台重连超时。装机完毕请在手机「设置 → 应用管理 → 找到您的代理客户端」里一次性完成三件事：电池策略设为 **“不限制 / 允许高耗电后台运行”**、在多任务视图下拉或长按锁住小锁头图标、并在客户端内部配置项勾选「仅分应用绕过」剔除所有国内支付、网银、导航与国产音视频应用。
4. **iOS / iPadOS 端描述文件授权与按需连接（On-Demand）防掉线思路**：iOS 在首次开启任意基于 `NEPacketTunnelProvider` 框架的代理客户端（Shadowrocket、Stash、Quantumult X、Surge）时，系统必须跳转一次系统设置写入 VPN 描述文件并验证面容 ID。装好并成功导入订阅后，强烈建议新手不要乱抄网上来源不明的复杂重写脚本（Rewrite）和解锁脚本，先保持原厂默认规则跑通 48 小时；在家庭千兆 Wi-Fi 切换至地铁 `5G` 移动网络时，可在客户端设置里检查兼容性的按需连接与省电心跳间隔，避免反复断网唤醒。
5. **Linux 桌面与终端无界面服务器的核心调校点**：Ubuntu / Fedora / Arch 用户如果运行桌面图形端并打算启用 TUN 模式，常遇到普通用户权限无法创建 `/dev/net/tun` 虚拟设备的问题，应使用官方提供的 `systemd` 服务单元或按包管理器文档赋予最小必需的 `CAP_NET_ADMIN` 能力，而不是每天挂着 `sudo` 以完整 root 权限开启桌面窗口。无桌面纯终端服务器环境则优先跑常规混合端口，需要跨站拉包时在当前会话按需 export `HTTP_PROXY` 与 `HTTPS_PROXY`，任务完成立即 unset 清场，防止影响本机常驻 Web 服务端口冲突。
6. **OpenWrt 旁路由 / 主路由的 DNS 劫持边界与回环防堵**：在家用软路由部署 OpenClash、Nikki 或 HomeProxy 前，必须先用网线直连光猫确认上游拨号模式（主路由拨号还是光猫改桥接），严禁在同一局域网开启两个彼此抢答的 DHCP 分配服务。首次部署务必先在局域网备好一台电脑记住静态 IP 救砖参数，勾选跳过内网段与组播地址，测试好家人手机看高清国内电视盒不走代理、不卡顿后再全屋推广。

---

## 十三、多台终端间如何安全传递订阅链接与自定义分流片段（杜绝截屏与微信明文传输）

当您同时需要在电脑、手机和平板三台机器上投入使用时，千万不要贪图省事把真实购买的机场订阅地址直接发到聊天软件「文件传输助手」或某个群聊小号里复制粘贴——聊天软件云端服务器与系统剪贴板同步历史会把您的 `token` 长期明文留存。更严谨安全的工程传递做法只有三步：
1. **临时局域网内网直传**：电脑和手机连在同一个家庭路由器 Wi-Fi 下时，用本地开源局域网工具（例如 LocalSend）点对点内网传出一张刚生成的动态二维码或短文本，用完即刻清空发送记录；
2. **加密密码管理器端到端同步**：将每条订阅地址与您的专用别名邮箱、面板登录密码一同锁进支持主密码加密的跨端密码库（如 KeePassXC / Bitwarden），需要给平板补导时现场解密复制；
3. **只复用脱敏“规则覆盖片段”，绝不搬运整份带节点密钥的导出全包**：换新电脑想继承好用的自定义直连规则时，只拷贝几十行的 `rules` 覆写文本，节点部分永远在官方网站新近验证拉取。

## 常见问题深度解答（FAQ）

### 为什么同一款软件（比如 Clash Verge Rev）在下载列表里有十几个安装包，选哪个才对？

因为同一软件要适配不同的操作系统与 CPU 架构。例如 Windows 主流笔记本选 x64-setup.exe；苹果 M1/M2/M3/M4 芯片 Mac 选 aarch64/arm64 的 .dmg；老款 Intel Mac 选 x64 的 .dmg；选错架构将无法安装或性能严重下降。

### 为什么强烈禁止从百度搜索下载第三方网盘里的“中文绿色汉化加速版”客户端？

代理客户端在系统内享有极高的网络流量接管权限。非官方渠道二次打包的客户端极易被植入恶意木马、劫持加密货币剪贴板、或暗中窃取您的个人订阅链接与账号 Cookie。务必坚持从软件官方 GitHub Release 或正规官方商店下载。

### iPhone / iPad 在国区 App Store 搜不到 Shadowrocket 或 Stash 怎么办？

由于相关网络工具在部分区域商店未上架，需要使用对应上架地区的合规 Apple ID 登录商店购买下载（部分软件如 Shadowrocket、Stash、Surge 属于付费买断或订阅制应用）。切勿登录陌生网页公开共享的公共 Apple ID 以防设备被远程锁死（ID 锁）。

### 安装完客户端后，“升级”或“换另一款软件”前一定要先做什么？

一定要先备份现有的订阅 URL 与自定义的 YAML/JSON 分流规则文件。部分软件跨大版本升级或卸载重装时会清空本地配置目录，提前保留一份纯文本备份可以保证 1 分钟内无痛复原。

### Windows 开启 TUN 模式提示“需要管理员权限”或“安装虚拟网卡服务失败”正常吗？

正常。TUN 模式需要在操作系统内核层注册一张虚拟网卡（如 Wintun / Clash 服务模式），标准受限用户权限无法创建系统级网络适配器，必须以管理员身份运行安装服务扩展并按官方指引授予权限。

### OpenWrt 软路由装代理插件前最容易踩什么坑？

最常见的坑是新老固件防火墙架构冲突（旧版 iptables vs 新版 OpenWrt 22.03+ 的 firewall4/nftables）以及路由闪存剩余空间不足。例如新版 OpenWrt 环境优先核对 Nikki、HomeProxy 或新版 OpenClash 对 nftables 的适配状态。

### 在公司的受控办公电脑上可以随便装代理客户端开启 TUN 模式吗？

不建议。企业级电脑往往带有终端安全审计软件（EDR）或固定内网 VPN 路由，擅自安装虚拟网卡极易造成公司内网断连或触发安全告警。请遵守企业 IT 合规要求。

### 怎么验证机场鸟网站上的客户端连接准备清单是否自动扫描了我的电脑？

我们的连接准备清单是纯前端交互核对表，绝不执行任何本机扫描脚本、不读取系统版本或注册表，所有勾选仅用于辅助您自己逐项确认准备工作。
