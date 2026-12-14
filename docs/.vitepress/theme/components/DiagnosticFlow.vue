<script setup lang="ts">
import { ref, computed } from 'vue';

interface SymptomCase {
  id: string;
  title: string;
  causes: string[];
  steps: string[];
  rollback: string;
  contactVendorWhen: string;
}

const cases: SymptomCase[] = [
  {
    id: 'timeout',
    title: '节点超时 / 全部延迟显示 -1 或 Timeout',
    causes: ['本地系统时间误差超过 90 秒（影响 TLS/VMess 校验）', '本地网络防火墙或校园网/企业网阻断握手', '机场节点正在维护或域名解析失效', '旧订阅地址已变更未更新'],
    steps: ['1. 核对系统时间是否开启自动校时（尤其双系统用户）', '2. 切换蜂窝网络或更换本地网络环境做低风险对照', '3. 在客户端执行一次订阅更新并切换不同地区节点', '4. 查看服务商公告页确认是否临时维护'],
    rollback: '若对照网络正常仅本地 Wi-Fi 超时，恢复原网络设置即可，无需重置客户端配置。',
    contactVendorWhen: '系统时间准确、不同网络均大面积超时超过数小时且官网无维护公告时，再携带节点名称与报错截图联系客服。',
  },
  {
    id: 'sub-fail',
    title: '订阅导入失败 / 订阅更新报错',
    causes: ['复制链接时前后带入空格或中文标点', '订阅格式与当前客户端不匹配（如将 Clash YAML 链接直接按通用 Base64 导入）', '旧客户端版本过旧未兼容新协议字段', '客户端拉取订阅时自身处于代理阻塞状态'],
    steps: ['1. 检查链接头尾无多余字符并确认链接类型', '2. 尝试关闭代理直连更新一次，或开启客户端内置更新代理', '3. 核对当前客户端内核是否支持套餐所用协议', '4. 联系商家确认是否需要更换订阅转换/专用客户端'],
    rollback: '更新失败前请保留备份配置文件，若新配置报错可直接还原旧版 YAML/JSON。',
    contactVendorWhen: '官网面板可正常登录但点击“复制订阅”后在多个标准客户端均报错 403/404/500。',
  },
  {
    id: 'tun-dns',
    title: '节点可连但网页打不开 / DNS 或 TUN 模式异常',
    causes: ['系统代理与 TUN 模式同时开启或端口冲突', '本地开启了浏览器安全 DNS（DoH）与客户端分流规则打架', 'TUN 虚拟网卡驱动权限不足（Windows 需管理员权限，macOS 需授权系统扩展）', '旧进程残留在系统代理设置未清理'],
    steps: ['1. 先关闭 TUN，仅测试系统代理模式验证是否恢复', '2. 检查浏览器设置中的安全 DNS 并临时对齐客户端规则', '3. 重启客户端并在退出前观察系统代理是否自动清除'],
    rollback: '若切换 TUN 后断网，立即关闭 TUN 并执行网络适配器复位或重启网卡。',
    contactVendorWhen: '确认系统代理与直连网页均正常，但特定节点连通后始终无法解析任何域名。',
  },
  {
    id: 'traffic-drain',
    title: '流量消耗异常偏快',
    causes: ['后台网盘、系统更新、视频缓存或云同步走了代理流量', '选用了高倍率节点（如 2x、3x、5x）导致扣费倍增', '多台设备同时挂着同一个订阅，或订阅链接意外泄露被他人使用'],
    steps: ['1. 在客户端连接日志中查看大流量进程与目标域名', '2. 检查当前节点名称中的倍率标识', '3. 如怀疑订阅泄露，立即在机场面板重置订阅链接'],
    rollback: '重置订阅链接后，需在所有自有设备上重新导入新链接，旧链接立即失效。',
    contactVendorWhen: '重置订阅并停用所有设备后，面板仍出现持续新增扣费记录。',
  },
];

const selectedId = ref('timeout');
const activeCase = computed(() => cases.find((c) => c.id === selectedId.value) || cases[0]);
</script>

<template>
  <div class="ff-diag-box ff-card">
    <div class="ff-diag-head">
      <h3>规则式故障检查流程（自主对照，非远程自动检测）</h3>
      <span class="ff-badge ff-badge--primary">N-Backup · 安全排障</span>
    </div>
    <p class="ff-muted">
      本工具依据常见网络故障知识库提供排查顺序与回滚提示，不会读取或修改您的本机网络配置，也不代表某机场服务端实时健康状态。
    </p>

    <div class="ff-diag-tabs">
      <button
        v-for="c in cases"
        :key="c.id"
        type="button"
        class="ff-pill"
        :class="{ 'is-active': selectedId === c.id }"
        @click="selectedId = c.id"
      >
        {{ c.title }}
      </button>
    </div>

    <div class="ff-diag-grid">
      <div class="ff-diag-col">
        <h4>可能原因</h4>
        <ul>
          <li v-for="cause in activeCase.causes" :key="cause">{{ cause }}</li>
        </ul>
      </div>
      <div class="ff-diag-col">
        <h4>低风险检查顺序</h4>
        <ul>
          <li v-for="step in activeCase.steps" :key="step">{{ step }}</li>
        </ul>
      </div>
    </div>

    <div class="ff-diag-footer">
      <p><strong>恢复与撤销方法：</strong>{{ activeCase.rollback }}</p>
      <p><strong>何时联系服务商：</strong>{{ activeCase.contactVendorWhen }}</p>
    </div>
  </div>
</template>

<style scoped>
.ff-diag-box {
  margin: 20px 0;
}

.ff-diag-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.ff-diag-head h3 {
  margin: 0 0 6px;
}

.ff-muted {
  font-size: 13px;
  color: var(--ff-text-muted);
  margin: 0 0 14px;
}

.ff-diag-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.ff-pill {
  padding: 7px 13px;
  border-radius: 10px;
  border: 1px solid var(--ff-border);
  background: var(--ff-bg);
  color: var(--ff-text);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}

.ff-pill.is-active {
  background: var(--ff-primary);
  color: #FFFFFF;
  border-color: var(--ff-primary);
}

.ff-diag-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 720px) {
  .ff-diag-grid {
    grid-template-columns: 1fr;
  }
}

.ff-diag-col {
  background: var(--ff-bg);
  border: 1px solid var(--ff-border);
  border-radius: 12px;
  padding: 14px 16px;
}

.ff-diag-col h4 {
  margin: 0 0 8px;
  color: var(--ff-primary);
}

.ff-diag-col ul {
  margin: 0;
  padding-left: 18px;
}

.ff-diag-footer {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 10px;
  background: var(--ff-soft-green);
  font-size: 13.5px;
}

.ff-diag-footer p {
  margin: 0 0 6px;
}

.ff-diag-footer p:last-child {
  margin-bottom: 0;
}
</style>
