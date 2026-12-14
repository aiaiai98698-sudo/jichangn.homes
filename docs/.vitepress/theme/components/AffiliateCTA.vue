<script setup lang="ts">
const props = defineProps<{
  brandName: string;
  url: string;
  couponCode?: string | null;
  buttonLabel?: string;
  compact?: boolean;
}>();
</script>

<template>
  <div class="ff-cta-wrap" :class="{ 'is-compact': compact }">
    <div class="ff-cta-row">
      <a
        v-if="url"
        :href="url"
        target="_blank"
        rel="nofollow sponsored noopener"
        class="ff-btn ff-btn--primary"
        :class="{ 'ff-btn--sm': compact }"
      >
        {{ buttonLabel || `前往 ${brandName} 登记入口` }}
      </a>
      <span v-if="couponCode" class="ff-badge ff-badge--warm">
        优惠码：{{ couponCode }}（以购买页为准）
      </span>
    </div>
    <p class="ff-disclosure-note">
      含推广链接，通过链接注册可能为本站带来佣金；本站不冒充品牌官方，也不承诺退款、稳定性或解锁保证。
    </p>
  </div>
</template>

<style scoped>
.ff-cta-wrap {
  margin: 14px 0;
}

.ff-cta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.ff-cta-wrap.is-compact .ff-disclosure-note {
  font-size: 12px;
  padding: 6px 10px;
}
</style>
