# Statistic 统计数值

展示统计数值、千分位格式、精度控制与前后缀指标。

## 基础用法

```vue preview
<script setup lang="ts">
import { WStatistic } from 'w-design-vue'
</script>

<template>
  <div class="demo-grid">
    <WStatistic title="活跃用户数" :value="112893" />
    <WStatistic title="账户余额" :value="26845.5" :precision="2" prefix="¥" />
    <WStatistic
      title="月度增长率"
      :value="18.6"
      :precision="1"
      suffix="%"
      :value-style="{ color: 'var(--color-success, #52c41a)' }"
    />
    <WStatistic
      title="品牌主题指标"
      :value="98.4"
      suffix="分"
      :value-style="{ color: 'var(--color-primary, #4827ec)' }"
    />
  </div>
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | `string` | `''` | 数值标题 |
| value | `number \| string` | `0` | 数值内容 |
| precision | `number` | `undefined` | 小数保留位数 |
| prefix | `string` | `''` | 前缀文本 |
| suffix | `string` | `''` | 后缀文本 |
| group-separator | `string` | `','` | 千分位分隔符 |
| value-style | `CSSProperties` | `undefined` | 自定义数值样式 |

## Slots

| 名称 | 说明 |
|------|------|
| title | 自定义标题 |
| prefix | 自定义前缀 |
| suffix | 自定义后缀 |
