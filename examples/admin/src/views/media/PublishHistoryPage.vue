<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  WAlert,
  WButton,
  WCalendar,
  WCard,
  WChip,
  WDescriptions,
  WDescriptionsItem,
  WDrawer,
  WForm,
  WFormItem,
  WInput,
  WMessage,
  WModal,
  WPageHeader,
  WSelect,
  WSegmented,
  WTab,
  WTable,
  WTabs,
  WTransfer
} from 'w-design-vue'
import { platformMap, platforms, type PlatformKey, type PublishRecord } from '@/mock/media'
import { useMediaStore } from '@/stores/media'

defineOptions({ name: 'PublishHistoryPage' })

const mediaStore = useMediaStore()

const activeTab = ref(0)
const platformFilter = ref<'all' | PlatformKey>('all')
const statusFilter = ref('')
const keyword = ref('')
const calendarDate = ref(new Date())

const detailDrawerVisible = ref(false)
const activeRecord = ref<PublishRecord | null>(null)

const createModalVisible = ref(false)
const newPublish = ref({
  title: '',
  format: '图文' as PublishRecord['format'],
  platforms: ['xiaohongshu', 'wechat'] as string[],
  publishTime: '2026-12-11 20:00'
})
const transferData = platforms.map(p => ({ key: p.key, label: p.name }))

const filteredRecords = computed(() =>
  mediaStore.publishHistory.filter(rec => {
    const matchPlatform =
      platformFilter.value === 'all' || rec.platforms.includes(platformFilter.value)
    const matchStatus = !statusFilter.value || rec.status === statusFilter.value
    const kw = keyword.value.trim().toLowerCase()
    const matchKw = !kw || rec.title.toLowerCase().includes(kw)
    return matchPlatform && matchStatus && matchKw
  })
)

const statusMeta: Record<
  PublishRecord['status'],
  { label: string; type: 'success' | 'primary' | 'warning' | 'danger' }
> = {
  published: { label: '已发布', type: 'success' },
  scheduled: { label: '定时待发', type: 'primary' },
  reviewing: { label: '审核中', type: 'warning' },
  failed: { label: '发布失败', type: 'danger' }
}

const columns = [
  { key: 'title', label: '内容标题', name: '内容标题', width: '260px' },
  { key: 'format', label: '形态', name: '形态', width: '90px' },
  {
    key: 'platforms',
    label: '分发平台矩阵',
    name: '分发平台矩阵',
    width: '210px',
    scopedSlot: 'platforms'
  },
  { key: 'status', label: '状态', name: '状态', width: '100px', scopedSlot: 'status' },
  { key: 'publishTime', label: '发布时间', name: '发布时间', width: '150px' },
  { key: 'views', label: '曝光', name: '曝光', width: '100px', scopedSlot: 'views' },
  {
    key: 'likes',
    label: '互动(赞/评/转)',
    name: '互动(赞/评/转)',
    width: '150px',
    scopedSlot: 'engagement'
  },
  { key: 'actions', label: '操作', name: '操作', width: '150px', scopedSlot: 'actions' }
]

const openDetail = (row: PublishRecord) => {
  activeRecord.value = row
  detailDrawerVisible.value = true
}

const handleRetry = (row: PublishRecord) => {
  mediaStore.retryPublish(row.id)
  WMessage.success('已重新提交多平台分发队列')
}

const handleCreatePublish = () => {
  if (!newPublish.value.title.trim() || newPublish.value.platforms.length === 0) {
    WMessage.warning('请填写内容标题并选择至少一个平台')
    return
  }
  mediaStore.schedulePublish({
    title: newPublish.value.title,
    format: newPublish.value.format,
    platforms: newPublish.value.platforms as PlatformKey[],
    publishTime: newPublish.value.publishTime
  })
  createModalVisible.value = false
  newPublish.value.title = ''
  WMessage.success('已添加到定时分发排期！')
}
</script>

