<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  WButton,
  WCard,
  WChip,
  WEmpty,
  WForm,
  WFormItem,
  WInput,
  WMessage,
  WModal,
  WPageHeader,
  WRate,
  WSegmented,
  WSelect,
  WTable,
  WTagInput,
  WTransfer
} from 'w-design-vue'
import { platformMap, platforms, type CollectedItem, type PlatformKey } from '@/mock/media'
import { useMediaStore } from '@/stores/media'

defineOptions({ name: 'ContentCollectorPage' })

const mediaStore = useMediaStore()

const quickUrl = ref('')
const platformFilter = ref<'all' | PlatformKey>('all')
const statusFilter = ref('')
const viewMode = ref<'grid' | 'table'>('grid')
const keyword = ref('')

const createModalVisible = ref(false)
const newForm = ref({
  title: '',
  platform: 'xiaohongshu' as PlatformKey,
  author: '',
  url: '',
  category: '效率工具',
  summary: '',
  tags: ['灵感素材']
})

const scheduleModalVisible = ref(false)
const adaptingItem = ref<CollectedItem | null>(null)
const publishTitle = ref('')
const publishFormat = ref<'图文' | '短视频' | '长文' | 'Carousel'>('图文')
const selectedPlatforms = ref<string[]>(['xiaohongshu', 'wechat'])
const transferData = platforms.map(p => ({ key: p.key, label: p.name }))

const filteredItems = computed(() =>
  mediaStore.collectedItems.filter(item => {
    const matchPlatform = platformFilter.value === 'all' || item.platform === platformFilter.value
    const matchStatus = !statusFilter.value || item.status === statusFilter.value
    const kw = keyword.value.trim().toLowerCase()
    const matchKw =
      !kw ||
      item.title.toLowerCase().includes(kw) ||
      item.summary.toLowerCase().includes(kw) ||
      item.tags.some(t => t.toLowerCase().includes(kw))
    return matchPlatform && matchStatus && matchKw
  })
)

const statusLabelMap: Record<
  CollectedItem['status'],
  { label: string; type: 'warning' | 'primary' | 'success' }
> = {
  pending: { label: '待拆解', type: 'warning' },
  adapting: { label: '二创中', type: 'primary' },
  reused: { label: '已复用', type: 'success' }
}

const tableColumns = [
  { key: 'title', label: '素材标题', name: '素材标题', width: '280px' },
  { key: 'platform', label: '来源', name: '来源', width: '110px', scopedSlot: 'platform' },
  { key: 'category', label: '分类', name: '分类', width: '100px' },
  { key: 'score', label: '价值评分', name: '价值评分', width: '140px', scopedSlot: 'score' },
  { key: 'status', label: '状态', name: '状态', width: '100px', scopedSlot: 'status' },
  { key: 'collectedAt', label: '搜集时间', name: '搜集时间', width: '140px' },
  { key: 'actions', label: '操作', name: '操作', width: '120px', scopedSlot: 'actions' }
]

const handleQuickParse = () => {
  const url = quickUrl.value.trim()
  if (!url) {
    WMessage.warning('请先粘贴公众号、小红书、抖音或 INS 作品链接')
    return
  }
  let detectedPlatform: PlatformKey = 'wechat'
  if (url.includes('xiaohongshu') || url.includes('xhs')) detectedPlatform = 'xiaohongshu'
  else if (url.includes('douyin')) detectedPlatform = 'douyin'
  else if (url.includes('instagram')) detectedPlatform = 'instagram'
  else if (url.includes('youtube') || url.includes('youtu.be')) detectedPlatform = 'youtube'

  mediaStore.addCollectedItem({
    title: `链接解析素材 · ${platformMap[detectedPlatform].shortName}热门参考`,
    platform: detectedPlatform,
    author: '@自动解析作者',
    url,
    category: '跨平台采集',
    summary: `已自动抓取链接元数据与正文结构：${url}`,
    tags: [platformMap[detectedPlatform].shortName, '链接采集']
  })
  quickUrl.value = ''
  WMessage.success('链接解析成功，已加入内容搜集库！')
}

