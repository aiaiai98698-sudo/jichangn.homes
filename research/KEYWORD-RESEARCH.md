# 关键词研究与规范 URL 归属（KEYWORD-RESEARCH）

所有 2748 组原始候选关键词与机场鸟专属订阅管理/流量计算长尾词均存储在 `data/keywords.json`，其中实际搜索量与关键词难度统一设为 `null`（不虚构未查询的第三方数值）。

## 核心主题集群与规范 URL 映射
- **核心流量集群**：`机场推荐` → `/recommend/`；`机场排行榜` → `/ranking/`；`机场评测` → `/brands/`
- **机场鸟专属长尾集群**：`机场订阅管理` / `续费日期记录` → `/workspace/`；`机场流量计算器` / `日均流量` → `/traffic/calculator/`；`机场一个月多少GB够用` → `/traffic/budget/`；`机场流量倍率` → `/traffic/multiplier/`；`多设备流量` → `/traffic/multi-device/`；`一次性流量套餐` → `/pricing/one-time/`；`机场续费前检查` → `/journey/renewal/`
- **旗舰品牌精准词**：`光速云评测 / 七档套餐 / AMM优惠码` → `/brands/guangsuyun/`（合并档案、价格、实测图与 FAQ，不拆多页造成内耗）
- **其余 33 家品牌词**：统一收敛至各自 `/brands/{slug}/`
- **客户端与网络词**：`/clients/`、6 大平台 `/clients/{platform}/`、`/connect/`、`/network/`、`/observe/`、`/diagnostics/`、`/backup/`
- **AI 与免费资源集群**：`/ai/`、`/ai/network-guide/`、`/ai/short-drama/`、`/ai/short-drama/cost/`、`/resources/`
