# 机场鸟（jichangn.homes）高级预防性 SEO / GEO / AEO 全站审计报告（V2.0）

> [!NOTE]
> **首轮发现与授权复测声明**：本报告首轮依据《高级预防性 SEO / GEO / AEO 全站审计 V2.0》只读基线排查出 5 项 P2 与 1 项 P3 优化点；获站长确认授权后，已按第 13 节增量修复规范与稳定问题 ID 对站点实施增量修复，并基于最新 `docs/.vitepress/dist/`、Chrome E3 与全量 `npm run verify` 完成二次复测更新。内部健康得分仅代表本轮已测项完成度（**暂定分**），不代表 Google / Bing 官方评分或收录排名预测。

---

## 一、项目识别、环境基线与授权状态

| 审计要素 | 核实基线数据 |
|---|---|
| **正式域名与身份** | `https://jichangn.homes` · 中文品牌：**机场鸟**（英文名依规留空） |
| **技术架构** | VitePress `^1.6.3` + Vue `^3.5.13` + Pagefind `^1.3.0` + Playwright `^1.51.0`（SSG 静态输出 + 客户端渐进交互，`cleanUrls: true`） |
| **索引策略基线** | 生产就绪候选模式（`process.env.INDEXABLE !== 'false'`，公开页默认 `index, follow`，`404.html` 与 `/search/` 锁定 `noindex, nofollow`） |
| **当前环境与授权** | **本地静态构建产物（`docs/.vitepress/dist/`）+ 本地预览（`http://127.0.0.1:4173/` 返回 HTTP `200`）**；当前无外部生产部署、GSC/Bing/IndexNow 外发与 DNS 修改授权 |
| **审计覆盖规模** | 全站 **93** 个静态 HTML 文件（91 个规范公开路由 + `/search/` + `/404.html`）、`sitemap.xml`（91 条 URL）、`rss.xml`、`robots.txt`、`_headers`、Pagefind 索引及 Apache 配置 |
| **本地 Chromium E3 抽样** | 45 条全类型代表路由（首页、8 大 L1、12 个 L2、7 家品牌含旗舰/商业/普通、4 端软件、AI/短剧/资源、搜索、信任页）+ 10 条禁用 JS 测试路由 + 5 组响应视口 |
| **审计时间戳** | `2026-12-14 14:00 CST`（Node `v24.11.1`） |

### 基线产物 SHA-256 校验摘要
- `PROJECT_IDENTITY.json`: `79248a7bad775493c59a58f2ce1bdf26344971154974c03eae647012db054ba9`
- `docs/.vitepress/config.ts`: `d7f1120a763d17ec1c458542583e4c293992b8988ccaeb69d50633fc65cd9825`
- `docs/.vitepress/dist/sitemap.xml`: `1a72d02dadf43eb150cf5d032c5d6d5c4d37bf0adc5e72656b14c62cbc03bea2`
- `docs/.vitepress/dist/robots.txt`: `5e286f0cdc7e2178dec5d652a600f7e19a355711d9b6fbf5f34c78431570b5db`
- `package.json`: `192bd7e6f5fbbb75c7399faca1374d9e19a7c4addff4710b9cddd2a5acccf798`

### 本轮只读检测执行命令清单
- 只读全站静态/图谱/E3 Chromium 脚本：`run_v2_audit.mjs`（输出至临时目录并校验生成下述 5 份报告）
- 既定自动化门禁复查：`node scripts/audit-site.mjs`（`P0=0, P1=0`；`L1 8/8`, `L2 37/37`, `dupParagraphs=0`）
- 配套交付清单一览：[site-url-inventory.csv](./site-url-inventory.csv)、[site-content-depth-audit.csv](./site-content-depth-audit.csv)、[preventive-seo-findings.json](./preventive-seo-findings.json)、[preventive-seo-progress.json](./preventive-seo-progress.json)

---

## 二、统一健康评分、评估覆盖率与状态分布

