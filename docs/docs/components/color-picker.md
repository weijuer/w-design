# ColorPicker 颜色选择器

用于颜色选取与预览，支持预设色板、色值文本展示与禁用状态。

## 基础用法与预设色板

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WColorPicker } from 'w-design-vue'

const color = ref('#4827ec')
const presets = ['#4827ec', '#52c41a', '#faad14', '#ff4d4f', '#1890ff', '#7c3aed']
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <WColorPicker v-model="color" :presets="presets" />
      <WColorPicker v-model="color" :show-text="false" />
      <WColorPicker model-value="#52c41a" disabled />
    </div>
    <div class="demo-preview">
      <span>当前选中色值：</span>
      <span class="demo-swatch" :style="{ backgroundColor: color }" />
      <code>{{ color }}</code>
    </div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.demo-row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.demo-preview {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
.demo-swatch {
  display: inline-block;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1px solid var(--w-border-color, #e5e7eb);
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `string` | `'#4827ec'` | 绑定颜色值（支持 `v-model`） |
| presets | `string[]` | `[]` | 预设颜色列表 |
| show-text | `boolean` | `true` | 是否显示色值文本 |
| disabled | `boolean` | `false` | 是否禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 颜色变化时触发 | `(color: string)` |
| change | 颜色变化时触发 | `(color: string)` |
