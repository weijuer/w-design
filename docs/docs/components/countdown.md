# Countdown 倒计时

用于展示实时倒计时，支持自定义时间格式、前缀/后缀与结束回调。

## 基础用法与自定义格式

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WCountdown, WSpace, WButton } from 'w-design-vue'

const target = ref(Date.now() + 1000 * 60 * 60 * 24 * 2 + 1000 * 35)
const shortTarget = ref(Date.now() + 1000 * 15)

const resetShort = () => {
  shortTarget.value = Date.now() + 1000 * 15
}
</script>

<template>
  <WSpace :size="32" wrap align="center">
    <WCountdown title="活动剩余时间" :value="target" format="DD 天 HH 时 mm 分 ss 秒" />
    <div>
      <WCountdown title="验证码重发" :value="shortTarget" format="ss" suffix="秒后重试" />
      <WButton size="small" style="margin-top: 8px" @click="resetShort">重新计时</WButton>
    </div>
  </WSpace>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| value | `number \| Date` | `0` | 目标时间戳或 `Date` 对象 |
| format | `string` | `'HH:mm:ss'` | 格式化模板（支持 `DD`、`HH`、`mm`、`ss`） |
| title | `string` | `''` | 倒计时标题 |
| prefix | `string` | `''` | 前缀文本 |
| suffix | `string` | `''` | 后缀文本 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| finish | 倒计时结束时触发 | 无 |
| change | 剩余毫秒数变化时触发 | `(remainMs: number)` |