依据 V2.0 第 12 节严格公式计算：
- `可评估权重 = PASS + FAIL + WARN`（`BLOCKED` 与 `NOT_RUN` **不计通过，也不充当零分**）
- `维度得分 = (PASS权重 + 0.5 × WARN权重) ÷ 可评估权重 × 100`
- **总体加权覆盖率**：**85.5%**
- **总体已测健康得分（暂定 · 不含线上 `BLOCKED/NOT_RUN` 项）**：**94.9 / 100**

| 审计维度 | 维度权重 | 已评估 / 适用项 | 维度覆盖率 | 已测得分（暂定） |
|---|---:|---:|---:|---:|
| D1 · 抓取、索引与规范化 | 25.0% | 5 / 6 | 83.3% | **100.0** |
| D2 · 内容原创性与商业合规 | 20.0% | 5 / 5 | 100.0% | **100.0** |
| D3 · GEO / AEO 与内容完整性 | 20.0% | 4 / 5 | 80.0% | **87.5** |
| D4 · 事实证据及可信度 | 15.0% | 4 / 5 | 80.0% | **87.5** |
| D5 · Head、Schema、SERP 与分享 | 10.0% | 3 / 3 | 100.0% | **100.0** |
| D6 · 移动体验、性能、搜索与部署 | 10.0% | 4 / 6 | 66.7% | **87.5** |
| **全站加权汇总** | **100%** | **25 / 30 项** | **85.5%** | **94.9 / 100（暂定）** |

- **检查项状态统计（共 30 项）**：`PASS = 22` · `FAIL = 0` · `WARN = 3` · `BLOCKED = 1` · `NOT_RUN = 4` · `N/A = 0`
- **风险等级汇总**：`P0 (发布阻塞) = 0` · `P1 (高影响) = 0` · `P2 (一般优化) = 5` · `P3 (长期建议) = 1`

---

## 三、全量检测项明细矩阵（E1–E4）

