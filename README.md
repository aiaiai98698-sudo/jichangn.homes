<div align="center">
  <img src="docs/public/brand/logo.svg" alt="机场鸟 Logo" width="220" height="52" />
  <h1>机场鸟 · jichangn.homes</h1>
  <p><strong>轻松连接，自在探索。</strong></p>
  <p>中文机场推荐、品牌深度评测、套餐价格数据库、本地订阅管理工作台与 AI/网络技术知识库</p>
  <p>
    <img src="https://img.shields.io/badge/VitePress-1.6-196F65?style=flat-square" alt="VitePress 1.6" />
    <img src="https://img.shields.io/badge/Vue-3.5_+_TS-78B9A5?style=flat-square" alt="Vue 3.5 + TypeScript" />
    <img src="https://img.shields.io/badge/Node-%3E%3D20_(v22)-21423E?style=flat-square" alt="Node >= 20 (.node-version: 22)" />
    <img src="https://img.shields.io/badge/Search-Pagefind_ZH-196F65?style=flat-square" alt="Pagefind 中文全文搜索" />
    <img src="https://img.shields.io/badge/Indexable-true-196F65?style=flat-square" alt="Production Indexing ON" />
    <img src="https://img.shields.io/badge/Deploy-Cloudflare_Pages_%7C_Apache-E7A86F?style=flat-square" alt="Cloudflare Pages / Apache Ready" />
    <img src="https://img.shields.io/badge/SEO_Audit-P0%3D0_%2F_P1%3D0-196F65?style=flat-square" alt="SEO Audit P0=0 / P1=0" />
  </p>
</div>

---

## 一、核心定位与九大原创工程（Site DNA）

