<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  WAlert,
  WButton,
  WCard,
  WChip,
  WDescriptions,
  WDescriptionsItem,
  WDrawer,
  WInput,
  WMessage,
  WPageHeader,
  WProgress,
  WSegmented,
  WSelect,
  WTable,
  WTagInput
} from 'w-design-vue'
import { platformMap, type HotspotItem, type PlatformKey } from '@/mock/media'
import { useMediaStore } from '@/stores/media'

defineOptions({ name: 'HotspotRadarPage' })

const mediaStore = useMediaStore()

const platformFilter = ref<'all' | PlatformKey>('all')
const categoryFilter = ref('')
const keyword = ref('')
const activeSpot = ref<HotspotItem | null>(null)
const drawerVisible = ref(false)
const editableKeywords = ref<string[]>([])

const platformOptions = [
  { label: '全网热榜', value: 'all' },
  { label: '小红书', value: 'xiaohongshu' },
  { label: '抖音', value: 'douyin' },
  { label: '公众号', value: 'wechat' },
  { label: '视频号', value: 'channels' },
  { label: 'INS', value: 'instagram' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'X', value: 'x' }
]

const filteredHotspots = computed(() =>
  mediaStore.hotspots.filter(item => {
    const matchPlatform = platformFilter.value === 'all' || item.platform === platformFilter.value
    const matchCat = !categoryFilter.value || item.category === categoryFilter.value
    const kw = keyword.value.trim().toLowerCase()
    const matchKw =
      !kw ||
      item.title.toLowerCase().includes(kw) ||
      item.keywords.some(k => k.toLowerCase().includes(kw))
    return matchPlatform && matchCat && matchKw
  })
)

const columns = [
  { key: 'rank', label: '排名', name: '排名', width: '70px', scopedSlot: 'rank' },
  { key: 'title', label: '热点话题', name: '热点话题', width: '320px', scopedSlot: 'title' },
  { key: 'platform', label: '来源平台', name: '来源平台', width: '120px', scopedSlot: 'platform' },
  { key: 'category', label: '领域', name: '领域', width: '100px' },
  { key: 'heat', label: '实时热度', name: '实时热度', width: '160px', scopedSlot: 'heat' },
  { key: 'surge', label: '飙升率', name: '飙升率', width: '100px', scopedSlot: 'surge' },
  {
    key: 'lifecycle',
    label: '生命周期',
    name: '生命周期',
    width: '100px',
    scopedSlot: 'lifecycle'
  },
  { key: 'actions', label: '操作', name: '操作', width: '180px', scopedSlot: 'actions' }
]

const openDetail = (row: HotspotItem) => {
  activeSpot.value = row
  editableKeywords.value = [...row.keywords]
  drawerVisible.value = true
}

const handleCollect = (row: HotspotItem) => {
  const added = mediaStore.collectHotspot(row.id)
  if (added) {
    WMessage.success(`已收入「内容搜集库」：${row.title}`)
  } else {
    WMessage.info('该热点已在搜集库中')
  }
}

const tagChipType = (tag: HotspotItem['tag']) => {
  if (tag === '爆') return 'danger'
  if (tag === '飙升') return 'warning'
  if (tag === '新') return 'success'
  return 'primary'
}
</script>