| 检查 ID | 所属维度 | 证据等级 | 状态 | 实测摘要与依据 |
|---|---|---|---|---|
| `CRAWL-01` | 抓取、索引与规范化 | E2/E3 | **PASS** | robots.txt 语法、Allow/Sitemap 与 _headers 一致性 — robots.txt 返回 200 text/plain，含 Allow: / 与 Sitemap: https://jichangn.homes/sitemap.xml；_headers 不含 X-Robots-Tag: noindex |
| `CRAWL-02` | 抓取、索引与规范化 | E2 | **PASS** | sitemap.xml 结构、91 规范 URL 与真实 lastmod — 91 个规范公开 URL（零重复、零 404/search），lastmod 全为有效 YYYY-MM-DD |
| `CRAWL-03` | 抓取、索引与规范化 | E2 | **PASS** | 全站 Meta robots 与发布/排除状态联动 — 91 公开页为 index, follow；/404.html 与 /search/ 为 noindex, nofollow |
| `CRAWL-04` | 抓取、索引与规范化 | E2 | **PASS** | 全站 92 非 404 页绝对 HTTPS Canonical 唯一性与准确性 — 92 页均为单条绝对 HTTPS 规范地址，0 偏差 |
| `CRAWL-05` | 抓取、索引与规范化 | E1/E2 | **PASS** | HTML 网站地图（/sitemap/）与 URL 资产全覆盖 — 修复后复测确认 /sitemap/ HTML 正文已涵盖全部 91 个规范公开路由与 /search/ 兜底入口（仅合理排除 /404.html 与自引用） |
| `CRAWL-06` | 抓取、索引与规范化 | E3/E4 | **BLOCKED** | 生产托管 HTTP 状态、301 重定向链与服务器规则实测 — 尚未授权部署至生产 Apache / Cloudflare Pages 服务器，无法对线上域名执行实机 HTTP 探测 |
| `CONT-01` | 内容原创性与商业合规 | E2 | **PASS** | 全站 91 公开页跨页长段重复检测（>=120 汉字） — dupAllPages=0，dupL1L2Pages=0 |
| `CONT-02` | 内容原创性与商业合规 | E1/E2 | **PASS** | 15 家固定商业顺序、104 处推广链接与 sponsored/noopener 合规 — 15 家顺序及光速云/Roxi 链接参数大小写完整无损，104/104 均具 target=_blank 与 rel=nofollow sponsored noopener |
| `CONT-03` | 内容原创性与商业合规 | E1/E2 | **PASS** | 推广利益披露文本与普通编辑外链 rel 属性区分 — 含推广链接页均标注推广与佣金披露；普通编辑外链 0 误标 sponsored、0 缺 noopener |
| `CONT-04` | 内容原创性与商业合规 | E1/E2 | **PASS** | 源码/数据/构建产物敏感凭据与本机绝对路径扫描 — 0 本机用户目录绝对路径泄露，0 私人订阅链接或内部枚举字样泄露 |
| `CONT-05` | 内容原创性与商业合规 | E2 | **PASS** | 站内语义链接图、#锚点与可达性完整性 — 修复后复测：页面死链 0，失效 #fragment 锚点 0（已修复首页与安卓页 5 处），全站不可达页 0（unreachablePages=0） |
| `GEO-01` | GEO / AEO 与内容完整性 | E2 | **PASS** | 45 个一二级专题万字门禁与源/产物一致性 — L1 8/8（9,512–14,908 汉字，均值 11,480）；L2 37/37（7,513–10,144 汉字，均值 8,025）；无正文截断 |
| `GEO-02` | GEO / AEO 与内容完整性 | E2 | **PASS** | 14 家商业精选深度结构与 24 张截图静态表可提取性 — 14 家均输出 1x/1.5x 成本表、4 方竞品对照与 4 步核查；24 张实测图均配静态 HTML 明细表 |
| `GEO-03` | GEO / AEO 与内容完整性 | E3 | **PASS** | 禁用 JavaScript 下 10 个重点页面核心正文与 H1 可读性 — 10/10 路由 H1 完整、正文字数保留比例 min=1.00 |
| `GEO-04` | GEO / AEO 与内容完整性 | E1/E2 | **WARN** | 品牌单页纵深参考目标（光速云 S 级万字目标 vs 7,889 构建汉字） — 光速云已由 4,775 汉字扩充至 7,889 构建汉字（+3,114 字），极接近 S 级 8,000–15,000 字参考线，后续可继续补充细化算例 |
| `GEO-05` | GEO / AEO 与内容完整性 | E4 | **NOT_RUN** | 外部生成式 AI 平台抓取与引用观测 — 尚未上线生产域名且无第三方 AI 引用日志，按规严禁猜测或虚构引用次数 |
| `FACT-01` | 事实证据及可信度 | E1/E2 | **PASS** | 34 品牌/231 报价行/195 实体与流量未知倍率边界保护 — 未知状态显式留白，计算器严禁未知倍率默认 1x，月/年/一次性单价严禁混写 |
| `FACT-02` | 事实证据及可信度 | E1/E2 | **PASS** | 24 张实测图时间戳/局限性保留与历史文字记录分栏隔离 — 2026-08-11 / 08-19 实测图与 10-19 文字记录严格区分展示 |
| `FACT-03` | 事实证据及可信度 | E1/E2 | **PASS** | 零虚假评分、虚假销量/评论与可信度政策页面核实 — 全站 0 AggregateRating 伪造，13 个可信度与法律页面均贴合实际业务编写 |
| `FACT-04` | 事实证据及可信度 | E1/E2 | **WARN** | 多时间点价格历史采集现状 — 当前 price-history.json 仍仅含 2026-12-09 单一时间点基线（前端诚实隐藏假走势图并提供录入 CLI） |
| `FACT-05` | 事实证据及可信度 | E3/E4 | **NOT_RUN** | 外部商家结算页在售现价与退款细则实测复核 — 仅读本地整理资料包，按授权边界未前往第三方商户执行购前结账实探 |
| `HEAD-01` | Head、Schema、SERP 与分享 | E2 | **PASS** | 93 页唯一 Title、完整 Description、单 H1 与无重复 H2 — dupTitles=0，dupDescs=0，h1/h2 异常为 0，未解析 ** 为 0 |
| `HEAD-02` | Head、Schema、SERP 与分享 | E2 | **PASS** | 全部 JSON-LD @graph 解析、实体关系与 FAQPage 逐字同步 — invalidJsonLd=0，faqMismatchIssues=0，fakeRatings=0 |
| `HEAD-03` | Head、Schema、SERP 与分享 | E2 | **PASS** | OG 分享图资源文件、图片 Alt/尺寸防 CLS 与日期格式合规 — missingOgImages=0，img 全部声明 width/height/alt，0 条 ISO Z 时间戳泄露 |
| `UX-01` | 移动体验、性能、搜索与部署 | E3 | **PASS** | 10 视口 Chrome E2E、45 路由 0 控制台报错与 reduced-motion — 45 路由在 1280x800 全部返回 200、0 overflow、0 console/page errors；10 视口 E2E 全部 PASS |
| `UX-02` | 移动体验、性能、搜索与部署 | E2 | **PASS** | 客户端异步分包与单文件体积控制 — 修复双端导入提示后构建零警告，最大 JS 资源 app chunk 119.3 KB，0 个 >=500 KB 资源 |
| `UX-03` | 移动体验、性能、搜索与部署 | E2/E3 | **PASS** | Pagefind 中文索引降噪、13 分类过滤与 16 必测词 — 91 页 73,723 词索引完成，13 分类过滤器生效，16/16 必测词命中；少量词汇排序仍有调优空间 |
| `UX-04` | 移动体验、性能、搜索与部署 | E1/E2 | **WARN** | Apache .htaccess / vhost 与 Cloudflare Pages 配置审查 — .htaccess cleanUrls 规则仅检测 .html 而目录产物为 /index.html（依赖 mod_dir 301 补全尾斜杠），且实机尚未验证 |
| `UX-05` | 移动体验、性能、搜索与部署 | E4 | **NOT_RUN** | 真实公网第 75 百分位现场 Core Web Vitals — 仅具备本地静态预览实验室数据（domContentLoaded 202ms），无真实线上现场数据 |
| `UX-06` | 移动体验、性能、搜索与部署 | E4 | **NOT_RUN** | GSC / Bing Webmaster Tools / 百度站长平台验证与抓取日志 — 未经授权不得执行域名所有权上线提交与真实爬虫日志采集 |

