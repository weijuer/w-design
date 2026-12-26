<script setup lang="ts">
import { ref } from 'vue'
import {
  WCard,
  WChip,
  WDescriptions,
  WDescriptionsItem,
  WPageHeader,
  WProgress,
  WSegmented,
  WSparkline,
  WStatistic,
  WTable
} from 'w-design-vue'
import { platformMap, platforms, type PlatformKey } from '@/mock/media'

defineOptions({ name: 'MediaAnalyticsPage' })

const cycle = ref<'7d' | '30d' | '90d'>('30d')

const funnelSteps = [
  { label: '全网曝光量 (Impressions)', value: '1,825.5w', percent: 100, color: '#4827ec' },
  { label: '有效阅读/3秒完播 (Engaged Views)', value: '642.8w', percent: 68, color: '#1890ff' },
  { label: '深度互动 (点赞/收藏/评论)', value: '124.6w', percent: 42, color: '#10b981' },
  { label: '主页访问与私域沉淀 (Leads)', value: '28.4w', percent: 24, color: '#f59e0b' },
  { label: '商业合作与带货转化 (Revenue)', value: '¥186,420', percent: 14, color: '#ef4444' }
]

const roiColumns = [
  { key: 'name', label: '平台渠道', name: '平台渠道', width: '140px', scopedSlot: 'platform' },
  { key: 'dailyViews', label: '日均曝光', name: '日均曝光', width: '120px', scopedSlot: 'views' },
  {
    key: 'trend',
    label: '近7日流量曲线',
    name: '近7日流量曲线',
    width: '160px',
    scopedSlot: 'trend'
  },
  { key: 'viralRate', label: '爆款率', name: '爆款率', width: '100px', scopedSlot: 'viral' },
  { key: 'roi', label: '单篇平均变现', name: '单篇平均变现', width: '130px', scopedSlot: 'roi' }
]

const sparklineMap: Record<string, number[]> = {
  wechat: [42, 48, 45, 56, 62, 60, 74],
  xiaohongshu: [60, 68, 72, 85, 80, 96, 112],
  douyin: [88, 92, 85, 110, 124, 118, 138],
  channels: [32, 36, 44, 48, 52, 58, 64],
  instagram: [24, 28, 30, 34, 38, 42, 49],
  youtube: [18, 22, 20, 26, 29, 31, 35],
  x: [12, 14, 13, 18, 16, 21, 24]
}

const roiValueMap: Record<string, string> = {
  wechat: '¥12,800',
  xiaohongshu: '¥8,400',
  douyin: '¥15,200',
  channels: '¥6,900',
  instagram: '$1,450',
  youtube: '$2,100',
  x: '$480'
}
</script>

<template>
  <div class="media-page">
    <WPageHeader
      title="跨平台归因分析"
      subtitle="追踪全网曝光到私域/商业变现的完整转化漏斗与平台 ROI 贡献。"
    >
      <template #tags>
        <WChip type="primary" size="small" flat>数据模型 v2.4</WChip>
      </template>
      <template #extra>
        <WSegmented
          v-model="cycle"
          :options="[
            { label: '近 7 天', value: '7d' },
            { label: '近 30 天', value: '30d' },
            { label: '近 90 天', value: '90d' }
          ]"
          size="small"
        />
      </template>
    </WPageHeader>

    <div class="media-kpi-grid">
      <WCard>
        <WStatistic title="跨平台千次曝光成本 (CPM)" :value="4.2" :precision="2" prefix="¥" />
        <WSparkline
          :data="[5.8, 5.4, 5.1, 4.9, 4.6, 4.4, 4.2]"
          type="area"
          color="success"
          :height="38"
        />
      </WCard>
      <WCard>
        <WStatistic title="平均收藏转发比" :value="14.6" :precision="1" suffix="%" />
        <WSparkline
          :data="[9.8, 10.4, 11.2, 12.0, 13.1, 13.9, 14.6]"
          type="area"
          color="primary"
          :height="38"
        />
      </WCard>
      <WCard>
        <WStatistic title="私域引流新增" :value="18420" suffix="人" />
        <WSparkline
          :data="[1800, 2100, 2400, 2650, 2900, 3120, 3450]"
          type="bar"
          color="warning"
          :height="38"
        />
      </WCard>
      <WCard>
        <WStatistic title="综合变现 ROI" :value="6.8" :precision="1" suffix="x" />
        <WSparkline
          :data="[4.2, 4.8, 5.1, 5.6, 6.0, 6.4, 6.8]"
          type="line"
          color="danger"
          :height="38"
        />
      </WCard>
    </div>

    <div class="media-grid-asymmetric">
      <WCard>
        <template #header><strong>全链路流量转化漏斗</strong></template>
        <div class="funnel-list">
          <div v-for="step in funnelSteps" :key="step.label" class="funnel-row">
            <div class="funnel-row__head">
              <span>{{ step.label }}</span>
              <strong>{{ step.value }}</strong>
            </div>
            <WProgress :percent="step.percent" :stroke-color="step.color" :show-text="false" />
          </div>
        </div>
      </WCard>

      <WCard>
        <template #header><strong>核心受众画像归因</strong></template>
        <WDescriptions :column="1" bordered size="small">
          <WDescriptionsItem label="主力年龄层">22 - 34 岁（占比 68.4%）</WDescriptionsItem>
          <WDescriptionsItem label="城市分布">新一线及一线城市（74.2%）</WDescriptionsItem>
          <WDescriptionsItem label="高活跃时段">12:00-13:30 / 20:00-22:30</WDescriptionsItem>
          <WDescriptionsItem label="高转化内容">实测对比、模板清单、避坑指南</WDescriptionsItem>
          <WDescriptionsItem label="海外增量市场">北美 / 新加坡 / 欧洲华人圈</WDescriptionsItem>
        </WDescriptions>
      </WCard>
    </div>

    <WCard>
      <template #header><strong>各平台流量趋势与变现 ROI 对比</strong></template>
      <WTable :columns="roiColumns" :rows="platforms" striped hoverable>
        <template #platform="{ row }">
          <span
            class="platform-pill"
            :style="{
              background: platformMap[row.key as PlatformKey].bg,
              color: platformMap[row.key as PlatformKey].color
            }"
          >
            {{ row.name }}
          </span>
        </template>
        <template #views="{ row }">
          <span>{{ row.dailyViews.toLocaleString() }}</span>
        </template>
        <template #trend="{ row }">
          <WSparkline
            :data="sparklineMap[row.key]"
            :color="platformMap[row.key as PlatformKey].color"
            :height="32"
          />
        </template>
        <template #viral="{ row }">
          <WChip type="primary" size="small" flat>{{ row.viralRate }}%</WChip>
        </template>
        <template #roi="{ row }">
          <strong>{{ roiValueMap[row.key] }}</strong>
        </template>
      </WTable>
    </WCard>
  </div>
</template>

<style scoped>
.funnel-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.funnel-row__head {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 6px;
  color: var(--w-text-color, #111827);
}
</style>
