# 机场鸟（jichangn.homes）上线前 SEO / GEO / AEO 基础设施交付与验收报告（V6.0）

> **当前发布阶段**：`awaiting-deployment`（本地预览与生产候选产物全面通过，未执行 Git 提交/推送、未实际部署公网服务器、亦未向外部搜索引擎发起实提交）。  
> **前序承接**：本报告直接继承并复用 [Preventive_SEO_Audit_Report.md](./Preventive_SEO_Audit_Report.md)（V2.0 复测暂定健康分 `94.9 / 100`，`P0 = 0, P1 = 0`）、[site-url-inventory.csv](./site-url-inventory.csv)、[site-content-depth-audit.csv](./site-content-depth-audit.csv)、[prelaunch-seo-validation.json](./prelaunch-seo-validation.json)、[content-repair-queue.json](./content-repair-queue.json)、[prelaunch-seo-progress.json](./prelaunch-seo-progress.json) 与 [search-platform-setup.md](./search-platform-setup.md)。

---

## 【网站】
- **正式主域名与身份**：`https://jichangn.homes` · 中文品牌：**机场鸟**（英文品牌名按总控规定留空；来源：`PROJECT_IDENTITY.json` 与 V34.0 用户总控指令）。
- **技术架构与工具**：VitePress `^1.6.3` + Vue `^3.5.13` + Pagefind `^1.3.0` + Playwright `^1.51.0`（SSG 静态构建 + 客户端按需异步交互，包管理器 `npm`，要求 `Node.js >= 20`，已锁 `.node-version` `22`）。
- **构建与输出目录**：`npm run build`（即 `vitepress build docs && node scripts/postbuild.mjs`），输出目录 `docs/.vitepress/dist/`。
- **部署平台准备**：首选 Apache 静态托管（`deployment/apache/.htaccess`、`jichangn.homes.vhost.conf`），备用 Cloudflare Pages（`.node-version`、`docs/public/_headers`）。
- **当前环境**：本地候选构建（`INDEXABLE !== 'false'`）+ 本地静态预览（`http://127.0.0.1:4173/` HTTP `200`）。

## 【URL】
- **规范策略**：全站统一 `https://jichangn.homes/...` 绝对 HTTPS 地址与尾斜杠目录格式（`cleanUrls: true`，对应 `/<route>/index.html`）。
- **异常路径与重定向设计**：`.htaccess` 已配置 `www`/HTTP 一步归并主域及无尾斜杠真实目录单跳补全尾斜杠；未知任意路径返回真实 `404.html` 与 HTTP `404`（非统一 200 回首页）。
- **历史资产保护**：全站 93 个 HTML 路由均按原规划规范地址稳定保留，零无授权改写或删除。

## 【SEO Head】
- **全站 93 个静态 HTML 逐页实测**：
  - 唯一 `<title>`：93/93 唯一且非空，与 H1 主题匹配；
  - `<meta name="description">`：92 非 404 页全部具备且零重复；
  - 主 `<h1>` 与章节 `<h2>`：92 非 404 页均为单 `<h1>`；同页重复 `<h2>` 为 `0`；
  - `canonical`：92 非 404 页全部输出单条绝对自引用 `https://jichangn.homes/<route>/`；
  - `meta[name="robots"]`：生产候选默认态下，91 个公开规范页全部输出 `index, follow`，`/404.html` 与 `/search/` 严格输出 `noindex, nofollow`（切换 `INDEXABLE=false` 构建同样已实测全站锁为 `noindex, nofollow`）；
  - **Open Graph & JSON-LD `@graph`**：`og:image` 实体文件全部存在，`FAQPage` 问答 `name` 与可见 `<h3>` **100% 逐字同步**，零 `AggregateRating`/`Review` 虚构，零 `T...Z` 时间戳与本机绝对路径泄露。