const handleCreateSubmit = () => {
  if (!newForm.value.title.trim()) {
    WMessage.warning('请输入素材标题')
    return
  }
  mediaStore.addCollectedItem({ ...newForm.value })
  createModalVisible.value = false
  newForm.value = {
    title: '',
    platform: 'xiaohongshu',
    author: '',
    url: '',
    category: '效率工具',
    summary: '',
    tags: ['灵感素材']
  }
  WMessage.success('已保存至内容搜集库')
}

const openScheduleModal = (item: CollectedItem) => {
  adaptingItem.value = item
  publishTitle.value = item.title
  selectedPlatforms.value = [item.platform, 'wechat'].filter((v, i, a) => a.indexOf(v) === i)
  scheduleModalVisible.value = true
}

const confirmSchedule = () => {
  if (!publishTitle.value.trim() || selectedPlatforms.value.length === 0) {
    WMessage.warning('请填写标题并至少选择一个分发平台')
    return
  }
  if (adaptingItem.value) {
    adaptingItem.value.status = 'reused'
  }
  mediaStore.schedulePublish({
    title: publishTitle.value,
    format: publishFormat.value,
    platforms: selectedPlatforms.value as PlatformKey[],
    publishTime: '2026-12-11 20:00'
  })
  scheduleModalVisible.value = false
  WMessage.success('已推送至「发布历史与排期」定时队列！')
}
</script>

