<script setup lang="ts">
import { ref, onMounted } from 'vue';

const stages = [
  { step: 1, title: '认识机场', href: '/journey/getting-started/', desc: '理解机场与 VPN/客户端的区别、月付/年付/一次性计费规则，以及购买前核对清单。' },
  { step: 2, title: '选择机场', href: '/journey/choosing/', desc: '区分低预算、大流量、多设备、轻量与 AI 办公需求，学会用同口径比较套餐。' },
  { step: 3, title: '设备准备', href: '/journey/device-setup/', desc: '按 Windows/macOS/Android/iOS/Linux/OpenWrt 选择官方客户端，核对系统架构与权限。' },
  { step: 4, title: '日常使用', href: '/journey/daily-use/', desc: '掌握订阅更新、流量倍率、系统代理 vs TUN 模式、DNS 与分流规则。' },
  { step: 5, title: '使用管理', href: '/journey/management/', desc: '计算剩余可用天数与日均预算，在本地订阅工作台记录到期时间与多设备流量。' },
  { step: 6, title: '故障与维护', href: '/journey/troubleshooting/', desc: '遇到节点超时、订阅失败、DNS 异常或流量异常消耗时按低风险流程逐项排查。' },
  { step: 7, title: '续费与调整', href: '/journey/renewal/', desc: '执行续费前核对清单、评估月付/年付长期成本、剩余流量处理与品牌迁移风险。' },
];

const completed = ref<Record<number, boolean>>({});

onMounted(() => {
  try {
    const raw = localStorage.getItem('jcn_journey_progress_v1');
    if (raw) completed.value = JSON.parse(raw);
  } catch {
    // ignore
  }
});

function toggleStage(step: number) {
  completed.value[step] = !completed.value[step];
  try {
    localStorage.setItem('jcn_journey_progress_v1', JSON.stringify(completed.value));
  } catch {
    // ignore
  }
}
</script>

<template>
  <div class="ff-journey-wrap">
    <p class="ff-journey-note">
      提示：各阶段可自由跳转阅读；下方勾选仅用于个人本地浏览器记录阅读进度，不代表已完成设备或网络状态自动检测。
    </p>
    <div class="ff-journey-grid">
      <div v-for="s in stages" :key="s.step" class="ff-card ff-journey-card">
        <div class="ff-j-head">
          <span class="ff-badge ff-badge--primary">第 {{ s.step }} 阶段</span>
          <label class="ff-j-check">
            <input type="checkbox" :checked="Boolean(completed[s.step])" @change="toggleStage(s.step)" />
            <span>{{ completed[s.step] ? '已阅读' : '标记已读' }}</span>
          </label>
        </div>
        <h3><a :href="s.href">{{ s.title }}</a></h3>
        <p>{{ s.desc }}</p>
        <a :href="s.href" class="ff-j-more">进入专题 →</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ff-journey-wrap {
  margin: 20px 0;
}

.ff-journey-note {
  font-size: 13px;
  color: var(--ff-text-muted);
  background: var(--ff-soft-green);
  padding: 10px 14px;
  border-radius: 10px;
  margin-bottom: 16px;
}

.ff-journey-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}

.ff-journey-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ff-j-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.ff-j-check {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  color: var(--ff-text-muted);
  cursor: pointer;
}

.ff-journey-card h3 {
  margin: 4px 0 0;
  font-size: 1.12rem;
}

.ff-journey-card p {
  margin: 0;
  font-size: 13.5px;
  color: var(--ff-text-muted);
  flex: 1;
}

.ff-j-more {
  font-size: 13.5px;
  font-weight: 600;
}
</style>
