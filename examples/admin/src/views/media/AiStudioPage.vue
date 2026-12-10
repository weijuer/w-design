<script setup lang="ts">
import { ref } from 'vue'
import {
  WAlert,
  WButton,
  WCard,
  WChip,
  WForm,
  WFormItem,
  WInput,
  WMessage,
  WSegmented,
  WSnippet,
  WTab,
  WTabs,
  WTagInput,
  WTextarea
} from 'w-design-vue'
import { useMediaStore } from '@/stores/media'

defineOptions({ name: 'AiStudioPage' })

const mediaStore = useMediaStore()

const topic = ref('AI Agent 个人工作流自动化实测：1人顶一个团队')
const tone = ref('干货实用')
const previewTab = ref(0)
const tags = ref(['AI工作流', '效率革命', '一人公司', '自媒体干货'])
const draftBody = ref(
  '还在每天花 2 小时整理各平台选题和周报？今天实测一套 0 成本 AI Agent 自动化流：\n\n1. 定时抓取全网 7 大平台热榜；\n2. 自动提炼 3 秒黄金钩子与结构模板；\n3. 一键生成小红书图文 + 公众号深度长文 + 抖音口播脚本。\n\n评论区扣【工作流】，直接把完整配置清单发给你！'
)

const generatedTitle = ref('别再盲目熬夜做选题了！这套 AI 自动化流让你准点下班')

const regenerateCopy = () => {
  const toneMap: Record<string, string> = {
    干货实用: '别再盲目熬夜做选题了！这套 AI 自动化流让你准点下班',
    犀利观点: '90% 的自媒体人，正在被低效的手动选题悄悄淘汰',
    温暖共鸣: '把重复劳动交给 AI，把真正的热爱与思考留给自己'
  }
  generatedTitle.value = toneMap[tone.value] || generatedTitle.value
  WMessage.success(`已按「${tone.value}」风格完成多端适配改写`)
}

const pushToSchedule = () => {
  mediaStore.schedulePublish({
    title: generatedTitle.value,
    format: '图文',
    platforms: ['xiaohongshu', 'wechat', 'douyin'],
    publishTime: '2026-12-11 20:00'
  })
  WMessage.success('已一键推送至「发布历史与排期」定时队列！')
}
</script>

<template>
  <div class="media-page">
    <div class="media-page-header">
      <div>
        <h2 class="media-page-title">
          AI 创作工作台
          <WChip type="primary" size="small" flat>一稿多端智能适配</WChip>
        </h2>
        <p class="media-page-subtitle">
          输入核心选题，一键生成适配小红书、公众号与抖音口播的差异化文案，并实时预览呈现效果。
        </p>
      </div>
      <div class="media-toolbar__group">
        <WButton @click="regenerateCopy">AI 智能润色</WButton>
        <WButton type="primary" @click="pushToSchedule">一键推送至排期</WButton>
      </div>
    </div>

    <div class="media-grid-2">
      <WCard>
        <template #header><strong>创作编辑器</strong></template>
        <WForm label-width="84px">
          <WFormItem label="核心选题">
            <WInput v-model="topic" />
          </WFormItem>
          <WFormItem label="生成标题">
            <WInput v-model="generatedTitle" />
          </WFormItem>
          <WFormItem label="表达风格">
            <WSegmented
              v-model="tone"
              :options="['干货实用', '犀利观点', '温暖共鸣']"
              size="small"
            />
          </WFormItem>
          <WFormItem label="正文草稿">
            <WTextarea v-model="draftBody" :rows="7" />
          </WFormItem>
          <WFormItem label="话题标签">
            <WTagInput v-model="tags" :max="8" />
          </WFormItem>
        </WForm>
        <WAlert
          type="success"
          title="合规预检通过"
          description="未检测到违规极限词或敏感引流词，可放心分发。"
        />
      </WCard>

      <WCard>
        <template #header><strong>多平台实时预览</strong></template>
        <WTabs v-model="previewTab">
          <WTab title="小红书图文">
            <div class="preview-box">
              <div class="preview-cover">
                <span class="preview-cover__badge">XHS · 首图预览</span>
                <h4>{{ generatedTitle }}</h4>
              </div>
              <p class="preview-text">{{ draftBody }}</p>
              <div class="preview-tags">
                <WChip v-for="t in tags" :key="t" size="small" type="danger" flat>#{{ t }}</WChip>
              </div>
            </div>
          </WTab>
          <WTab title="公众号长文">
            <div class="preview-box">
              <h3 class="mp-title">{{ generatedTitle }}</h3>
              <div class="mp-meta">媒界深度观察 · 原创 · 2026-12-10</div>
              <p class="preview-text">{{ draftBody }}</p>
            </div>
          </WTab>
          <WTab title="抖音口播提词器">
            <div class="preview-box">
              <div class="teleprompter">
                <div class="teleprompter__hook">【0-3秒黄金钩子】{{ generatedTitle }}</div>
                <p class="teleprompter__body">{{ draftBody }}</p>
              </div>
              <WSnippet :text="`${generatedTitle}\n${draftBody}`" />
            </div>
          </WTab>
        </WTabs>
      </WCard>
    </div>
  </div>
</template>

<style scoped>
.preview-box {
  padding-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.preview-cover {
  padding: 22px 18px;
  border-radius: 12px;
  background: linear-gradient(135deg, #ff2442 0%, #7c3aed 100%);
  color: #ffffff;
}

.preview-cover__badge {
  display: inline-block;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.25);
  margin-bottom: 8px;
}

.preview-cover h4 {
  margin: 0;
  font-size: 17px;
  line-height: 1.45;
}

.preview-text {
  margin: 0;
  white-space: pre-line;
  font-size: 13px;
  line-height: 1.7;
  color: var(--w-text-color, #1f2937);
}

.preview-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mp-title {
  margin: 0;
  font-size: 18px;
}

.mp-meta {
  font-size: 12px;
  color: var(--w-text-secondary, #6b7280);
}

.teleprompter {
  padding: 16px;
  border-radius: 12px;
  background: #0f172a;
  color: #f8fafc;
}

.teleprompter__hook {
  font-size: 14px;
  font-weight: 700;
  color: #fbbf24;
  margin-bottom: 8px;
}

.teleprompter__body {
  margin: 0;
  white-space: pre-line;
  font-size: 14px;
  line-height: 1.75;
}
</style>