---

## 四、P0–P3 发现问题清单、实际证据与复测状态

> 全站保持 **`P0 = 0`、`P1 = 0`** 零发布阻塞；原检出的 5 项 P2 与 1 项 P3 问题按原始稳定 ID 保留追责台账，最新复测结果为：**`RESOLVED = 3`、`PARTIAL = 2`、`PARTIAL_BLOCKED = 1`、`OPEN = 0`**：

### <a id="finding-001"></a>1. [P2 · SEO-V2-001 · 已解决 RESOLVED] 站内 5 处 `#fragment` 锚点失效修复与复测
- **影响范围与 URL**：首页 `/`（4 处线路标签跳转）与 Android 客户端页 `/clients/android/`（1 处）。
- **原始证据与修复动作**：首轮检出 `/network/#iepl`、`#vless`、`#tun`、`#multiplier` 及 `/clients/#clash-meta-android` 未匹配目标元素 `id`。已于 `scripts/content-modules/cluster-network-observe.mjs` 为对应章节注入显式 `<span id="vless/iepl/tun"></span>`，`docs/.vitepress/theme/components/HomePage.vue` 倍率直达 `/traffic/multiplier/`，`scripts/content-modules/cluster-clients.mjs` 修正为 `/clients/#clash-meta-for-android`。
- **复测结果（PASS · 2026-12-14）**：重建后全站锚点扫描实测 **`brokenFragmentLinks = 0`**。

### <a id="finding-002"></a>2. [P2 · SEO-V2-002 · 已解决 RESOLVED] HTML 网站地图 `/sitemap/` 遗漏 `/brands/` 修复与复测
- **影响范围与 URL**：`/sitemap/`。
- **原始证据与修复动作**：首轮检出 `/sitemap/` 正文遗漏一级枢纽 `/brands/`；已于 `scripts/generate-content.mjs` 补全 `[全站 34 家机场品牌数据库](/brands/)`。
- **复测结果（PASS · 2026-12-14）**：静态提取 `/sitemap/` HTML 链接覆盖全部 91 个规范公开路由与 `/search/`（仅合理排除 `/404.html` 与自引用）。

