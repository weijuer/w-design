# Guide 漫游引导

常用于用户首次使用产品时，分步骤高亮引导核心功能区域。

## 基础用法与多步引导

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WGuide, WButton, message } from 'w-design-vue'

const show = ref(false)

const steps = [
  {
    target: '#guide-step-1',
    header: '第一步：开始创建',
    content: '点击此处可以新建项目或初始化工作区配置。'
  },
  {
    target: '#guide-step-2',
    header: '第二步：预览效果',
    content: '实时预览当前配置与主题配色效果。'
  },
  {
    target: '#guide-step-3',
    header: '第三步：发布上线',
    content: '确认无误后一键发布到生产环境。'
  }
]
</script>

<template>
  <div class="demo-container">
    <WButton type="primary" @click="show = true">开始漫游引导</WButton>
    <div class="demo-targets">
      <WButton id="guide-step-1">新建项目</WButton>
      <WButton id="guide-step-2" type="success">实时预览</WButton>
      <WButton id="guide-step-3" type="warning">发布上线</WButton>
    </div>
    <WGuide
      v-model="show"
      :steps="steps"
      direction="bottom"
      @finish="message.success('引导已完成！')"
      @close="message.info('已跳过引导')"
    />
  </div>
</template>

<style scoped>
.demo-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
.demo-targets {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `boolean` | `false` | 是否开启引导（支持 `v-model`） |
| steps | `Array<{ target: string \| HTMLElement; header?: string; content?: string; direction?: string }>` | `[]` | 引导步骤配置列表 |
| mask | `boolean` | `true` | 是否显示遮罩与聚光灯高亮 |
| direction | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | 引导卡片弹出方向 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 显隐变化时触发 | `(visible: boolean)` |
| change | 步骤切换时触发 | `(activeIndex: number)` |
| finish | 完成最后一步时触发 | 无 |
| close | 跳过或关闭引导时触发 | 无 |
