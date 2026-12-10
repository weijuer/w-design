# Anchor 锚点

用于跳转到页面指定位置或监听滚动高亮当前章节。

## 基础用法

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WAnchor } from 'w-design-vue'

const active = ref('overview')
const items = [
  { key: 'overview', title: '概览介绍', href: '#anchor-overview' },
  {
    key: 'usage',
    title: '使用指南',
    href: '#anchor-usage',
    children: [
      { key: 'install', title: '安装依赖', href: '#anchor-install' },
      { key: 'theme', title: '主题配置', href: '#anchor-theme' }
    ]
  },
  { key: 'api', title: 'API 文档', href: '#anchor-api' }
]
</script>

<template>
  <div class="demo-layout">
    <WAnchor v-model="active" :items="items" />
    <div class="demo-sections">
      <div id="anchor-overview" class="demo-sec">概览介绍区域</div>
      <div id="anchor-usage" class="demo-sec">使用指南区域</div>
      <div id="anchor-install" class="demo-sec">安装依赖区域</div>
      <div id="anchor-theme" class="demo-sec">主题配置区域</div>
      <div id="anchor-api" class="demo-sec">API 文档区域</div>
    </div>
  </div>
</template>

<style scoped>
.demo-layout {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 20px;
}
.demo-sections {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.demo-sec {
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid var(--w-border-color, #e5e7eb);
  font-size: 13px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| items | `AnchorItem[]` | `[]` | 锚点目录配置（支持 `children` 嵌套） |
| model-value | `string` | `''` | 当前高亮锚点 Key（支持 `v-model`） |
| offset-top | `number` | `80` | 滚动监听偏移距离（px） |
| affix | `boolean` | `false` | 是否开启吸顶固定定位 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 高亮锚点变化时触发 | `(key: string)` |
| change | 点击或切换锚点时触发 | `(key: string)` |
