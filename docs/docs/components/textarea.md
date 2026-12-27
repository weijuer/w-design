# Textarea 多行文本域

用于输入多行文本内容，支持自动高度、字数统计、可清空与校验状态。

## 基础用法与字数统计

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTextarea } from 'w-design-vue'

const content = ref('这是一段支持字数统计与清空的文本内容。')
</script>

<template>
  <div class="demo-space">
    <WTextarea
      v-model="content"
      theme="primary"
      label="项目简介"
      placeholder="请输入项目描述..."
      :maxlength="120"
      show-count
      clearable
      rows="4"
    />
  </div>
</template>

<style scoped>
.demo-space {
  max-width: 460px;
}
</style>
```

## 禁用与校验失败状态

```vue preview
<script setup lang="ts">
import { WTextarea } from 'w-design-vue'
</script>

<template>
  <div class="demo-space">
    <WTextarea disabled placeholder="禁用状态的多行输入框" rows="3" />
    <WTextarea
      label="备注信息"
      invalid
      error-message="备注内容不能为空"
      placeholder="请输入备注"
      rows="3"
    />
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 460px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `string` | `''` | 绑定值（支持 `v-model`） |
| label | `string` | `undefined` | 标签文本 |
| placeholder | `string` | `undefined` | 占位提示 |
| rows | `string` | `'6'` | 文本域行数 |
| maxlength | `number \| string` | `undefined` | 最大字符数 |
| show-count | `boolean` | `false` | 是否显示字数统计 |
| clearable | `boolean` | `false` | 是否显示清空按钮 |
| autosize | `boolean \| object` | `true` | 是否自适应内容高度 |
| theme | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| ''` | `''` | 主题色 |
| disabled | `boolean` | `false` | 是否禁用 |
| readonly | `boolean` | `false` | 是否只读 |
| invalid | `boolean` | `false` | 是否处于校验失败状态 |
| error-message | `string` | `''` | 校验错误提示 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 文本更新时触发 | `(value: string)` |
| clear | 点击清空按钮时触发 | 无 |
| press-enter | 按下回车时触发 | `(event: KeyboardEvent)` |
