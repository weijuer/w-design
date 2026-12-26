# Progress & CountDown 进度条与倒计时

用于移动端任务进度展示与秒杀/活动倒计时，支持自定义主题色、文字标识与毫秒级倒计时格式化。

## 动态进度与倒计时

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmButton, WmCountDown, WmProgress, WmSpace } from 'w-design-mobile'

const pct = ref(68)
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; padding: 12px;">
    <WmProgress :percentage="pct" />
    <WmProgress :percentage="45" color="#07c160" pivot-text="进行中" />
    <WmProgress :percentage="88" color="#faad14" :show-pivot="false" />

    <WmSpace>
      <WmButton size="small" @click="pct = Math.max(0, pct - 15)">减少</WmButton>
      <WmButton type="primary" size="small" @click="pct = Math.min(100, pct + 15)">增加</WmButton>
    </WmSpace>

    <div style="display: flex; align-items: center; gap: 12px;">
      <span style="font-size: 13px; color: var(--w-text-secondary, #64748b);">活动倒计时：</span>
      <WmCountDown :time="30 * 60 * 60 * 1000" format="DD 天 HH:mm:ss" />
    </div>
  </div>
</template>
```

## API 参考

### WmProgress Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `percentage` | 进度百分比（0-100） | `number` | `0` |
| `color` | 进度条颜色 | `string` | `var(--color-primary)` |
| `pivotText` | 进度文字内容 | `string` | `''` |
| `showPivot` | 是否显示进度文字 | `boolean` | `true` |

### WmCountDown Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `time` | 倒计时时长，单位毫秒 | `number` | `0` |
| `format` | 时间格式（`DD`、`HH`、`mm`、`ss`） | `string` | `'HH:mm:ss'` |
