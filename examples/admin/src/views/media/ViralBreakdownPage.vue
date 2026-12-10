<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  WButton,
  WCard,
  WChip,
  WDescriptions,
  WDescriptionsItem,
  WMessage,
  WProgress,
  WSegmented,
  WSnippet,
  WStatistic,
  WTimeline,
  WTimelineItem
} from 'w-design-vue'
import { platformMap, viralBreakdowns, type PlatformKey } from '@/mock/media'

defineOptions({ name: 'ViralBreakdownPage' })

const platformFilter = ref<'all' | PlatformKey>('all')
const activeId = ref(viralBreakdowns[0].id)

const filteredList = computed(() =>
  platformFilter.value === 'all'
    ? viralBreakdowns
    : viralBreakdowns.filter(item => item.platform === platformFilter.value)
)

const currentItem = computed(
  () => filteredList.value.find(item => item.id === activeId.value) || filteredList.value[0]
)

const copyText = async (text: string, label: string) => {
  try {
    await navigator.clipboard.writeText(text)
    WMessage.success(`已复制${label}到剪贴板`)
  } catch {
    WMessage.success(`已提取${label}：${text}`)
  }
}
</script>

<template>
  <div class="media-page">
    <div class="media-page-header">
      <div>
        <h2 class="media-page-title">
          热门爆款拆解实验室
          <WChip type="warning" size="small" flat>拉片级结构分析</WChip>
        </h2>
        <p class="media-page-subtitle">
          深度拆解 10w+ 长文、高收藏图文与百万播放口播的黄金三秒钩子、节奏卡点与可复用模板。
        </p>
      </div>
      <WSegmented
        v-model="platformFilter"
        :options="[
          { label: '全部案例', value: 'all' },
          { label: '小红书', value: 'xiaohongshu' },
          { label: '公众号', value: 'wechat' },
          { label: '抖音', value: 'douyin' },
          { label: 'INS', value: 'instagram' }
        ]"
        size="small"
      />
    </div>

    <div class="breakdown-layout">
      <div class="breakdown-list">
        <WCard
          v-for="item in filteredList"
          :key="item.id"
          class="case-card"
          :class="{ 'is-selected': currentItem?.id === item.id }"
          @click="activeId = item.id"
        >
          <div class="case-card__top">
            <span
              class="platform-pill"
              :style="{
                background: platformMap[item.platform].bg,
                color: platformMap[item.platform].color
              }"
            >
              {{ platformMap[item.platform].shortName }}
            </span>
            <WChip size="small" flat>{{ item.format }}</WChip>
          </div>
          <div class="case-card__title">{{ item.title }}</div>
          <div class="case-card__meta">
            <span>曝光 {{ (item.views / 10000).toFixed(1) }}w</span>
            <span>收藏率 {{ item.saveRate }}%</span>
            <span>转粉 {{ item.followRate }}%</span>
          </div>
        </WCard>
      </div>

      <div v-if="currentItem" class="breakdown-detail">
        <WCard>
          <div class="detail-header">
            <div>
              <div class="detail-badges">
                <span
                  class="platform-pill"
                  :style="{
                    background: platformMap[currentItem.platform].bg,
                    color: platformMap[currentItem.platform].color
                  }"
                >
                  {{ platformMap[currentItem.platform].name }}
                </span>
                <WChip type="primary" size="small" flat>{{ currentItem.format }}</WChip>
                <span class="detail-author">
                  作者：{{ currentItem.author }} · {{ currentItem.publishDate }}
                </span>
              </div>
              <h3 class="detail-title">{{ currentItem.title }}</h3>
            </div>
          </div>

          <div class="detail-metrics-grid">
            <div class="mini-stat">
              <WStatistic title="总曝光 / 播放" :value="currentItem.views" />
            </div>
            <div class="mini-stat">
              <WStatistic title="点赞率" :value="currentItem.likeRate" :precision="1" suffix="%" />
              <WProgress
                :percent="Math.min(100, currentItem.likeRate * 10)"
                :show-text="false"
                size="small"
              />
            </div>
            <div class="mini-stat">
              <WStatistic title="收藏率" :value="currentItem.saveRate" :precision="1" suffix="%" />
              <WProgress
                :percent="Math.min(100, currentItem.saveRate * 8)"
                type="success"
                :show-text="false"
                size="small"
              />
            </div>
            <div class="mini-stat">
              <WStatistic title="完播 / 读完率" :value="currentItem.completionRate" suffix="%" />
              <WProgress
                :percent="currentItem.completionRate"
                type="warning"
                :show-text="false"
                size="small"
              />
            </div>
          </div>
        </WCard>

        <WCard>
          <template #header><strong>标题公式与流量密码</strong></template>
          <WDescriptions :column="1" bordered size="small">
            <WDescriptionsItem label="黄金钩子">
              {{ currentItem.hookFormula }}
            </WDescriptionsItem>
            <WDescriptionsItem label="标题结构式">
              <code>{{ currentItem.titleFormula }}</code>
            </WDescriptionsItem>
            <WDescriptionsItem label="精准痛点">
              {{ currentItem.targetPainPoint }}
            </WDescriptionsItem>
          </WDescriptions>
        </WCard>

        <WCard>
          <template #header><strong>内容结构逐段拆解（拉片时间轴）</strong></template>
          <WTimeline>
            <WTimelineItem
              v-for="(step, idx) in currentItem.structureSteps"
              :key="idx"
              type="primary"
              :timestamp="`${step.stage}（${step.duration}）`"
            >
              <div class="step-card">
                <div class="step-technique">技巧：{{ step.technique }}</div>
                <div class="step-example">{{ step.example }}</div>
              </div>
            </WTimelineItem>
          </WTimeline>
        </WCard>

        <WCard>
          <template #header>
            <div class="media-toolbar">
              <strong>可复用爆款模板提取</strong>
              <WButton
                size="small"
                type="primary"
                @click="copyText(currentItem.reusableTitleTemplate, '标题公式')"
              >
                一键复制标题模板
              </WButton>
            </div>
          </template>
          <div class="template-box">
            <div class="template-row">
              <span class="template-label">标题填空模板：</span>
              <WSnippet :text="currentItem.reusableTitleTemplate" />
            </div>
            <div class="template-row">
              <span class="template-label">高转化 CTA 话术：</span>
              <WSnippet :text="currentItem.ctaScript" />
            </div>
            <div class="template-row">
              <span class="template-label">推荐话题标签：</span>
              <div class="tag-row">
                <WChip v-for="tag in currentItem.reusableTags" :key="tag" size="small" flat>
                  {{ tag }}
                </WChip>
              </div>
            </div>
          </div>
        </WCard>
      </div>
    </div>
  </div>
