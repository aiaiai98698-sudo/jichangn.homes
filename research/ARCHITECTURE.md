# 机场鸟信息架构（ARCHITECTURE）

## 八大一级导航
1. **机场推荐** (`/recommend/`)：综合分类发现、客观排行榜 (`/ranking/`)、优惠入口 (`/offers/`)、备用网络 (`/backup/`)
2. **订阅指南** (`/journey/`)：认识机场、选型、设备准备、日常使用、使用管理、故障维护、续费调整 7 个独立子路由
3. **品牌评测** (`/brands/`)：34 家品牌独立规范路由 `/brands/{slug}/`，含光速云 S 级深评与品牌比较工具 (`/compare/`)
4. **流量与价格** (`/traffic/`)：流量计算器 (`/traffic/calculator/`)、月度预算、倍率解析、多设备、231 条价格库 (`/pricing/`)、历史价格、一次性流量研究
5. **客户端** (`/clients/`)：28 款软件矩阵 + 6 大平台子页 (`/clients/windows/` 等) + 连接准备 (`/connect/`)
6. **网络百科** (`/knowledge/`)：线路协议 (`/network/`)、性能观测 (`/observe/`)、故障诊断 (`/diagnostics/`)、风险情报 (`/intel/`)、教程 (`/guides/`)、场景 (`/scenarios/`)
7. **AI 与资源** (`/ai/`)：45 款 AI 工具、AI 网络边界 (`/ai/network-guide/`)、AI 短剧专题 (`/ai/short-drama/` + `/workflow/` + `/cost/` + `/rights/`)、48 份免费资源 (`/resources/`)
8. **我的订阅** (`/workspace/`)：纯浏览器 `localStorage` 本地订阅记录与 `.ics` 日历导出

## 信任与基础设施路由
`/about/`、`/methodology/`、`/editorial-policy/`、`/disclosure/`、`/privacy/`、`/terms/`、`/disclaimer/`、`/corrections/`、`/changelog/`、`/contact/`、`/sitemap/`、`/search/`（恒定 `noindex`）、`/404.html`（恒定 `noindex`）。