## 【Sitemap】
- **XML 入口**：`docs/.vitepress/dist/sitemap.xml`（由 `scripts/postbuild.mjs` 基于各页 `dateModified` 生成，含有效 `YYYY-MM-DD` `<lastmod>`）。
- **纳入与排除**：准确纳入全部 **91 个** 规范公开 HTML URL，零重复 `<loc>`，严格排除 `/404.html` 与 `/search/`；`rss.xml` 同步输出。
- **HTML 网站地图**：`/sitemap/` 页面通过标准 `<a href>` 完整列出全部 91 个规范公开 URL（含 34 家机场品牌与 `/brands/` 一级枢纽）及 `/search/` 兜底入口。

## 【Robots / 抓取】
- **Robots 文件**：`/robots.txt` 在生产候选态输出 `User-agent: *`、`Allow: /` 与 `Sitemap: https://jichangn.homes/sitemap.xml`（在 `INDEXABLE=false` 预发布态输出 `Disallow: /`）；关键 `/assets/`、`/brand/`、`/evidence/`、`/og/` 资源均未受阻。
- **Cloudflare Headers**：`docs/.vitepress/dist/_headers` 明确绝不含 `X-Robots-Tag: noindex`，且对 `robots.txt`、`sitemap.xml` 与静态资产设置合理缓存与安全响应头。
- **Pagefind 全文搜索与兼容**：基于 `data-pagefind-body` 隔离模板导航、页脚、目录与个人 `/workspace/` 隐私工具后，实际索引 **91 页、73,723 词**，13 个 `category` 原生过滤器与 16 个核心必测词全部命中 `PASS`；10 条核心路由在 **禁用 JavaScript** 下 `<h1>` 存在率 `100%`，正文保真度 `>= 1.00`。
- **外部公网抓取日志**：因未部署上线，Googlebot / bingbot / Baiduspider / yisouspider 真实公网抓放行日志标为 **`BLOCKED / NOT_RUN`**。

## 【内容】
- **全站正文深度与分级验收**：
  - **8 个一级枢纽（L1）**：`8/8 PASS`（纯汉字 `9,512–14,908`，平均 `11,480` 字）；
  - **37 个二级专题（L2）**：`37/37 PASS`（纯汉字 `7,513–10,144`，平均 `8,025` 字）；
  - **34 家品牌评测**：光速云旗舰页已从 `4,775` 扩充至 **7,889 构建汉字**（`7,229` 源码汉字、6 张 MiaoKo/MAI-TEST 原图与历史文字记录分栏隔离），另 14 家重点商业精选全部配备 `1x/1.5x` 成本算表、四方竞品对比表、适用边界及续费 4 步核查，全部含图品牌均输出静态 HTML 截图明细表；
  - **跨页重复与合规**：全站 91 个公开页跨页长段（`>=120` 汉字）重复 **`0`**，231 条价格基线严格标注未知状态，104 处商业推广链接全部保持 `target="_blank" rel="nofollow sponsored noopener"` 与利益披露；
  - **增量队列（[content-repair-queue.json](./content-repair-queue.json)）**：诚实保留 `/brands/guangsuyun/`（7,889 vs 8,000 S 级参考线）与 `/pricing/history/`（待二期外部下单实测补充第二时间点）。

## 【内链】
- **站内全图扫描结果（93 页全覆盖）**：
  - 页面失效死链 **`brokenInternalLinks = 0`**；
  - `#fragment` 失效锚点 **`brokenFragmentLinks = 0`**（已解决首轮 `SEO-V2-001` 的 5 处锚点问题）；
  - 全站不可达孤立页面 **`unreachablePages = 0`**（已解决 `SEO-V2-002`、`-003`）；
  - 全部一级/二级集群与 34 家品牌均具备面包屑与底部 `PrevNextNav` 线性上下篇导读。