**[机场鸟](https://jichangn.homes)** 是基于 VitePress + Vue 3 + TypeScript 构建的原创中文网络科技媒体与订阅辅助平台，采用自主设计的 **Feather Flow（羽翼轻科技风）** 视觉系统。围绕用户从「认识机场 → 选型 → 客户端准备 → 日常使用 → 流量预算 → 故障排查 → 续费决策 → 备用网络规划」的网络使用全生命周期，落地以下九大原创工程：

1. **N-Discovery（机场推荐与品牌发现）**：34 家机场品牌全景数据库、15 家固定商业推荐顺序与多维度确定性客观榜单（`/recommend/`、`/ranking/`、`/offers/`、`/compare/`）。
2. **N-Journey（网络使用全生命周期）**：涵盖认识机场、选型决策、6 平台设备准备、日常使用、流量管理、故障维护与续费调整的 7 阶段指引（`/journey/`）。
3. **N-Nest（本地订阅管理工作台）**：免注册、零后台、纯浏览器 `localStorage` 本地工作台，支持多币种分摊统计、到期提醒 `.ics` 日历导出与防 XSS 安全 JSON 导入导出（`/workspace/`）。
4. **N-Traffic（流量预算与消费研究）**：每日可用流量估算、多设备并发合并计算、视频码率消耗模型及月付/年付/一次性跨周期名义单价核算（`/traffic/`）。
5. **N-Review（全品牌原创深度评测）**：34 家品牌独立评测正文，含主推旗舰品牌「光速云」完整 7 档套餐评测（首页固定展示月付/年付/一次性 3 档代表套餐，`/brands/guangsuyun/`）。
6. **N-Connect（设备连接与客户端兼容）**：28 款主流代理客户端与 Windows / macOS / Android / iOS / Linux / OpenWrt 6 大系统兼容矩阵（`/clients/`、`/connect/`）。
7. **N-Backup（故障诊断与备用方案）**：规则式故障排查流程（节点超时 / 订阅失败 / DNS / TUN）、备用套餐成本对比与风险避坑情报（`/diagnostics/`、`/backup/`、`/intel/`）。
8. **N-Observe（网络性能与真实证据）**：24 张保留完整时间戳与原始测试条件的测速及流媒体/AI 解锁证据图，全量配套静态 HTML 元数据对照表（`/observe/`）。
9. **N-Creator（AI 工具、短剧与免费资源）**：45 款通用 AI 工具、40 款 AI 短剧漫剧工具与 9 步制作工作流、短剧成本计算器及 48 项免费开源资源中心（`/ai/`、`/ai/short-drama/`、`/resources/`）。

---

## 二、项目数据与核验规模

以下数据均来自仓库内实测构建产物与自动化审计输出：

| 核验维度 | 实际规模 | 说明与质量口径 |
|---|---|---|
| **静态构建与 Sitemap** | `93` 页 HTML / `91` 条 Sitemap URL | 包含 91 个规范公开路由、`/search/` 与真实 `404.html`（后两者 `noindex, nofollow` 且不入 `sitemap.xml`） |
| **一二级万字深度专题** | `45` 篇专题群集 | 8 个一级枢纽（均字 11,480 汉字）+ 37 个二级群集（均字 8,025 汉字），全站长段重复 `dupParagraphs = 0`、重复 `<h2>` 为 `0` |
| **机场品牌与报价库** | `34` 家品牌 / `231` 条报价 | 15 家固定商业推荐 + 19 家普通收录；光速云完整 7 档套餐与 3 档首页代表套餐分离清晰 |
| **跨领域实体知识库** | `28` 客户端 / `45` AI / `40` 短剧 / `48` 资源 | 保留稳定实体 ID 与跨库去重关系，共导入 `195` 份原始档案、`2,748` 组候选关键词与 `707` 条原始问答 |
| **证据截图与图表** | `24` 张实测原图 | 原始图（`evidence/raw/`）与 WebP 浏览图（`evidence/webp/`）分离，重要图表同时附带静态 HTML 数据表 |
| **Pagefind 中文全文检索** | `91` 页 / `73,723` 词 / `13` 分类过滤 | 启用 `data-pagefind-body` 去噪与 `data-pagefind-ignore="all"`，16 组核心中英文测试词 100% 命中 |
| **全设备响应式验收** | `10` 组视口 × `7` 路由 | 覆盖 `320px–1920px` 视口 Playwright 实测，横向溢出为 `0`、断图为 `0`、Console/Page Error 为 `0` |

---

## 三、项目目录架构

```text
├── .node-version                  # 指定 Node 22（Cloudflare Pages 自动识别）
├── .gitignore                     # 排除 node_modules、构建产物、缓存与环境变量文件
├── package.json                   # 声明 engines.node >= 20 与构建/审计/测试脚本
├── PROJECT_IDENTITY.json          # 全站唯一身份定义（域名、品牌、Telegram、默认索引态）
├── data/                          # 清洗治理后的结构化 JSON 数据库与实体关系图谱
├── deployment/apache/             # Apache 静态部署配置（.htaccess 单跳尾斜杠 + VirtualHost）
├── docs/
│   ├── .vitepress/
│   │   ├── config.ts              # VitePress 构建配置（cleanUrls、分包、TOC 层级、JSON-LD/Meta）
│   │   └── theme/                 # Feather Flow 原创主题布局、样式与 Vue 交互组件
│   ├── brands/                    # 34 家机场品牌原创评测页面
│   ├── journey/ traffic/ workspace/ clients/ connect/ observe/ diagnostics/ backup/ intel/
│   ├── recommend/ ranking/ pricing/ compare/ knowledge/ network/ ai/ resources/
│   └── public/
│       ├── brand/ og/ evidence/   # 飞鸟 SVG Logo、Open Graph 图、24 张实测证据图
│       ├── _headers               # Cloudflare Pages 安全头与资源缓存规则（无 X-Robots-Tag: noindex）
│       └── robots.txt             # 生产环境默认 Allow: / 与 Sitemap 声明
├── research/                      # Site DNA、信息架构、数据审计与关键词/URL 映射台账
├── reports/                       # SEO/GEO/AEO 审计、预上线基础设施报告与站长平台接入指南
├── scripts/                       # 资料导入、页面生成、postbuild 产物生成、审计与 E2E 脚本
└── tests/                         # 单元测试与计算/工作台回归用例
```

---

## 四、本地开发、构建与质量验收

运行环境要求：**Node.js >= 20**（仓库根目录已配置 `.node-version` 为 `22`）。

```bash
# 1. 安装依赖
npm install

# 2. 启动本地热更新预览
npm run dev

# 3. 生产构建（生成静态 HTML、sitemap.xml、rss.xml、robots.txt、_headers 与 Pagefind 索引）
npm run build

# 4. 本地预览生产构建产物（默认 http://127.0.0.1:4173/）
npm run preview
```

### 自动化验证与审计命令

```bash
# 核心计算器与本地导入校验单元测试
npm run test:unit

# 全站 SEO / 元信息 / 术语与实体隐私审计（零 P0/P1 阻断）
npm run audit:seo

# V6.0 上线前搜索引擎基础设施与内链/锚点审计
npm run audit:prelaunch

# Pagefind 中文检索与 13 分类过滤实测
npm run test:pagefind

# Playwright 10 视口响应式 + 8 项核心交互实测
npm run test:browser

# 一键运行完整测试矩阵（单元测试 + SEO 审计 + Pagefind + 浏览器 E2E）
npm run verify

# IndexNow 安全试跑（仅输出待推送规范 URL 清单，不发送真实网络请求）
npm run indexnow:dry-run

# 仅在需要临时锁定测试/预发布环境时使用（生成 noindex 与 Disallow: /）
INDEXABLE=false npm run build
```

---

## 五、生产索引与部署上线

### 1. 默认生产索引策略（`indexable: true`）

- 全站通过 `process.env.INDEXABLE !== 'false'` 控制索引开关，默认即面向公网搜索引擎开放索引：
  - `robots.txt` 输出 `User-agent: *`、`Allow: /` 与 `Sitemap: https://jichangn.homes/sitemap.xml`。
  - 公开内容页默认输出 `<meta name="robots" content="index, follow">` 与 `rel="canonical"`；`404.html` 与 `/search/` 固定输出 `noindex, nofollow` 并从 `sitemap.xml` 排除。
  - `docs/public/_headers` 已配置 `X-Frame-Options: SAMEORIGIN`、`X-Content-Type-Options: nosniff`、`Permissions-Policy` 与分级缓存（`/robots.txt` 300s、`/sitemap.xml` & `/rss.xml` `max-age=0`、`/assets/*` `immutable`），**绝不包含 `X-Robots-Tag: noindex`**。

### 2. Cloudflare Pages 零配置部署

1. 在 Cloudflare Dashboard 进入 **Workers & Pages → Create → Pages → Connect to Git**，授权并选择仓库 `aiaiai98698-sudo/jichangn.homes`。
2. 确认构建配置：
   - **Production branch**：`main`
   - **Build command**：`npm run build`
   - **Build output directory**：`docs/.vitepress/dist`
   - **Node.js 版本**：仓库内置 `.node-version`（`22`）与 `"engines": { "node": ">=20" }`，Cloudflare Pages 会自动选用 Node 22 构建，无需额外设置环境变量。
3. 部署完成后，在 **Custom domains** 绑定 `jichangn.homes`（如启用 `www.jichangn.homes`，建议 301 重定向至根域名）。

### 3. Apache 静态部署

若部署至自建 Apache 服务器，可直接将 `npm run build` 生成的 `docs/.vitepress/dist/` 作为站点根目录，并配合以下配置文件：

- VirtualHost 示例：[deployment/apache/jichangn.homes.vhost.conf](deployment/apache/jichangn.homes.vhost.conf)
- 重写与缓存规则：[deployment/apache/.htaccess](deployment/apache/.htaccess)（已实现单跳目录尾斜杠重写、Pagefind MIME 与真实 HTTP 404 状态返回）

### 4. 上线后搜索引擎接入与核验

公网域名就绪后，按 [reports/search-platform-setup.md](reports/search-platform-setup.md) 执行上线核验：

1. 使用 `curl -I https://jichangn.homes/`、`curl -s https://jichangn.homes/robots.txt`、`curl -s https://jichangn.homes/sitemap.xml | head` 检查状态码与头信息无误。
2. 在 Google Search Console 与 Bing Webmaster Tools 提交 `https://jichangn.homes/sitemap.xml`。
3. 核对并托管 IndexNow Key 文件后，先跑 `npm run indexnow:dry-run` 确认 URL 列表，再提交 IndexNow 通知加速抓取。

---

## 六、隐私边界、编辑原则与联系方式

- **本地工作台隐私**：`/workspace/` 所有订阅记录、备注与费用信息仅存储于用户浏览器 `localStorage`，不收集真实节点密码与私人订阅链接，无任何上传或第三方追踪上报。
- **商业披露与独立性**：商业推广入口统一使用 `target="_blank" rel="nofollow sponsored noopener"` 并在页面显式披露；商业推荐顺序与客观参数表、历史测试数据严格分离，不自动篡改固定套餐或排序。
- **品牌联系 / 纠错入口**：Telegram [@XXFF555333](https://t.me/XXFF555333)