</template>

<style scoped>
.breakdown-layout {
  display: grid;
  grid-template-columns: 340px minmax(0, 1fr);
  gap: 18px;
  align-items: start;
}

@media (max-width: 1024px) {
  .breakdown-layout {
    grid-template-columns: 1fr;
  }
}

.breakdown-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.case-card {
  cursor: pointer;
  border: 1px solid transparent;
  transition:
    border-color 0.2s,
    transform 0.2s;
}

.case-card:hover {
  transform: translateY(-1px);
}

.case-card.is-selected {
  border-color: var(--color-primary, #4827ec);
  box-shadow: 0 6px 20px rgba(72, 39, 236, 0.12);
}

.case-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.case-card__title {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--w-text-color, #111827);
  margin-bottom: 10px;
}

.case-card__meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--w-text-secondary, #6b7280);
}

.breakdown-detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-badges {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.detail-author {
  font-size: 12px;
  color: var(--w-text-secondary, #6b7280);
}

.detail-title {
  margin: 0 0 18px;
  font-size: 18px;
  line-height: 1.45;
  color: var(--w-text-color, #111827);
}

.detail-metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 768px) {
  .detail-metrics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.mini-stat {
  padding: 12px;
  border-radius: 10px;
  background: var(--w-fill-light, #f4f5f9);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.step-card {
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--w-fill-light, #f4f5f9);
}

.step-technique {
  font-size: 13px;
  font-weight: 600;
  color: var(--w-text-color, #111827);
  margin-bottom: 4px;
}

.step-example {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
  line-height: 1.55;
}

.template-box {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 13px;
}

.template-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.template-label {
  font-weight: 600;
  color: var(--w-text-secondary, #6b7280);
}

.template-code {
  padding: 4px 10px;
  border-radius: 6px;
  background: var(--w-fill-light, #f3f4f6);
  color: var(--color-primary, #4827ec);
  font-weight: 600;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
</style>
