<script setup lang="ts">
import { ref, computed } from 'vue';
import clients from '../../../../data/clients.json';

const props = defineProps<{
  defaultPlatform?: string;
}>();

const selectedPlatform = ref(props.defaultPlatform || 'all');
const selectedCore = ref('all');
const selectedProtocol = ref('all');
const searchKw = ref('');
const prepChecked = ref<Record<string, boolean>>({});

const platformOptions = [
  { id: 'all', label: '全部平台' },
  { id: 'windows', label: 'Windows' },
  { id: 'macos', label: 'macOS' },
  { id: 'android', label: 'Android' },
  { id: 'ios', label: 'iOS / iPadOS' },
  { id: 'linux', label: 'Linux' },
  { id: 'openwrt', label: 'OpenWrt' },
];

const filteredClients = computed(() => {
  return clients.filter((c) => {
    if (selectedPlatform.value !== 'all' && !c.platforms.includes(selectedPlatform.value)) return false;
    if (selectedCore.value !== 'all' && !c.cores.includes(selectedCore.value)) return false;
    if (selectedProtocol.value !== 'all' && !c.protocols.includes(selectedProtocol.value)) return false;
    if (searchKw.value.trim()) {
      const q = searchKw.value.trim().toLowerCase();
      const hay = `${c.name} ${c.aliases} ${c.researchFocus} ${c.platformsRaw}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
});

const prepItems = [
  { id: 'os', label: '已核对当前操作系统版本与 CPU 架构（arm64 / x86_64）' },
  { id: 'source', label: '仅从上方核对的官方 GitHub / App Store 页面获取安装包，不使用来历不明镜像' },
  { id: 'sub', label: '已确认所购机场套餐是否支持通用第三方订阅（Clash YAML / sing-box JSON / Base64）' },
  { id: 'backup', label: '升级或更换客户端前已备份当前配置文件' },
];
</script>

<template>
  <div class="ff-compat-wrap">
    <section class="ff-card ff-prep-card">
      <div class="ff-prep-head">
        <h3>设备连接准备自检清单（手动勾选，非自动本机检测）</h3>
        <span class="ff-badge ff-badge--soft">N-Connect</span>
      </div>
      <p class="ff-muted">
        说明：客户端支持某协议，不代表所有宣称该协议的机场订阅均兼容；机场支持某客户端，亦不代表全部套餐通用。以下勾选仅在当前页面辅助核对，未检测您的设备系统。
      </p>
      <div class="ff-prep-list">
        <label v-for="p in prepItems" :key="p.id" class="ff-prep-item">
          <input v-model="prepChecked[p.id]" type="checkbox" />
          <span>{{ p.label }}</span>
        </label>
      </div>
    </section>

    <section class="ff-card">
      <div class="ff-filter-bar">
        <div class="ff-plat-pills">
          <button
            v-for="p in platformOptions"
            :key="p.id"
            type="button"
            class="ff-pill"
            :class="{ 'is-active': selectedPlatform === p.id }"
            @click="selectedPlatform = p.id"
          >
            {{ p.label }}
          </button>
        </div>

        <div class="ff-filter-selects">
          <select v-model="selectedCore" aria-label="按内核筛选">
            <option value="all">全部内核</option>
            <option value="Mihomo">Mihomo</option>
            <option value="sing-box">sing-box</option>
            <option value="Xray-core">Xray / V2Ray</option>
          </select>
          <select v-model="selectedProtocol" aria-label="按协议筛选">
            <option value="all">全部协议</option>
            <option value="VLESS">VLESS</option>
            <option value="Shadowsocks">Shadowsocks</option>
            <option value="Trojan">Trojan</option>
            <option value="Hysteria 2">Hysteria 2</option>
          </select>
          <input v-model="searchKw" type="search" placeholder="筛选客户端名称或特性…" aria-label="搜索客户端" />
        </div>
      </div>

      <p class="ff-count-tip">共匹配 {{ filteredClients.length }} / {{ clients.length }} 款代理客户端档案（状态口径：可靠资料支持 / 实际测试与否分列标注）：</p>

      <div class="ff-table-wrap">
        <table>
          <thead>
            <tr>
              <th>客户端</th>
              <th>平台范围</th>
              <th>内核 / 协议线索</th>
              <th>研究焦点</th>
              <th>官方参考入口</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in filteredClients" :key="c.clientId" :id="c.clientId">
              <td>
                <strong>{{ c.name }}</strong>
                <div class="ff-sub-txt">{{ c.checkedNote }}</div>
              </td>
              <td>{{ c.platformsRaw }}</td>
              <td>
                <div class="ff-tag-row">
                  <span v-for="core in c.cores" :key="core" class="ff-badge ff-badge--primary">{{ core }}</span>
                  <span v-for="proto in c.protocols" :key="proto" class="ff-badge ff-badge--soft">{{ proto }}</span>
                  <span v-if="!c.cores.length && !c.protocols.length" class="ff-badge ff-badge--warm">以官方最新文档为准</span>
                </div>
              </td>
              <td>{{ c.researchFocus }}</td>
              <td>
                <a v-if="c.officialUrl.startsWith('http')" :href="c.officialUrl" target="_blank" rel="noopener noreferrer">
                  官方项目页
                </a>
                <span v-else>{{ c.officialUrl }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ff-compat-wrap {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin: 20px 0;
}

.ff-prep-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.ff-prep-head h3 {
  margin: 0 0 6px;
}

.ff-muted {
  font-size: 13px;
  color: var(--ff-text-muted);
  margin: 0 0 12px;
}

.ff-prep-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

@media (max-width: 720px) {
  .ff-prep-list {
    grid-template-columns: 1fr;
  }
}

.ff-prep-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--ff-bg);
  border: 1px solid var(--ff-border);
  font-size: 13.5px;
  cursor: pointer;
}

.ff-filter-bar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 12px;
}

.ff-plat-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.ff-pill {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--ff-border);
  background: var(--ff-bg);
  color: var(--ff-text);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.ff-pill.is-active {
  background: var(--ff-primary);
  color: #FFFFFF;
  border-color: var(--ff-primary);
}

.ff-filter-selects {
  display: grid;
  grid-template-columns: 160px 160px 1fr;
  gap: 10px;
}

@media (max-width: 680px) {
  .ff-filter-selects {
    grid-template-columns: 1fr;
  }
}

.ff-filter-selects select,
.ff-filter-selects input {
  min-height: 40px;
  padding: 6px 10px;
  border: 1px solid var(--ff-border);
  border-radius: 9px;
  background: var(--ff-bg);
  color: var(--ff-text);
}

.ff-count-tip {
  font-size: 13px;
  color: var(--ff-text-muted);
  margin: 0 0 8px;
}

.ff-sub-txt {
  font-size: 12px;
  color: var(--ff-text-muted);
  margin-top: 3px;
}

.ff-tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
</style>
