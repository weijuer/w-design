<script setup lang="ts">
import { ref } from 'vue'
import {
  WButton,
  WCard,
  WColorPicker,
  WForm,
  WFormItem,
  WMessage,
  WSegmented,
  WSelect,
  WSwitch
} from 'w-design-vue'
import { useAppStore } from '@/stores/app'
import { useMediaStore } from '@/stores/media'

defineOptions({ name: 'SystemSettingsPage' })

const appStore = useAppStore()
const mediaStore = useMediaStore()

const refreshInterval = ref('5m')
const aiTone = ref('干货实用')
const autoCoverCheck = ref(true)

const colorPresets = [
  { label: '经典紫', value: '#4827ec' },
  { label: '小红书红', value: '#ff2442' },
  { label: '微信绿', value: '#07c160' },
  { label: '科技蓝', value: '#1890ff' },
  { label: '琥珀橙', value: '#fa9d3b' }
]

const saveSettings = () => {
  WMessage.success('运营工作台偏好已保存')
}
</script>

<template>
  <div class="media-page">
    <div class="media-page-header">
      <div>
        <h2 class="media-page-title">工作台与主题设置</h2>
        <p class="media-page-subtitle">自定义品牌主色、暗黑模式、安全水印与热点雷达抓取策略。</p>
      </div>
    </div>

    <div class="media-grid-2">
      <WCard>
        <template #header><strong>视觉与主题定制</strong></template>
        <WForm label-width="110px">
          <WFormItem label="暗黑模式">
            <WSwitch v-model="appStore.isDark" type="primary" />
          </WFormItem>
          <WFormItem label="安全水印">
            <WSwitch v-model="mediaStore.watermarkEnabled" type="primary" />
          </WFormItem>
          <WFormItem label="品牌主题色">
            <div class="color-swatches">
              <button
                v-for="c in colorPresets"
                :key="c.value"
                type="button"
                class="color-swatch"
                :class="{ 'is-active': appStore.brandColor === c.value }"
                :style="{ background: c.value }"
                :title="c.label"
                @click="appStore.brandColor = c.value"
              />
              <WColorPicker v-model="appStore.brandColor" />
            </div>
          </WFormItem>
        </WForm>
      </WCard>

      <WCard>
        <template #header><strong>自动化运营偏好</strong></template>
        <WForm label-width="120px">
          <WFormItem label="热点雷达频率">
            <WSelect v-model="refreshInterval" style="width: 200px">
              <option value="1m">每 1 分钟（高频监控）</option>
              <option value="5m">每 5 分钟（推荐）</option>
              <option value="15m">每 15 分钟</option>
            </WSelect>
          </WFormItem>
          <WFormItem label="AI 改写默认语气">
            <WSegmented
              v-model="aiTone"
              :options="['干货实用', '犀利观点', '温暖共鸣']"
              size="small"
            />
          </WFormItem>
          <WFormItem label="发布前敏感词检测">
            <WSwitch v-model="autoCoverCheck" type="success" />
          </WFormItem>
          <WFormItem>
            <WButton type="primary" @click="saveSettings">保存配置</WButton>
          </WFormItem>
        </WForm>
      </WCard>
    </div>
  </div>
</template>

<style scoped>
.color-swatches {
  display: flex;
  gap: 10px;
}

.color-swatch {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  transition: transform 0.2s;
}

.color-swatch:hover {
  transform: scale(1.1);
}

.color-swatch.is-active {
  border-color: var(--w-text-color, #111827);
  box-shadow: 0 0 0 2px #ffffff inset;
}
</style>
