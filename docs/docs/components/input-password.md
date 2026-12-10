# InputPassword 密码输入框

带有密码显示/隐藏切换按钮的输入框，支持主题色、清空与禁用状态。

## 基础用法与可见性切换

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WInputPassword } from 'w-design-vue'

const pwd1 = ref('123456')
const pwd2 = ref('Secret@2026')
</script>

<template>
  <div class="demo-space">
    <WInputPassword
      v-model="pwd1"
      label="登录密码"
      placeholder="请输入密码"
      visibility-toggle
      autocomplete="current-password"
    />
    <WInputPassword
      v-model="pwd2"
      theme="primary"
      label="新密码"
      placeholder="支持主题色与清空"
      visibility-toggle
      clearable
      autocomplete="new-password"
    />
    <WInputPassword model-value="disabled" label="禁用状态" disabled />
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 360px;
}
</style>
```

## Props

继承 `WInput` 的全部属性（`model-value`、`label`、`placeholder`、`theme`、`size`、`clearable`、`disabled`、`invalid`、`error-message` 等），并扩展：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| visibility-toggle | `boolean` | `false` | 是否显示密码明文切换按钮 |
| icon | `object` | - | 自定义切换图标组件 |

## Slots

| 名称 | 说明 |
|------|------|
| icon | 自定义明文/密文切换图标 |
