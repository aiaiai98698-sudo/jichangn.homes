# 机场鸟交付与运维交接说明（HANDOFF）

## 1. 当前交付物与授权状态
- **构建产物**：`docs/.vitepress/dist/`（93 个静态 HTML 页面、Pagefind 中文检索分片、24 张无损原图 + WebP 证据图、飞鸟 SVG 与 OG 图）。
- **索引状态**：当前按 V34.0 处于开发默认态 `indexable: false`（`noindex, nofollow` + `robots.txt` `Disallow: /`）。
- **生产部署与 Git 授权状态**：**未授权（BLOCKED BY USER AUTHORIZATION）**。严格遵守 V34.0 第 01/36/42 节要求，未执行任何 `git init` / `commit` / `push`、Apache/Cloudflare 正式生产发布、DNS 修改、Google/Bing 站长提交或 IndexNow 外发提交。

## 2. 上线切换步骤（需用户明确授权后由运维执行）
1. **生产可收录构建**：
   ```bash
   INDEXABLE=true npm run build
   ```
   将自动把全站公开页切换为 `index, follow`，`robots.txt` 输出 `Allow: /` 与 `Sitemap: https://jichangn.homes/sitemap.xml`（`/search/` 与 `404.html` 保持 `noindex, nofollow`）。
2. **Apache 主部署**：
   - 将 `docs/.vitepress/dist/` 上传至服务器 `DocumentRoot`，启用 `deployment/apache/.htaccess`（已配置 HTTPS 规范跳转、`cleanUrls`、HTTP 404 状态与 Pagefind MIME/压缩）。
3. **Cloudflare Pages 备用部署**：
   - 构建命令 `npm run build`（生产收录请在 Pages 环境变量设置 `INDEXABLE=true`），输出目录 `docs/.vitepress/dist`，仓库 `.node-version` 已锁定 Node `22`。
4. **站长验证与 IndexNow**：
   - 如需接入 GSC / Bing / 百度 / 神马，在构建环境变量配置 `SITE_VERIFY_GOOGLE` 等对应令牌后重跑 `INDEXABLE=true npm run build`。
   - 核实生产生效后再用有效 `INDEXNOW_KEY` 执行提交（当前默认仅 `--dry-run`）。

## 3. 待人工复核与外网核验清单
- 「可信云」2026-08-11 截图底部完整日期需发布前对照原始记录复核。
- 34 家品牌的实时在售价格、优惠码（如 `AMM`）有效期、官网入口可达性与书面退款政策需外网下单核验。
- 24 张测速与解锁截图当前标注为 `待发布前复核`，正式公开商业排名或宣传前请由编辑核定最终审核状态。
