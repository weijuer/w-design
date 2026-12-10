# TagInput 标签输入框

用于在输入框内动态录入、删除和展示多个标签项，支持最大数量限制、去重与一键清空。

## 基础用法与数量限制

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTagInput } from 'w-design-vue'

const tags = ref(['Vue 3', 'TypeScript', 'Design System'])
const limitedTags = ref(['前端', '组件库'])
</script>

<template>
  <div class="demo-col">
    <WTagInput v-model="tags" placeholder="输入关键词后按 Enter 或逗号添加" />
    <WTagInput v-model="limitedTags" :max="4" type="success" placeholder="最多添加 4 个标签" />
    <WTagInput :model-value="['只读标签', '禁用态']" disabled />
    <div class="demo-info">当前标签：{{ tags.join(', ') || '无' }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 440px;
}
.demo-info {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `string[]` | `[]` | 标签数组（支持 `v-model`） |
| placeholder | `string` | `'输入标签后按回车添加'` | 占位文本 |
| max | `number` | `undefined` | 允许添加的最大标签数量 |
| allow-duplicates | `boolean` | `false` | 是否允许重复标签 |
| clearable | `boolean` | `true` | 是否显示一键清空按钮 |
| disabled | `boolean` | `false` | 是否禁用 |
| type | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'primary'` | 标签语义色 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 标签集合变化时触发 | `(tags: string[])` |
| change | 标签集合变化时触发 | `(tags: string[])` |
| add | 新增标签时触发 | `(tag: string)` |
| remove | 移除标签时触发 | `(tag: string, index: number)` |
