<script setup lang="ts">
import identity from '../../../../PROJECT_IDENTITY.json';
</script>

<template>
  <section class="ff-hero">
    <div class="ff-container ff-hero-grid">
      <div class="ff-hero-copy">
        <div class="ff-hero-pills">
          <span class="ff-badge ff-badge--primary">{{ identity.brandNameZh }}</span>
          <span class="ff-badge ff-badge--soft">{{ identity.tagline }}</span>
        </div>
        <h1>机场推荐与网络订阅指南：品牌评测、套餐价格及使用教程</h1>
        <p class="ff-hero-lead">
          从选择机场到日常使用，了解品牌套餐、客户端、网络线路、流量管理及常见故障，让每一步网络决策都有清晰依据。
        </p>
        <div class="ff-hero-actions">
          <a href="/recommend/" class="ff-btn ff-btn--primary">浏览机场推荐与 34 家档案</a>
          <a href="/workspace/" class="ff-btn ff-btn--secondary">打开我的订阅工作台</a>
        </div>
        <div class="ff-hero-stats">
          <div class="ff-stat-chip">
            <strong>34 家</strong>
            <span>品牌实录与深评</span>
          </div>
          <div class="ff-stat-chip">
            <strong>231 条</strong>
            <span>原始价格行入库</span>
          </div>
          <div class="ff-stat-chip">
            <strong>28 款</strong>
            <span>全平台代理客户端</span>
          </div>
          <div class="ff-stat-chip">
            <strong>24 张</strong>
            <span>保留时间戳实测图</span>
          </div>
        </div>
      </div>

      <div class="ff-hero-visual" aria-hidden="true">
        <svg viewBox="0 0 540 420" width="540" height="420" class="ff-bird-svg">
          <defs>
            <linearGradient id="hero-sky" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#DCEFEB" stop-opacity="0.7" />
              <stop offset="100%" stop-color="#F0F7F3" stop-opacity="0.95" />
            </linearGradient>
            <linearGradient id="hero-wing-main" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#196F65" />
              <stop offset="55%" stop-color="#358C7E" />
              <stop offset="100%" stop-color="#78B9A5" />
            </linearGradient>
            <linearGradient id="hero-wing-upper" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#E7A86F" />
              <stop offset="100%" stop-color="#F1C59A" />
            </linearGradient>
          </defs>

          <!-- Soft cloud layers -->
          <rect x="28" y="24" width="484" height="372" rx="34" fill="url(#hero-sky)" stroke="#DFEAE4" stroke-width="1.5" />
          <ellipse cx="145" cy="115" rx="95" ry="34" fill="#FFFFFF" opacity="0.65" class="ff-cloud-a" />
          <ellipse cx="405" cy="310" rx="108" ry="38" fill="#FFFFFF" opacity="0.72" class="ff-cloud-b" />

          <!-- Subtle decorative flight paths (pure visual motif, not live nodes) -->
          <path d="M55 305 C 145 292, 235 235, 335 170 C 400 128, 455 110, 495 104" fill="none" stroke="#78B9A5" stroke-width="2.2" stroke-dasharray="6 8" opacity="0.6" />
          <path d="M72 340 C 185 330, 290 278, 415 210" fill="none" stroke="#196F65" stroke-width="1.6" opacity="0.28" />
          <circle cx="118" cy="292" r="4.5" fill="#78B9A5" opacity="0.7" />
          <circle cx="242" cy="228" r="5" fill="#196F65" opacity="0.6" />
          <circle cx="430" cy="120" r="4.5" fill="#E7A86F" opacity="0.85" />

          <!-- Original geometric flying bird -->
          <g class="ff-bird-float">
            <path d="M132 256 C 205 225, 275 162, 342 74 C 325 152, 365 186, 444 134 C 392 204, 334 256, 245 292 C 194 313, 152 292, 132 256 Z" fill="url(#hero-wing-main)" />
            <path d="M174 198 C 232 158, 289 108, 364 46 C 351 102, 378 126, 430 112 C 369 156, 303 200, 224 222 C 191 231, 167 215, 174 198 Z" fill="url(#hero-wing-upper)" opacity="0.92" />
            <path d="M116 308 C 208 318, 315 288, 448 202" fill="none" stroke="#196F65" stroke-width="3.2" stroke-linecap="round" opacity="0.48" />
            <circle cx="395" cy="126" r="6" fill="#FFFFFF" opacity="0.9" />
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ff-hero {
  padding: 40px 0 36px;
  background: radial-gradient(circle at 85% 15%, rgba(220, 239, 235, 0.6), transparent 52%), var(--ff-bg);
  border-bottom: 1px solid var(--ff-border);
}

.ff-hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 36px;
  align-items: center;
}

@media (max-width: 960px) {
  .ff-hero-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

.ff-hero-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.ff-hero-copy h1 {
  font-size: clamp(1.72rem, 3.3vw, 2.55rem);
  line-height: 1.24;
  font-weight: 800;
  color: var(--ff-text);
  margin: 0 0 14px;
}

.ff-hero-lead {
  font-size: 16px;
  line-height: 1.75;
  color: var(--ff-text-muted);
  margin: 0 0 22px;
  max-width: 600px;
}

.ff-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
}

.ff-hero-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

@media (max-width: 640px) {
  .ff-hero-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.ff-stat-chip {
  background: var(--ff-surface);
  border: 1px solid var(--ff-border);
  border-radius: 12px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ff-stat-chip strong {
  font-size: 17px;
  color: var(--ff-primary);
}

.ff-stat-chip span {
  font-size: 12px;
  color: var(--ff-text-muted);
}

.ff-hero-visual {
  display: flex;
  justify-content: center;
}

.ff-bird-svg {
  width: 100%;
  max-width: 500px;
  height: auto;
}

.ff-bird-float {
  animation: ff-float 6.5s ease-in-out infinite;
  transform-origin: center;
}

.ff-cloud-a {
  animation: ff-drift 9s ease-in-out infinite;
}

.ff-cloud-b {
  animation: ff-drift 11s ease-in-out infinite reverse;
}

@keyframes ff-float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-7px);
  }
}

@keyframes ff-drift {
  0%, 100% {
    transform: translateX(0px);
  }
  50% {
    transform: translateX(8px);
  }
}

@media (max-width: 640px) {
  .ff-bird-svg {
    max-height: 230px;
  }
  .ff-cloud-a,
  .ff-cloud-b {
    animation: none;
  }
}
</style>
