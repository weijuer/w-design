# Checkbox 多选框

在一组备选项中进行多选，支持主题色、半选状态、多选组与横向/纵向排列。

## 基础用法与主题色

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WCheckbox } from 'w-design-vue'

const checked = ref(true)
</script>

<template>
  <div class="demo-row">
    <WCheckbox v-model="checked" type="primary">主题色 ({{ checked }})</WCheckbox>
    <WCheckbox default-checked type="success">成功</WCheckbox>
    <WCheckbox default-checked type="warning">警告</WCheckbox>
    <WCheckbox default-checked type="danger">危险</WCheckbox>
    <WCheckbox indeterminate type="primary">半选状态</WCheckbox>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## 多选框组

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WCheckbox, WCheckboxGroup } from 'w-design-vue'

const list = ref(['vue', 'ts'])
</script>

<template>
  <div class="demo-col">
    <WCheckboxGroup v-model="list" label="技术栈选择" type="primary">
      <WCheckbox value="vue">Vue 3</WCheckbox>
      <WCheckbox value="ts">TypeScript</WCheckbox>
      <WCheckbox value="vite">Vite</WCheckbox>
    </WCheckboxGroup>
    <div class="demo-value">已选中：{{ list.join(', ') || '无' }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.demo-value {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 禁用状态

```vue preview
<script setup lang="ts">
import { WCheckbox } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WCheckbox disabled>禁用未选中</WCheckbox>
    <WCheckbox disabled default-checked type="primary">禁用已选中</WCheckbox>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}
</style>
```

## Props

### WCheckbox Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `boolean` | - | 是否选中（支持 `v-model`） |
| default-checked | `boolean` | `false` | 默认是否选中 |
| value | `string \| number \| boolean` | - | 在 `WCheckboxGroup` 中的选项值 |
| type | `'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | `'primary'` | 主题色类型 |
| size | `'tiny' \| 'small' \| 'default' \| 'medium' \| 'large'` | `'default'` | 尺寸 |
| indeterminate | `boolean` | `false` | 是否为半选状态 |
| disabled | `boolean` | `false` | 是否禁用 |

### WCheckboxGroup Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `Array<string \| number>` | `[]` | 选中项的值数组（支持 `v-model`） |
| label | `string` | `''` | 分组标题 |
| orientation | `'horizontal' \| 'vertical'` | `'horizontal'` | 排列方向 |
| type | `'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | `'primary'` | 统一主题色 |
| disabled | `boolean` | `false` | 是否整组禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 绑定值变化时触发 | `(value: boolean \| Array)` |
| change | 状态变化时触发 | `(value: boolean \| Array)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 复选框文本 |
| icon | 自定义勾选图标 |