<template>
  <div class="media-page">
    <WPageHeader
      title="发布历史与多平台排期"
      subtitle="统一追踪公众号、小红书、抖音、视频号与海外矩阵的分发状态、数据回流与失败重试。"
    >
      <template #tags>
        <WChip type="success" size="small" flat>支持一键多端同步</WChip>
      </template>
      <template #extra>
        <WButton type="primary" @click="createModalVisible = true">+ 新建多平台分发</WButton>
      </template>
    </WPageHeader>

    <WCard>
      <WTabs v-model="activeTab">
        <WTab title="分发历史记录">
          <div class="tab-panel">
            <div class="media-toolbar" style="margin-bottom: 14px">
              <div class="media-toolbar__group">
                <WSelect v-model="platformFilter" style="width: 140px">
                  <option value="all">全部平台</option>
                  <option v-for="p in platforms" :key="p.key" :value="p.key">{{ p.name }}</option>
                </WSelect>
                <WSelect
                  v-model="statusFilter"
                  placeholder="全部状态"
                  clearable
                  style="width: 130px"
                >
                  <option value="published">已发布</option>
                  <option value="scheduled">定时待发</option>
                  <option value="reviewing">审核中</option>
                  <option value="failed">发布失败</option>
                </WSelect>
                <WInput
                  v-model="keyword"
                  placeholder="搜索内容标题..."
                  clearable
                  style="width: 220px"
                />
              </div>
              <span class="record-count">共 {{ filteredRecords.length }} 条记录</span>
            </div>

            <WTable :columns="columns" :rows="filteredRecords" striped hoverable>
              <template #platforms="{ row }">
                <div class="platform-tags">
                  <WChip
                    v-for="pk in row.platforms as PlatformKey[]"
                    :key="pk"
                    :type="platformMap[pk].chipType"
                    size="small"
                    flat
                  >
                    {{ platformMap[pk].shortName }}
                  </WChip>
                </div>
              </template>

              <template #status="{ row }">
                <WChip
                  :type="statusMeta[row.status as PublishRecord['status']].type"
                  size="small"
                  flat
                >
                  {{ statusMeta[row.status as PublishRecord['status']].label }}
                </WChip>
              </template>

              <template #views="{ row }">
                <span>{{ row.views > 0 ? row.views.toLocaleString() : '-' }}</span>
              </template>

              <template #engagement="{ row }">
                <span v-if="row.views > 0" class="engagement-text">
                  {{ row.likes.toLocaleString() }} / {{ row.comments }} / {{ row.shares }}
                </span>
                <span v-else>-</span>
              </template>

              <template #actions="{ row }">
                <div class="action-btns">
                  <WButton size="small" @click="openDetail(row)">详情</WButton>
                  <WButton
                    v-if="row.status === 'failed'"
                    size="small"
                    type="danger"
                    @click="handleRetry(row)"
                  >
                    重试
                  </WButton>
                </div>
              </template>
            </WTable>
          </div>
        </WTab>

        <WTab title="排期日历视图">
          <div class="tab-panel calendar-wrap">
            <WCalendar v-model="calendarDate" />
          </div>
        </WTab>
      </WTabs>
    </WCard>

    <WDrawer v-model="detailDrawerVisible" title="分发记录详情" size="500px">
      <div v-if="activeRecord" class="drawer-body">
        <h3 class="drawer-title">{{ activeRecord.title }}</h3>

        <WAlert
          v-if="activeRecord.status === 'failed'"
          type="danger"
          title="分发异常诊断"
          :description="activeRecord.failReason || '平台接口超时，请检查账号授权后重试'"
        />

        <WDescriptions :column="2" bordered size="small">
          <WDescriptionsItem label="内容形态">{{ activeRecord.format }}</WDescriptionsItem>
          <WDescriptionsItem label="负责人">{{ activeRecord.operator }}</WDescriptionsItem>
          <WDescriptionsItem label="发布时间">{{ activeRecord.publishTime }}</WDescriptionsItem>
          <WDescriptionsItem label="当前状态">
            {{ statusMeta[activeRecord.status].label }}
          </WDescriptionsItem>
          <WDescriptionsItem label="曝光量">
            {{ activeRecord.views.toLocaleString() }}
          </WDescriptionsItem>
          <WDescriptionsItem label="净涨粉">+{{ activeRecord.newFollowers }}</WDescriptionsItem>
        </WDescriptions>

        <div>
          <div class="section-label">分发平台矩阵</div>
          <div class="platform-tags">
            <WChip
              v-for="pk in activeRecord.platforms"
              :key="pk"
              :type="platformMap[pk].chipType"
              flat
            >
              {{ platformMap[pk].name }}
            </WChip>
          </div>
        </div>

        <div class="drawer-footer">
          <WButton @click="detailDrawerVisible = false">关闭</WButton>
          <WButton
            v-if="activeRecord.status === 'failed'"
            type="primary"
            @click="handleRetry(activeRecord)"
          >
            重新触发同步
          </WButton>
        </div>
      </div>
    </WDrawer>

    <WModal v-model="createModalVisible" title="新建多平台定时分发" width="620px">
      <WForm :model="newPublish" label-width="84px">
        <WFormItem label="内容标题">
          <WInput v-model="newPublish.title" placeholder="输入准备发布的标题" />
        </WFormItem>
        <WFormItem label="内容形态">
          <WSegmented
            v-model="newPublish.format"
            :options="['图文', '短视频', '长文', 'Carousel']"
            size="small"
          />
        </WFormItem>
        <WFormItem label="定时时间">
          <WInput v-model="newPublish.publishTime" placeholder="2026-12-11 20:00" />
        </WFormItem>
        <WFormItem label="分发平台">
          <WTransfer
            v-model="newPublish.platforms"
            :data="transferData"
            :titles="['全部平台', '同步发布']"
          />
        </WFormItem>
      </WForm>
      <template #footer>
        <WButton @click="createModalVisible = false">取消</WButton>
        <WButton type="primary" @click="handleCreatePublish">确认排期</WButton>
      </template>
    </WModal>
  </div>
</template>

<style scoped>
.tab-panel {
  padding-top: 12px;
}

.record-count {
  font-size: 12px;
  color: var(--w-text-secondary, #6b7280);
}

.platform-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.engagement-text {
  font-size: 12px;
  color: var(--w-text-secondary, #6b7280);
}

.action-btns {
  display: flex;
  gap: 8px;
}

.calendar-wrap {
  max-width: 820px;
}

.drawer-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.drawer-title {
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
}

.section-label {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
}

.drawer-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>
