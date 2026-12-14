# 机场鸟（jichangn.homes）上线前搜索引擎接入与人工上线操作清单（V6.0）

> 本清单仅记录**技术已就绪接口**与**必须由站长本人在获得部署权限后手工执行的步骤**。严格遵循不编造验证码、不冒充未上线收录结果原则；所有平台当前状态均为 **未部署待验证（NOT_RUN / 未配置）**。

---

## 一、正式生产部署前必须确认的环境与托管配置

1. **首选部署方案 A · Apache 静态托管（推荐主配置）**：
   - 将本地已构建完整的静态目录 `docs/.vitepress/dist/` 上传至服务器目录（对应配置见 `deployment/apache/jichangn.homes.vhost.conf` 中的 `DocumentRoot "/var/www/jichangn.homes/docs/.vitepress/dist"`）。
   - 确认站点启用 Apache `mod_rewrite`、`mod_headers`、`mod_mime`、`mod_deflate`，并在虚拟主机中开启 `AllowOverride All` 以使 `.htaccess` 生效。
   - **上线后实机抽检命令**（上线后请在您自己终端执行）：
     ```bash
     curl -I https://jichangn.homes/
     curl -I http://www.jichangn.homes/recommend
     curl -I https://jichangn.homes/robots.txt
     curl -I https://jichangn.homes/sitemap.xml
     curl -I https://jichangn.homes/non-existent-probe-404/
     ```
     核实预期结果：主域返回 `200 text/html`、`www/http` 单跳 `301` 归并至 `https://jichangn.homes/`、`robots.txt` 返回 `Allow: /` + `Sitemap`、`sitemap.xml` 返回 `application/xml`（非 HTML 首页）、不存在路径返回真实 `404`。

2. **备用部署方案 B · Cloudflare Pages**：
   - 构建命令：`npm run build`
   - 输出目录：`docs/.vitepress/dist`
   - 仓库根目录已备 `.node-version`（`22`）及 `package.json` `"engines": { "node": ">=20" }`，且 `docs/public/_headers` 不包含 `X-Robots-Tag: noindex`。
   - 如需先推上私有测试分支预览且不想被搜索引擎抓取，请在 Cloudflare Pages Preview 环境变量中单独配置 **`INDEXABLE=false`**。

---

## 二、站长平台所有权验证预设环境变量（零占位符设计）

`docs/.vitepress/config.ts` 已内置 `buildWebmasterVerifyHead()`，构建期自动从以下环境变量读取原始验证值并写入所有页面 `<head>`（未设置时不输出任何假占位符）：

| 搜索引擎平台 | 对应环境变量名 | HTML `<meta name>` | 当前仓库配置状态 |
|---|---|---|---|
| **Google Search Console** | `SITE_VERIFY_GOOGLE` | `google-site-verification` | 未配置（待站长提供真实验证码） |
| **Bing Webmaster Tools** | `SITE_VERIFY_BING` | `msvalidate.01` | 未配置（待站长提供真实验证码） |
| **百度搜索资源平台** | `SITE_VERIFY_BAIDU` | `baidu-site-verification` | 未配置（待站长提供真实验证码或改用文件验证） |
| **神马站长平台** | `SITE_VERIFY_SHENMA` | `shenma-site-verification` | 未配置（待站长确认平台当下实际支持的验证方式后再填） |

> 注：也可在部署目录根路径 `docs/public/` 直接放置平台要求的验证 `.html` 或 `.txt` 文件后重新 `npm run build`（或直接采用 Cloudflare DNS `TXT` 验证，无需改动构建代码）。

---

## 三、各平台人工验证与提交操作步骤

### 1. Google Search Console（`https://search.google.com/search-console`）
- **当前状态**：`NOT_RUN`（待上线与所有权验证）
- **操作步骤**：
  1. 添加域名资源（Domain property：`jichangn.homes`）或网址前缀资源（`https://jichangn.homes/`）。
  2. 选择 DNS `TXT` 记录验证，或复制 `content` 验证字符串填入 `SITE_VERIFY_GOOGLE` 并重新执行 `npm run build` 部署。
  3. 验证通过后进入左侧 **站点地图（Sitemaps）**，提交：`sitemap.xml`（完整地址 `https://jichangn.homes/sitemap.xml`）。
  4. 注意：**不要用不适用于普通文章网站的特定结构化接口强制批量推送链接，亦不假定 IndexNow 会通知 Google。**

### 2. Bing Webmaster Tools & IndexNow（`https://www.bing.com/webmasters`）
- **当前状态**：`NOT_RUN`（已备安全 `--dry-run` 脚本，禁止未授权外发）
- **操作步骤**：
  1. 添加站点 `https://jichangn.homes/`（可通过已验证的 GSC 导入，或将验证码填入 `SITE_VERIFY_BING` 重新构建上线后验证）。
  2. 在 **站点地图** 提交：`https://jichangn.homes/sitemap.xml`。
  3. 如需启用 IndexNow 增量通知：
     - 生成随机 32 位十六进制 `INDEXNOW_KEY`（如 `openssl rand -hex 16`），创建同名公钥验证文件 `docs/public/<KEY>.txt`（文件内容仅写该 Key 字符串），重建并上线确认 `https://jichangn.homes/<KEY>.txt` 返回 HTTP `200`。
     - 上线验证全部通过且明确授权后，先执行演练再按增量变更提交：
       ```bash
       # 演练检查全站队列
       npm run indexnow:dry-run
       # 针对新增/修改页面实提交（示例）
       INDEXNOW_KEY="<真实KEY>" node scripts/indexnow.mjs --url https://jichangn.homes/brands/guangsuyun/ --submit
       ```

### 3. 百度搜索资源平台（`https://ziyuan.baidu.com/`）
- **当前状态**：`NOT_RUN`（待上线域名审核与主体配置）
- **操作步骤**：
  1. 确认站点满足百度接入前提后，登录平台添加 `https://jichangn.homes`。
  2. 通过文件验证、HTML 标签（`SITE_VERIFY_BAIDU`）或 CNAME 方式完成归属校验。
  3. 按账号实际开放的 Sitemap 或资源提交入口提交 `https://jichangn.homes/sitemap.xml`。

### 4. 神马站长平台 / UC / 夸克生态
- **当前状态**：`NOT_RUN`（待人工核对当前官方开放接入入口）
- **说明**：`config.ts` 已预留 `SITE_VERIFY_SHENMA` 钩子，但仅当平台控制台当下确实发放 `shenma-site-verification` 元标签时才使用；不自行编造或预设 UC/夸克必定自动收录。
