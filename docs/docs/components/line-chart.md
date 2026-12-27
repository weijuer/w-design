# LineChart 折线与面积图 (Charts)

基于纯 SVG 构建的多系列折线图与面积趋势图，支持平滑贝塞尔曲线、渐变面积填充、十字准线悬浮联动图例及暗黑模式自动适配。

## 多系列趋势对比

```vue preview
<template>
  <div style="max-width: 720px;">
    <w-line-chart
      glass
      title="近 7 日 AI 助手调用量与成功数"
      :categories="['周一', '周二', '周三', '周四', '周五', '周六', '周日']"
      :series="series"
    />
  </div>
</template>

<script setup lang="ts">
import { WLineChart } from 'w-design-vue'

const series = [
  { name: '总调用量', data: [120, 168, 152, 210, 248, 232, 290] },
  { name: '成功响应', data: [114, 160, 147, 202, 240, 226, 282] }
]
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| title | 图表标题 | `string` | `''` |
| categories | X 轴类目标签 | `string[]` | `[]` |
| series | 折线系列数据 | `LineChartSeries[]` | `[]` |
| height | 图表画布高度（px） | `number` | `240` |
| smooth | 是否启用平滑曲线 | `boolean` | `true` |
| area | 是否显示渐变面积填充 | `boolean` | `true` |
| showDots | 是否常驻显示数据圆点 | `boolean` | `true` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |
