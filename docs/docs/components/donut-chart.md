# DonutChart 环形分布图 (Charts)

基于纯 SVG 构建的环形分布图组件，支持中心总计与动态百分比联动、图例双向悬停高亮、自定义中心插槽与 Liquid Glass 质感。

## 基础用法

```vue preview
<template>
  <div style="max-width: 560px;">
    <w-donut-chart
      glass
      title="本月 Token 消耗分布（百万）"
      center-label="总消耗"
      :data="data"
      @select="onSelect"
    />
  </div>
</template>

<script setup lang="ts">
import { WDonutChart, WMessage } from 'w-design-vue'

const data = [
  { label: '对话问答', value: 420 },
  { label: '文档总结', value: 260 },
  { label: '代码生成', value: 195 },
  { label: '图像分析', value: 125 }
]

const onSelect = (item: { label: string; value: number }) => {
  WMessage.info(`${item.label}：${item.value}M`)
}
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| title | 图表标题 | `string` | `''` |
| data | 扇区数据数组 | `DonutChartDatum[]` | `[]` |
| size | 环形图尺寸（px） | `number` | `180` |
| thickness | 圆环线宽（px） | `number` | `22` |
| centerLabel | 中心默认副标题 | `string` | `'总计'` |
| centerValue | 中心默认主数值（默认自动求和） | `string \| number` | `''` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| select | 点击扇区或图例时触发 | `(item: DonutChartDatum, index: number)` |

### Slots

| 插槽名 | 说明 |
|---|---|
| center | 自定义环形中心展示内容 |
