# Input 输入框

通过鼠标或键盘输入字符，支持主题色、标签描述、校验提示、可清空与前后插槽。

## 基础用法与主题色

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WInput } from 'w-design-vue'

const val1 = ref('')
const val2 = ref('主题色高亮')
</script>

<template>
  <div class="demo-space">
    <WInput v-model="val1" label="用户名" placeholder="请输入用户名" clearable />
    <WInput
      v-model="val2"
      theme="primary"
      label="项目名称"
      description="支持主题色边框与辅助说明文案"
      clearable
    />
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 380px;
}
</style>
```

## 状态与尺寸

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WInput } from 'w-design-vue'

const email = ref('invalid-email')
</script>

<template>
  <div class="demo-space">
    <WInput size="small" placeholder="Small 尺寸" />
    <WInput size="default" placeholder="Default 尺寸" />
    <WInput size="large" placeholder="Large 尺寸" />
    <WInput disabled placeholder="禁用状态" />
    <WInput
      v-model="email"
      label="邮箱校验"
      invalid
      error-message="请输入正确的邮箱格式"
    />
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 380px;
}
</style>
```

## 前后插槽

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WInput, WIcon } from 'w-design-vue'

const url = ref('')
</script>

<template>
  <div class="demo-space">
    <WInput v-model="url" placeholder="请输入网址">
      <template #start>
        <WIcon name="search-outlined" />
      </template>
      <template #end>
        <span>.com</span>
      </template>
    </WInput>
  </div>
</template>

<style scoped>
.demo-space {
  max-width: 380px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `string \| number` | `''` | 绑定值（支持 `v-model`） |
| type | `string` | `'text'` | 原生输入框类型 |
| theme | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | - | 主题色风格 |
| size | `'tiny' \| 'small' \| 'default' \| 'medium' \| 'large'` | `'default'` | 输入框尺寸 |
| label | `string` | `''` | 标签文本 |
| description | `string` | `''` | 底部辅助说明 |
| placeholder | `string` | `''` | 占位文本 |
| clearable | `boolean` | `false` | 是否显示清空按钮 |
| disabled | `boolean` | `false` | 是否禁用 |
| readonly | `boolean` | `false` | 是否只读 |
| invalid | `boolean` | `false` | 是否处于校验失败状态 |
| error-message | `string` | `''` | 错误提示文案 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 输入值更新时触发 | `(value: string \| number)` |
| focus | 获得焦点时触发 | `(event: FocusEvent)` |
| blur | 失去焦点时触发 | `(event: FocusEvent)` |
| clear | 点击清空按钮时触发 | 无 |

## Slots

| 名称 | 说明 |
|------|------|
| start | 左侧前置内容/图标 |
| end | 右侧后置内容/图标 |
| description | 自定义描述内容 |
| error-message | 自定义错误提示内容 |