<template>
  <div class="media-page">
    <WPageHeader
      title="内容搜集与灵感库"
      subtitle="粘贴全网作品链接一键解析收藏，支持打标归档、价值评分与二创排期分发。"
    >
      <template #tags>
        <WChip type="primary" size="small" flat>共 {{ mediaStore.collectedItems.length }} 条</WChip>
      </template>
      <template #extra>
        <WButton type="primary" @click="createModalVisible = true">+ 手动新建灵感</WButton>
      </template>
    </WPageHeader>

    <WCard>
      <div class="quick-collect-bar">
        <WInput
          v-model="quickUrl"
          placeholder="粘贴微信公众号、小红书、抖音、Instagram 或 YouTube 作品链接，一键解析入库..."
          clearable
          style="flex: 1; min-width: 260px"
        />
        <WButton type="primary" @click="handleQuickParse">智能解析采集</WButton>
      </div>
    </WCard>

    <WCard>
      <div class="media-toolbar">
        <div class="media-toolbar__group">
          <WSelect v-model="platformFilter" style="width: 140px">
            <option value="all">全部平台</option>
            <option v-for="p in platforms" :key="p.key" :value="p.key">{{ p.name }}</option>
          </WSelect>
          <WSelect v-model="statusFilter" placeholder="全部状态" clearable style="width: 130px">
            <option value="pending">待拆解</option>
            <option value="adapting">二创中</option>
            <option value="reused">已复用</option>
          </WSelect>
          <WInput v-model="keyword" placeholder="搜索标题/标签..." clearable style="width: 210px" />
        </div>
        <WSegmented
          v-model="viewMode"
          :options="[
            { label: '卡片视图', value: 'grid' },
            { label: '列表视图', value: 'table' }
          ]"
          size="small"
        />
      </div>
    </WCard>

    <WEmpty v-if="filteredItems.length === 0" description="暂无匹配的搜集素材" />

    <div v-else-if="viewMode === 'grid'" class="media-grid-3">
      <WCard v-for="item in filteredItems" :key="item.id" class="collector-card">
        <div class="collector-cover" :style="{ background: item.coverColor }">
          <span class="collector-cover__platform">{{ platformMap[item.platform].name }}</span>
          <WChip :type="statusLabelMap[item.status].type" size="small">
            {{ statusLabelMap[item.status].label }}
          </WChip>
        </div>

        <div class="collector-body">
          <h4 class="collector-title">{{ item.title }}</h4>
          <p class="collector-summary">{{ item.summary }}</p>

          <div class="collector-tags">
            <WChip v-for="tag in item.tags" :key="tag" size="small" flat>{{ tag }}</WChip>
          </div>

          <div class="collector-meta">
            <span>{{ item.author }}</span>
            <span>
              👍 {{ item.likes.toLocaleString() }} · ⭐ {{ item.favorites.toLocaleString() }}
            </span>
          </div>

          <div class="collector-footer">
            <WRate v-model="item.score" allow-half size="small" />
            <WButton size="small" type="primary" @click="openScheduleModal(item)">
              二创并排期
            </WButton>
          </div>
        </div>
      </WCard>
    </div>

    <WCard v-else>
      <WTable :columns="tableColumns" :rows="filteredItems" striped hoverable>
        <template #platform="{ row }">
          <span
            class="platform-pill"
            :style="{
              background: platformMap[row.platform as PlatformKey].bg,
              color: platformMap[row.platform as PlatformKey].color
            }"
          >
            {{ platformMap[row.platform as PlatformKey].shortName }}
          </span>
        </template>
        <template #score="{ row }">
          <WRate v-model="row.score" allow-half size="small" />
        </template>
        <template #status="{ row }">
          <WChip
            :type="statusLabelMap[row.status as CollectedItem['status']].type"
            size="small"
            flat
          >
            {{ statusLabelMap[row.status as CollectedItem['status']].label }}
          </WChip>
        </template>
        <template #actions="{ row }">
          <WButton size="small" type="primary" @click="openScheduleModal(row)">二创排期</WButton>
        </template>
      </WTable>
    </WCard>

    <WModal v-model="createModalVisible" title="新建创作灵感素材" width="540px">
      <WForm :model="newForm" label-width="84px">
        <WFormItem label="素材标题">
          <WInput v-model="newForm.title" placeholder="例如：10个高转化小红书首图排版公式" />
        </WFormItem>
        <WFormItem label="来源平台">
          <WSelect v-model="newForm.platform" style="width: 100%">
            <option v-for="p in platforms" :key="p.key" :value="p.key">{{ p.name }}</option>
          </WSelect>
        </WFormItem>
        <WFormItem label="原作者">
          <WInput v-model="newForm.author" placeholder="@创作者昵称" />
        </WFormItem>
        <WFormItem label="核心亮点">
          <WInput v-model="newForm.summary" placeholder="提炼值得借鉴的钩子、结构或视觉亮点" />
        </WFormItem>
        <WFormItem label="标签">
          <WTagInput v-model="newForm.tags" :max="6" />
        </WFormItem>
      </WForm>
      <template #footer>
        <WButton @click="createModalVisible = false">取消</WButton>
        <WButton type="primary" @click="handleCreateSubmit">保存入库</WButton>
      </template>
    </WModal>

    <WModal v-model="scheduleModalVisible" title="二创改编与跨平台排期" width="620px">
      <div class="schedule-modal-body">
        <WForm label-width="84px">
          <WFormItem label="发布标题">
            <WInput v-model="publishTitle" placeholder="输入改编后的发布标题" />
          </WFormItem>
          <WFormItem label="内容形态">
            <WSegmented
              v-model="publishFormat"
              :options="['图文', '短视频', '长文', 'Carousel']"
              size="small"
            />
          </WFormItem>
          <WFormItem label="目标矩阵">
            <WTransfer
              v-model="selectedPlatforms"
              :data="transferData"
              :titles="['可选平台', '本次分发']"
            />
          </WFormItem>
        </WForm>
      </div>
      <template #footer>
        <WButton @click="scheduleModalVisible = false">取消</WButton>
        <WButton type="primary" @click="confirmSchedule">加入 20:00 发布队列</WButton>
      </template>
    </WModal>
  </div>
</template>

<style scoped>
.quick-collect-bar {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.collector-card {
  overflow: hidden;
}

.collector-cover {
  height: 92px;
  padding: 12px 14px;
  border-radius: 10px;
  margin-bottom: 14px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  color: #ffffff;
}

.collector-cover__platform {
  font-size: 12px;
  font-weight: 700;
  background: rgba(0, 0, 0, 0.25);
  padding: 3px 10px;
  border-radius: 999px;
}

.collector-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.collector-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--w-text-color, #111827);
}

.collector-summary {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--w-text-secondary, #6b7280);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.collector-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.collector-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--w-text-secondary, #9ca3af);
}

.collector-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 8px;
  border-top: 1px solid var(--w-border-color, #e5e7eb);
}

.schedule-modal-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
