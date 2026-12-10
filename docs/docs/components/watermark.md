# Watermark 水印

为页面或容器区域叠加安全水印，支持单行/多行文本、旋转角度与间距配置。

## 基础用法与多行水印

```vue preview
<script setup lang="ts">
import { WWatermark } from 'w-design-vue'
</script>

<template>
  <WWatermark :content="['W.Design Vue', '内部机密文档']" :font-size="13">
    <div class="demo-panel">
      <h4>机密业务报表区域</h4>
      <p>水印层通过 Canvas 生成平铺图案并设置 pointer-events: none，不影响下方内容的正常点击与文本选中。</p>
    </div>
  </WWatermark>
</template>

<style scoped>
.demo-panel {
  height: 180px;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid var(--w-border-color, #e5e7eb);
  background: var(--w-bg-color, #ffffff);
}
.demo-panel h4 {
  margin: 0 0 8px;
}
.demo-panel p {
  margin: 0;
  font-size: 14px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| content | `string \| string[]` | `'W.Design Vue'` | 水印文案（支持数组多行） |
| font-size | `number` | `14` | 字体大小（px） |
| color | `string` | `'rgba(128, 128, 128, 0.2)'` | 水印文字颜色 |
| rotate | `number` | `-22` | 旋转角度（deg） |
| gap | `[number, number]` | `[96, 80]` | 水印水平与垂直间距 |
| z-index | `number` | `9` | 水印层层级 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 需要添加水印的内容区域 |