<template>
  <div class="media-page">
    <WPageHeader
      title="实时热点雷达"
      subtitle="聚合国内外 7 大平台热榜飙升话题，一键拆解借势角度并收入创作灵感库。"
    >
      <template #tags>
        <WChip type="danger" size="small" flat>每 5 分钟自动更新</WChip>
      </template>
    </WPageHeader>

    <WCard>
      <div class="media-toolbar">
        <WSegmented v-model="platformFilter" :options="platformOptions" size="small" />
        <div class="media-toolbar__group">
          <WSelect v-model="categoryFilter" placeholder="全部领域" clearable style="width: 140px">
            <option value="科技AI">科技AI</option>
            <option value="生活方式">生活方式</option>
            <option value="职场成长">职场成长</option>
            <option value="商业财经">商业财经</option>
          </WSelect>
          <WInput
            v-model="keyword"
            placeholder="搜索话题或关键词..."
            clearable
            style="width: 220px"
          />
        </div>
      </div>
    </WCard>

    <WCard>
      <WTable :columns="columns" :rows="filteredHotspots" striped hoverable>
        <template #rank="{ row }">
          <span class="rank-badge" :class="{ 'is-top': row.rank <= 3 }">{{ row.rank }}</span>
        </template>

        <template #title="{ row }">
          <div class="spot-title-cell" @click="openDetail(row)">
            <WChip :type="tagChipType(row.tag)" size="small" flat>{{ row.tag }}</WChip>
            <span class="spot-title-text">{{ row.title }}</span>
          </div>
        </template>

        <template #platform="{ row }">
          <span
            class="platform-pill"
            :style="{
              background: platformMap[row.platform as PlatformKey].bg,
              color: platformMap[row.platform as PlatformKey].color
            }"
          >
            <span
              class="platform-dot"
              :style="{ background: platformMap[row.platform as PlatformKey].color }"
            />
            {{ platformMap[row.platform as PlatformKey].shortName }}
          </span>
        </template>

        <template #heat="{ row }">
          <div class="heat-cell">
            <span class="heat-num">{{ row.heatText }}</span>
            <WProgress :percent="Math.round(row.heat)" :show-text="false" size="small" />
          </div>
        </template>

        <template #surge="{ row }">
          <span class="surge-val">{{ row.surge }}</span>
        </template>

        <template #lifecycle="{ row }">
          <WChip
            :type="
              row.lifecycle === '爆发期'
                ? 'danger'
                : row.lifecycle === '上升期'
                  ? 'warning'
                  : 'info'
            "
            size="small"
            flat
          >
            {{ row.lifecycle }}
          </WChip>
        </template>

        <template #actions="{ row }">
          <div class="action-btns">
            <WButton size="small" @click="openDetail(row)">借势建议</WButton>
            <WButton
              size="small"
              :type="row.collected ? 'default' : 'primary'"
              :disabled="row.collected"
              @click="handleCollect(row)"
            >
              {{ row.collected ? '已搜集' : '收入灵感' }}
            </WButton>
          </div>
        </template>
      </WTable>
    </WCard>

    <WDrawer v-model="drawerVisible" title="热点借势与选题拆解" size="520px">
      <div v-if="activeSpot" class="drawer-body">
        <h3 class="drawer-spot-title">{{ activeSpot.title }}</h3>

        <WDescriptions :column="2" bordered size="small">
          <WDescriptionsItem label="来源平台">
            {{ platformMap[activeSpot.platform].name }}
          </WDescriptionsItem>
          <WDescriptionsItem label="所属领域">
            {{ activeSpot.category }}
          </WDescriptionsItem>
          <WDescriptionsItem label="实时热度">
            {{ activeSpot.heatText }}（{{ activeSpot.surge }}）
          </WDescriptionsItem>
          <WDescriptionsItem label="生命周期">
            {{ activeSpot.lifecycle }}
          </WDescriptionsItem>
          <WDescriptionsItem label="核心受众" :span="2">
            {{ activeSpot.audience }}
          </WDescriptionsItem>
        </WDescriptions>

        <div class="drawer-section">
          <div class="drawer-section__title">话题标签矩阵（支持补充）</div>
          <WTagInput v-model="editableKeywords" :max="8" />
        </div>

        <div class="drawer-section">
          <div class="drawer-section__title">推荐借势切入角度</div>
          <ul class="angle-list">
            <li v-for="(angle, idx) in activeSpot.angles" :key="idx">{{ angle }}</li>
          </ul>
        </div>

        <WAlert type="warning" title="合规与避坑提示" :description="activeSpot.riskTip" />

        <div class="drawer-footer">
          <WButton @click="drawerVisible = false">关闭</WButton>
          <WButton
            type="primary"
            :disabled="activeSpot.collected"
            @click="handleCollect(activeSpot)"
          >
            {{ activeSpot.collected ? '已收入内容搜集库' : '一键收入内容搜集库' }}
          </WButton>
        </div>
      </div>
    </WDrawer>
  </div>
</template>

<style scoped>
.rank-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 700;
  background: var(--w-fill-light, #f3f4f6);
  color: var(--w-text-secondary, #6b7280);
}

.rank-badge.is-top {
  background: linear-gradient(135deg, #ef4444, #f97316);
  color: #ffffff;
}

.spot-title-cell {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.spot-title-text {
  font-weight: 500;
  color: var(--w-text-color, #111827);
}

.spot-title-cell:hover .spot-title-text {
  color: var(--color-primary, #4827ec);
}

.heat-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.heat-num {
  font-size: 12px;
  font-weight: 600;
  min-width: 48px;
}

.surge-val {
  color: #ef4444;
  font-weight: 700;
  font-size: 13px;
}

.action-btns {
  display: flex;
  gap: 8px;
}

.drawer-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.drawer-spot-title {
  margin: 0;
  font-size: 17px;
  line-height: 1.5;
  color: var(--w-text-color, #111827);
}

.drawer-section__title {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--w-text-color, #111827);
}

.angle-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--w-text-secondary, #4b5563);
}

.drawer-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}
</style>
