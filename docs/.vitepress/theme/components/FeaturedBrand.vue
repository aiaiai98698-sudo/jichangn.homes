<script setup lang="ts">
import brands from '../../../../data/brands.json';
import plansData from '../../../../data/plans.json';
import AffiliateCTA from './AffiliateCTA.vue';

const flagship = brands.find((b) => b.brandId === 'guangsuyun')!;
const fixedThreePlans = [
  plansData.plans.find((p) => p.planId === 'guangsuyun-speed')!,
  plansData.plans.find((p) => p.planId === 'guangsuyun-light-yearly')!,
  plansData.plans.find((p) => p.planId === 'guangsuyun-snooker-147')!,
];

const cycleLabels: Record<string, string> = {
  monthly: '月付',
  yearly: '年付',
  one_time: '一次性',
};
</script>

<template>
  <div class="ff-featured-brand ff-card">
    <div class="ff-featured-head">
      <div>
        <div class="ff-featured-badges">
          <span class="ff-badge ff-badge--warm">第一商业主推 · 固定展示位</span>
          <span class="ff-badge ff-badge--soft">2020 年起运营（资料记载）</span>
          <span class="ff-badge ff-badge--primary">新人优惠码：AMM</span>
        </div>
        <h3>{{ flagship.name }}｜多计费周期代表套餐与实测证据</h3>
        <p class="ff-featured-sub">
          资料记载采用 IEPL 专线与企业级内网专线（部分套餐标注 IPLC），支持 VLESS 协议，提供自研客户端及 Clash / Shadowrocket 第三方订阅。首页按「月付 → 年付 → 一次性」固定展示三档代表套餐，完整七档请查阅深度评测页。
        </p>
      </div>
      <div class="ff-featured-links">
        <a href="/brands/guangsuyun/" class="ff-btn ff-btn--secondary">阅读七档深度评测</a>
      </div>
    </div>

    <div class="ff-fixed-three-grid">
      <div v-for="plan in fixedThreePlans" :key="plan.planId" class="ff-plan-tile">
        <div class="ff-plan-top">
          <span class="ff-badge ff-badge--primary">{{ cycleLabels[plan.billingCycle] }}</span>
          <strong>{{ plan.name }}</strong>
        </div>
        <div class="ff-plan-price">
          <span class="ff-price-num">{{ plan.price }}</span>
          <span class="ff-price-unit">元 / {{ plan.billingCycle === 'monthly' ? '月' : plan.billingCycle === 'yearly' ? '年' : '次' }}</span>
        </div>
        <div class="ff-plan-traffic">
          {{ plan.trafficAmount }}{{ plan.trafficUnit }}{{ plan.trafficCycle === 'monthly_reset' ? '/月' : ' 总流量（一次性）' }}
        </div>
        <p v-if="plan.equivalentMonthlyPrice" class="ff-plan-note">
          年付 99 元折合 {{ plan.equivalentMonthlyPrice }} 元/月（非实际月付售价；原资料注明不打折）
        </p>
        <p v-else class="ff-plan-note">
          {{ plan.billingCycle === 'one_time' ? '247GB 为总流量且不按月重置；原资料注明不打折。' : '极速版支持半年9折/年付8折等周期折扣（以官网为准）。' }}
        </p>
      </div>
    </div>

    <AffiliateCTA
      :brand-name="flagship.name"
      :url="flagship.affiliateUrl"
      :coupon-code="flagship.couponCode"
      button-label="前往光速云注册入口"
    />
  </div>
</template>

<style scoped>
.ff-featured-brand {
  border-color: #BDD8CF;
  background: linear-gradient(135deg, #FFFFFF 0%, #F4FAF7 100%);
}

.ff-featured-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 18px;
}

.ff-featured-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.ff-featured-head h3 {
  margin: 0 0 8px;
  font-size: 1.35rem;
  color: var(--ff-text);
}

.ff-featured-sub {
  margin: 0;
  font-size: 14.5px;
  color: var(--ff-text-muted);
  max-width: 780px;
}

.ff-fixed-three-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 14px;
}

@media (max-width: 820px) {
  .ff-fixed-three-grid {
    grid-template-columns: 1fr;
  }
}

.ff-plan-tile {
  background: var(--ff-surface);
  border: 1px solid var(--ff-border);
  border-radius: 14px;
  padding: 16px;
}

.ff-plan-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.ff-plan-price {
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-bottom: 4px;
}

.ff-price-num {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--ff-primary);
}

.ff-price-unit {
  font-size: 13.5px;
  color: var(--ff-text-muted);
}

.ff-plan-traffic {
  font-size: 15px;
  font-weight: 700;
  color: var(--ff-text);
  margin-bottom: 6px;
}

.ff-plan-note {
  margin: 0;
  font-size: 12.5px;
  color: var(--ff-text-muted);
  line-height: 1.5;
}
</style>