### <a id="finding-003"></a>3. [P2 · SEO-V2-003 · 已解决 RESOLVED] `/search/` 站内 `<a href>` 可达性补全与复测
- **影响范围与 URL**：`/search/`（保持 `noindex, nofollow`，仅辅助直达）。
- **原始证据与修复动作**：首轮因页眉搜索使用弹窗按钮致使 `/search/` 缺乏 `<a>` 入链；现于 `SearchDialog.vue` 提示栏及 `/sitemap/` 补齐直达 `/search/` 的静态链接（继续保持 `noindex, nofollow` 与排除出 XML Sitemap）。
- **复测结果（PASS · 2026-12-14）**：全站 BFS 可达性检测 **`unreachablePages = 0`**。

### <a id="finding-004"></a>4. [P2 · SEO-V2-004 · 部分解决 PARTIAL] 光速云旗舰深度扩充 & 历史价格二期采样待补充
- **影响范围与 URL**：`/brands/guangsuyun/`、`/pricing/history/`。
- **修复进度与实测**：[site-content-depth-audit.csv](./site-content-depth-audit.csv) 显示 `/brands/guangsuyun/` 已由 `4,775` 纯汉字扩充至 **7,889 构建汉字**（新增多水位现金流算表、6 张 MiaoKo 截图逐张解读、5 平台落地与 6 大误区拆解，与全站 0 重复），极接近 S 级 8,000 字下限。`data/price-history.json` 仍遵循“无二期实测不造假”原则保留 `2026-12-09` 基线，留待正式上线与外网实地复核后使用 `scripts/record-price-snapshot.mjs --write` 录入新时间戳。

### <a id="finding-005"></a>5. [P2 · SEO-V2-005 · 已改配/公网待测 PARTIAL_BLOCKED] Apache `.htaccess` 单跳规则优化 & 生产托管实测
- **影响范围与 URL**：`deployment/apache/.htaccess`、`https://jichangn.homes/*`。
- **修复进度与限制**：已于 `.htaccess` 第 11–13 行新增无尾斜杠真实目录一步直接跳转 `https://jichangn.homes/$1/` 规则减少叠加重定向跳数；实际公网 HTTP 响应头与站长平台日志仍因项目尚未授权外发部署，客观保留 **`BLOCKED` / `NOT_RUN`**。

### <a id="finding-006"></a>6. [P3 · SEO-V2-006 · 部分解决 PARTIAL] Vite 双端导入警告消除 & Pagefind 分词权重微调
- **影响范围与 URL**：客户端构建产包、`/diagnostics/`、`/network/`。
- **复测结果（2026-12-14）**：已在 `index.ts` 与 `Layout.vue` 同步静态导入首页共用组件，客户端打包 **双导入警告彻底归零**，最大 JS 模块缩至 **`119.3 KB`**（`0` 个 >= 500 KB 模块）；同时 Pagefind 扩容至 **91 页、73,723 词**，16 词 100% 命中（受中文词组拆分与预算专题内高频重复命中影响，“节点超时”首位仍落于 `/traffic/budget/`，属非阻塞体验微调项）。

---

## 五、客户端资源体积、禁 JS 与本地 E3 观测摘要

- **客户端前 8 大构建资源体积（已拆分 0 个 >= 500 KB Chunk）**：

| 构建产物体积前 8 文件（`docs/.vitepress/dist/assets/`） | 大小（KB） |
|---|---:|
| `app.DgpHvXRr.js` | 119.3 KB |
| `brands_index.md.D1SvWE-N.js` | 100.8 KB |
| `recommend_index.md.D_Y5-6qM.js` | 98.5 KB |
| `clients_index.md.BI9N0MwN.js` | 96.7 KB |
| `observe_index.md.cV9Fjxws.js` | 95 KB |
| `guides_index.md.B-P6VlFy.js` | 85.8 KB |
| `workspace_index.md.DqFCvXvK.js` | 80.8 KB |
| `diagnostics_index.md.BmDaOE0F.js` | 77.9 KB |

