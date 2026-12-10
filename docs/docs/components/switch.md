# Switch 开关

表示两种相互对立的状态间的切换，多用于触发「开/关」。

## 基础用法与主题色

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSwitch } from 'w-design-vue'

const enabled = ref(true)
</script>

<template>
  <div class="demo-row">
    <WSwitch v-model="enabled" type="primary" />
    <WSwitch default-checked type="success" />
    <WSwitch default-checked type="warning" />
    <WSwitch default-checked type="danger" />
    <WSwitch default-checked type="info" />
    <span class="demo-state">当前状态：{{ enabled ? '开启' : '关闭' }}</span>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  align-items: center;
}
.demo-state {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 尺寸、文字与禁用状态

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSwitch } from 'w-design-vue'

const val = ref(true)
</script>

<template>
  <div class="demo-row">
    <WSwitch v-model="val" type="primary" size="small" />
    <WSwitch v-model="val" type="primary" size="default" />
    <WSwitch v-model="val" type="primary" size="large" />
    <WSwitch v-model="val" type="primary">
      <template #on>开</template>
      <template #off>关</template>
    </WSwitch>
    <WSwitch loading type="primary" />
    <WSwitch disabled default-checked type="primary" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `boolean` | `false` | 绑定值（支持 `v-model`） |
| default-checked | `boolean` | `false` | 默认是否选中 |
| type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | `''` | 主题色类型 |
| size | `number \| 'default' \| 'small' \| 'medium' \| 'large'` | `''` | 开关尺寸 |
| loading | `boolean` | `false` | 加载中状态 |
| disabled | `boolean` | `false` | 是否禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 状态改变时触发 | `(value: boolean)` |
| change | 状态改变时触发 | `(value: boolean)` |

## Slots

| 名称 | 说明 |
|------|------|
| on | 开启状态的文字/图标 |
| off | 关闭状态的文字/图标 |
| thumb-icon | 滑块内部图标（参数 `{ isChecked }`） |
