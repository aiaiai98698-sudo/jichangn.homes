# 本地工作台与全站隐私审计报告（PRIVACY-AUDIT）

## 检查项与核验结果

| 审计条目 | 状态 | 证据位置 | 说明 |
|---|---|---|---|
| 用户订阅数据是否被上传至服务器或第三方分析 | PASS | `SubscriptionWorkspace.vue` | 仅读写浏览器 `localStorage`，无任何外发网络请求或分析上报 |
| 个人工作台内容是否进入静态构建或 Pagefind | PASS | `docs/workspace/index.md`、`SubscriptionWorkspace.vue` | 工作台交互容器标注 `data-pagefind-ignore="all"`，`/search/` 与 `404` 均不入索引 |
| JSON 导入是否具备体积、结构校验与 XSS 防护 | PASS | `calculators.ts` (`validateImportedSubscriptions`) | 限制 `<= 512KB`、最多 200 条、校验日期与非负数值、过滤 `<` `>`、绝不执行代码 |
| 导出 JSON 是否排除真实订阅 URL 与节点密码 | PASS | `SubscriptionWorkspace.vue` (`exportJson`) | 表单字段仅含品牌、套餐、金额、周期、额度与一般备注 |
| 工作台是否被品牌数据库更新自动覆盖 | PASS | `SubscriptionWorkspace.vue` | 仅在用户主动下拉选择预填时填充表单，从不覆盖已有 `localStorage` |
| 网页关闭后是否虚假承诺后台监控或推送提醒 | PASS | `SubscriptionWorkspace.vue`、`docs/privacy/index.md` | 明确声明网页关闭不监控、不发送推送，需自行导出 `.ics` 至个人日历 |
| 源码、脚本、数据或报告中是否存在本机绝对路径泄露 | PASS | `scripts/audit-site.mjs` | 本机用户目录绝对路径正则扫描命中数为 `0` |
