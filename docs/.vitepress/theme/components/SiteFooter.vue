<script setup lang="ts">
import identity from '../../../../PROJECT_IDENTITY.json';
</script>

<template>
  <footer class="ff-footer" data-pagefind-ignore="all">
    <div class="ff-container">
      <div class="ff-footer-grid">
        <div class="ff-footer-brand">
          <a href="/" class="ff-footer-logo-wrap" aria-label="机场鸟首页">
            <img src="/brand/logo.svg" alt="机场鸟" width="180" height="43" />
          </a>
          <p class="ff-footer-slogan">{{ identity.tagline }}</p>
          <p class="ff-footer-desc">
            {{ identity.positioning }}涵盖机场选型、品牌深度评测、套餐价格对比、本地订阅管理工作台、流量预算研究、客户端兼容及故障诊断。
          </p>
          <div class="ff-footer-contact">
            <span class="ff-badge ff-badge--soft">Telegram：{{ identity.telegramHandle }}</span>
            <a
              :href="identity.telegramUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="ff-footer-tg-link"
            >
              联系站长
            </a>
          </div>
        </div>

        <div class="ff-footer-col">
          <h3>核心导航</h3>
          <ul>
            <li><a href="/recommend/">机场推荐</a></li>
            <li><a href="/journey/">订阅指南</a></li>
            <li><a href="/brands/">品牌评测</a></li>
            <li><a href="/traffic/">流量研究</a></li>
            <li><a href="/clients/">客户端</a></li>
            <li><a href="/knowledge/">网络百科</a></li>
            <li><a href="/ai/">AI与资源</a></li>
            <li><a href="/workspace/">我的订阅</a></li>
          </ul>
        </div>

        <div class="ff-footer-col">
          <h3>方法与合规</h3>
          <ul>
            <li><a href="/methodology/">研究方法</a></li>
            <li><a href="/observe/">事实证据</a></li>
            <li><a href="/editorial-policy/">编辑原则</a></li>
            <li><a href="/disclosure/">商业推广说明</a></li>
            <li><a href="/intel/">网络风险</a></li>
            <li><a href="/corrections/">内容纠错</a></li>
            <li><a href="/contact/">联系方式</a></li>
          </ul>
        </div>
      </div>

      <div class="ff-footer-bottom">
        <p class="ff-copyright">© 2026 {{ identity.brandNameZh }}（{{ identity.hostname }}）· 独立网络科技研究与订阅生活指南</p>
        <nav class="ff-footer-legal" aria-label="站点政策与导航">
          <a href="/about/">关于我们</a>
          <span aria-hidden="true">｜</span>
          <a href="/privacy/">隐私政策</a>
          <span aria-hidden="true">｜</span>
          <a href="/terms/">服务条款</a>
          <span aria-hidden="true">｜</span>
          <a href="/disclaimer/">免责声明</a>
          <span aria-hidden="true">｜</span>
          <a href="/corrections/">内容纠错</a>
          <span aria-hidden="true">｜</span>
          <a href="/changelog/">更新记录</a>
          <span aria-hidden="true">｜</span>
          <a href="/sitemap/">Sitemap</a>
        </nav>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ff-footer {
  margin-top: 64px;
  padding: 52px 0 32px;
  background: var(--ff-soft-green);
  border-top: 1px solid var(--ff-border);
}

.ff-footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 36px;
}

@media (max-width: 820px) {
  .ff-footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}

.ff-footer-logo-wrap {
  display: inline-block;
  margin-bottom: 10px;
}

.ff-footer-slogan {
  font-size: 16px;
  font-weight: 700;
  color: var(--ff-primary);
  margin: 0 0 8px;
}

.ff-footer-desc {
  font-size: 13.5px;
  color: var(--ff-text-muted);
  margin: 0 0 14px;
  max-width: 440px;
}

.ff-footer-contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.ff-footer-tg-link {
  font-size: 13px;
  font-weight: 600;
  text-decoration: underline;
}

.ff-footer-col h3 {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--ff-text);
  margin: 0 0 14px;
}

.ff-footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 14px;
}

@media (max-width: 420px) {
  .ff-footer-col ul {
    grid-template-columns: 1fr;
  }
}

.ff-footer-col a {
  font-size: 13.5px;
  color: var(--ff-text-muted);
}

.ff-footer-col a:hover {
  color: var(--ff-primary);
}

.ff-footer-bottom {
  margin-top: 36px;
  padding-top: 20px;
  border-top: 1px solid var(--ff-border);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  color: var(--ff-text-muted);
}

.ff-copyright {
  margin: 0;
}

.ff-footer-legal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
}

.ff-footer-legal a {
  color: var(--ff-text-muted);
}

.ff-footer-legal a:hover {
  color: var(--ff-primary);
}
</style>