- **禁用 JavaScript（`javaScriptEnabled: false`）实测**：10 条核心专题与工具页的 `<h1>` 存在率 `100%`，静态构建正文保留比例均 `>= 1.00`，证实静态 HTML 可独立被搜索引擎与 AI 抓取器完整解析。
- **45 条代表路由 Chromium E3 实测**：45 条均返回 HTTP `200`，`console.error = 0`，`pageerror = 0`，`>=400` 异常子资源请求 = `0`，`1280×800` 横向溢出为 `0`，`prefers-reduced-motion: reduce` 媒体查询响应正常，探针不存在路径正确返回 HTTP `404`。

---

## 六、上线门槛结论与待验证事项清单

- **上线门槛判定（基于当前本地候选产物）**：**核心静态与技术 SEO 零阻塞（`P0 = 0, P1 = 0`），满足部署进预发布/生产服务器并进入实网验收的条件**；但受限于当前尚未真实部署上线，**“正式对外全面放量收录验收”须在完成下列外部实测后最终放行**。
- **上线后 / 获授权后待验证清单（NOT_RUN / BLOCKED）**：
  1. **公网 HTTP / CDN / Apache 实测**（`CRAWL-06`）：部署后验证 `https://jichangn.homes/robots.txt`、`sitemap.xml`、安全头、真实 HTTP 404 及单跳规范跳转。
  2. **外部商家价格与条款二次抽核**（`FACT-05`）：抽查商业精选品牌结算页现价，经 `record-price-snapshot.mjs --write` 写入第二个真实时间戳。
  3. **真实站长平台接入与现场指标**（`UX-05 / UX-06`）：接入 Google Search Console 与 Bing Webmaster Tools（配置站长验证环境变量），提交 Sitemap、运行 `INDEXNOW_KEY=... node scripts/indexnow.mjs --submit`，收集真实现场 CWV（第 75 百分位 LCP / INP / CLS）与抓取覆盖率报告。
  4. **外部 AI 搜索平台检索观测**（`GEO-05`）：正式收录后观察真实搜索与生成式 AI 入口引用反馈，绝不提前虚构结果。

---

## 七、Top 5 按影响与实施成本排序的修复 SOP 与复测标准

| 优先级序 | 问题 ID | 实施成本 | 修复动作 | 回归复测标准 |
|---|---|---|---|---|
| **1** | `SEO-V2-001` | 极低 | **RESOLVED**（已补 `/network/` 3 个锚点、修正首页倍率路径与 `/clients/android/` 别名） | 静态锚点扫描 `brokenFragmentLinks = 0`（已复测通过） |
| **2** | `SEO-V2-002` | 极低 | **RESOLVED**（已于 `/sitemap/` 补全 `/brands/` 入口） | `/sitemap/` 正文覆盖全部 91 公开 URL（已复测通过） |
| **3** | `SEO-V2-003` | 极低 | **RESOLVED**（搜索弹窗底部及 `/sitemap/` 已增设 `/search/` 静态链） | 全站 `unreachablePages = 0`（已复测通过） |
| **4** | `SEO-V2-006` | 低 | **PARTIAL**（双导入警告已消除；核心词已设权重） | 零构建警告且 Pagefind 16 词 100% 命中（部分多字词首位排序可持续优化） |
| **5** | `SEO-V2-004` + `SEO-V2-005` | 中（后续上线） | **PARTIAL / BLOCKED**（光速云已扩至 `7,889` 构建汉字；`.htaccess` 单跳已补） | 上线后补录二期价格快照，并在公网服务器运行 `curl -I` 链验 |

---

## 八、官方参考文件核对清单（方法论基线 · 非品牌事实源）
本次审计依据方法论核对以下公开规范（核验基准日期：`2026-12-14`）：
- Google 搜索垃圾内容政策：`https://developers.google.com/search/docs/essentials/spam-policies`
- Google 生成式搜索优化与 AI 控制：`https://developers.google.com/search/docs/fundamentals/ai-optimization-guide`、`gen-ai-controls`
- Google Canonical、Sitemap、Robots 与外链属性：`consolidate-duplicate-urls`、`build-sitemap`、`block-indexing`、`qualify-outbound-links`
- Bing Webmaster Guidelines：`https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a`
- VitePress 配置与 Pagefind 多语言检索文档：`https://vitepress.dev/reference/site-config`、`https://pagefind.app/docs/multilingual/`