## 【构建】
- **全套命令实测状态（全部退出码 `0`）**：
  - `npm run generate:content`：34 品牌、195 实体与 45 专题集群全部生成无误；
  - `npm run build`：7.59s 零双导入警告构建，93 页 HTML + 91 URL Sitemap + Pagefind 中文索引生成完毕，客户端最大 JS 模块 `app.DgpHvXRr.js` 为 **119.3 KB**（`0` 个 `>= 500 KB` 模块）；
  - `npm run test:unit`：**6/6 PASS**（覆盖品牌/价格边界、光速云锁定、倒计时、未知倍率及快照脚本校验）；
  - `npm run audit:seo` & `npm run audit:prelaunch`：**`P0/S = 0, P1/A = 0`**（`blockers = 0`）；
  - `npm run test:pagefind` & `npm run test:browser`：16 词搜索、10 视口（320–1920px）× 7 路由 **0 溢出 / 0 破损图 / 0 控制台报错**、8 项交互 E2E 全 PASS，本地预览首页 `domContentLoaded = 213ms`；
  - `npm run indexnow:dry-run`：验证全量 91 条与单 URL 增量演练队列均正常退出，拦截任何未授权真实请求。

## 【搜索平台】
- **技术接口与脚本就绪**：`docs/.vitepress/config.ts` 已预设零占位符验证环境变量读取（`SITE_VERIFY_GOOGLE` / `SITE_VERIFY_BING` / `SITE_VERIFY_BAIDU` / `SITE_VERIFY_SHENMA`）；`scripts/indexnow.mjs` 已完备全量与 `--url` 增量演练及实提交验证文件保护。
- **平台实际接入状态（均未执行）**：
  - Google Search Console：`NOT_RUN`
  - Bing Webmaster Tools & IndexNow Live：`NOT_RUN`
  - 百度搜索资源平台：`NOT_RUN`
  - 神马 / UC / 夸克：`NOT_RUN`（需上线时复核平台当前官方能力入口）

## 【发布门槛】
1. **本地静态预览门槛（`http://127.0.0.1:4173/`）**：**PASS**（功能、Pagefind、双栏目录、10 视口 E2E 全部就绪）。
2. **本地隔离生产候选产物门槛（`INDEXABLE !== 'false'` 与 `INDEXABLE=false` 双模式）**：**PASS**（`S/P0 = 0`、`A/P1 = 0`、四重本地验证中 Pillar A/B/C 与 D 本地配置全绿）。
3. **生产公网部署 HTTP 实机门槛**：**BLOCKED（`awaiting-deployment`）**（尚未推送代码或部署到公网主机）。
4. **搜索引擎验证与提交门槛**：**NOT_RUN**（必须先完成步骤 3 的公网 HTTP 响应实测确认无误后，再另行获取授权执行）。

## 【需要用户人工完成】
详细命令见 [search-platform-setup.md](./search-platform-setup.md)，概括如下：
1. **确认部署并上传产物**：将当前 `docs/.vitepress/dist/`（以及若选 Apache 方案时核对 `deployment/apache/.htaccess`）部署至线上服务器或授权连接 Cloudflare Pages 正式项目并绑定 `https://jichangn.homes`。
2. **实机验证公网 HTTP 链路**：上线后用 `curl -I` 核实首页、深层页、`www`→主域单跳 `301`、`/robots.txt`、`sitemap.xml` 与不存在路径真实 `404`。
3. **完成搜索引擎所有权验证并提交 Sitemap**：登录 Google Search Console、Bing Webmaster Tools、百度搜索资源平台与神马平台完成域名/标签验证，并在各后台提交 `https://jichangn.homes/sitemap.xml`；如需启用 IndexNow，请放置公钥 `.txt` 后再运行 `INDEXNOW_KEY="<KEY>" node scripts/indexnow.mjs --submit`。
4. **后续二期内容补全（可选）**：对重点商业品牌官网结账页人工二次核价后，通过 `scripts/record-price-snapshot.mjs --write` 写入第二时间戳以解锁 `/pricing/history/` 多点走势图。
