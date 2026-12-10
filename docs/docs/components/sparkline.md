# Sparkline 迷你趋势图

用于展示紧凑型指标走势（面积图、折线图、柱状图），常用于数据卡片、表格行内趋势和后台监控面板。

## 基础用法

支持 `area`（默认面积图）、`line`（折线图）与 `bar`（迷你柱状图）三种形态，并内置语义色与悬停交互点。

```vue preview
<script setup lang="ts">
import { WCard, WSparkline } from 'w-design-vue'
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
    <WCard>
      <div style="font-size: 12px; color: var(--color-contrast-medium); margin-bottom: 6px;">面积趋势（Primary）</div>
      <WSparkline :data="[24, 38, 32, 54, 48, 72, 68, 92]" type="area" color="primary" />
    </WCard>
    <WCard>
      <div style="font-size: 12px; color: var(--color-contrast-medium); margin-bottom: 6px;">折线走势（Success）</div>
      <WSparkline :data="[12, 18, 25, 22, 36, 44, 41, 59]" type="line" color="success" />
    </WCard>
    <WCard>
      <div style="font-size: 12px; color: var(--color-contrast-medium); margin-bottom: 6px;">迷你柱状（Warning）</div>
      <WSparkline :data="[18, 30, 26, 45, 38, 52, 64, 58]" type="bar" color="warning" />
    </WCard>
  </div>
</template>
```

## 折线与自定义颜色

关闭 `smooth` 可切换为锐利折线，并通过 `color` 传入任意 CSS 品牌色。

```vue preview
<script setup lang="ts">
import { WSparkline } from 'w-design-vue'
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px;">
    <WSparkline :data="[10, 42, 28, 66, 52, 84, 70]" type="area" color="#ff2442" :height="56" />
    <WSparkline :data="[10, 42, 28, 66, 52, 84, 70]" type="line" :smooth="false" color="#07c160" :height="56" />
  </div>
</template>
```

## 自媒体指标卡

Sparkline 适合展示近期走势，不替代带坐标轴的完整图表。下面用无坐标轴的迷你趋势补充阅读量、互动率等关键指标，并为每个图提供独立的无障碍名称。

```vue preview
<script setup lang="ts">
import { WSparkline } from 'w-design-vue'

const metrics = [
  { label: '近 7 日阅读量', value: '128.6 万', change: '+18.4%', tone: 'success' as const, data: [38, 42, 40, 55, 51, 68, 76] },
  { label: '互动率', value: '8.32%', change: '+0.7%', tone: 'primary' as const, data: [6.5, 6.8, 6.6, 7.4, 7.2, 7.9, 8.3] },
  { label: '新增粉丝', value: '2,408', change: '-3.2%', tone: 'warning' as const, data: [45, 52, 48, 61, 55, 50, 47] }
]
</script>

<template>
  <div class="metric-grid">
    <article v-for="metric in metrics" :key="metric.label" class="metric-card">
      <div class="metric-card__heading">
        <span>{{ metric.label }}</span>
        <strong>{{ metric.value }}</strong>
      </div>
      <WSparkline :data="metric.data" type="area" :color="metric.tone" :aria-label="`${metric.label}趋势`" :height="48" />
      <span class="metric-card__change">较上周 {{ metric.change }}</span>
    </article>
  </div>
</template>

<style scoped>
.metric-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
.metric-card { display: grid; gap: 10px; padding: 14px; border: 1px solid var(--w-border-color-default, #e5e7eb); border-radius: 12px; }
.metric-card__heading { display: grid; gap: 4px; color: var(--color-contrast-medium, #6b7280); font-size: 13px; }
.metric-card__heading strong { color: var(--color-contrast-higher, #111827); font-size: 20px; }
.metric-card__change { color: var(--color-contrast-medium, #6b7280); font-size: 12px; }
</style>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| data | 数据序列 | `number[]` | — |
| type | 图表形态 | `'area' \| 'line' \| 'bar'` | `'area'` |
| color | 语义色或自定义颜色 | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info' \| string` | `'primary'` |
| height | 图表高度（px） | `number` | `44` |
| strokeWidth | 线条宽度（px） | `number` | `2` |
| smooth | 是否使用平滑贝塞尔曲线 | `boolean` | `true` |
| showDot | 是否显示终点/悬停圆点 | `boolean` | `true` |
| ariaLabel | 无障碍标签 | `string` | `'趋势迷你图'` |
