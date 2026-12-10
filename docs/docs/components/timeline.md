# Timeline 时间轴

垂直展示的时间流信息，支持节点主题色、正序/倒序排列与自定义节点。

## 基础用法与倒序切换

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTimeline, WTimelineItem, WButton } from 'w-design-vue'

const reverse = ref(false)
</script>

<template>
  <div class="demo-col">
    <div>
      <WButton type="primary" size="small" @click="reverse = !reverse">
        {{ reverse ? '切换正序' : '切换倒序' }}
      </WButton>
    </div>
    <WTimeline :reverse="reverse">
      <WTimelineItem timestamp="2026-12-01" type="primary">创建项目仓库</WTimelineItem>
      <WTimelineItem timestamp="2026-12-03" type="success">完成核心组件架构</WTimelineItem>
      <WTimelineItem timestamp="2026-12-05" type="warning">暗黑主题与 Token 适配</WTimelineItem>
      <WTimelineItem timestamp="2026-12-08" type="info">文档站点全面验证</WTimelineItem>
    </WTimeline>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
</style>
```

## 时间戳位置与自定义颜色

```vue preview
<script setup lang="ts">
import { WTimeline, WTimelineItem } from 'w-design-vue'
</script>

<template>
  <WTimeline>
    <WTimelineItem timestamp="10:00" placement="top" color="#8b5cf6">
      时间戳位于上方（自定义节点色）
    </WTimelineItem>
    <WTimelineItem timestamp="14:30" type="danger">
      高优先级告警处理
    </WTimelineItem>
  </WTimeline>
</template>
```

## Props

### WTimeline Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| reverse | `boolean` | `false` | 是否倒序排列 |

### WTimelineItem Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| timestamp | `string` | `''` | 时间戳文本 |
| hide-timestamp | `boolean` | `false` | 是否隐藏时间戳 |
| placement | `'top' \| 'bottom'` | `'bottom'` | 时间戳位置 |
| type | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'primary'` | 节点类型颜色 |
| color | `string` | `''` | 自定义节点颜色 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 节点内容 |
| dot | 自定义节点圆点图标 |
