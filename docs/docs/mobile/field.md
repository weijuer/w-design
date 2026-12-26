# Field 输入框

移动端表单文本输入组件，支持必填星号、清除按钮、错误校验提示与多行文本域。

## 基础用法

```vue preview
<template>
  <div style="max-width: 390px; margin: 0 auto;">
    <WmCellGroup inset>
      <WmField v-model="username" label="用户名" placeholder="请输入用户名" clearable required />
      <WmField v-model="phone" label="手机号" type="tel" placeholder="请输入手机号" error-message="手机号格式有误" />
      <WmField v-model="bio" label="个人简介" type="textarea" placeholder="请输入简介" :maxlength="50" show-word-limit />
    </WmCellGroup>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { WmCellGroup, WmField } from 'w-design-mobile'

const username = ref('')
const phone = ref('1380013')
const bio = ref('')
</script>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `modelValue` | 输入值（`v-model`） | `string \| number` | `''` |
| `label` | 左侧文本 | `string` | `''` |
| `type` | 输入类型（支持 `textarea`） | `string` | `'text'` |
| `clearable` | 是否启用清除按钮 | `boolean` | `false` |
| `required` | 是否显示必填星号 | `boolean` | `false` |
| `errorMessage` | 底部错误提示 | `string` | `''` |
| `maxlength` | 最大输入长度 | `number` | `undefined` |
| `showWordLimit` | 是否显示字数统计 | `boolean` | `false` |
