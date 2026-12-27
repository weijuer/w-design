# PricingCard 定价卡片 (Pro)

面向营销与 SaaS 定价模块的套餐卡片组件，支持推荐高亮态（`featured`）、徽标、功能权益对比与 Liquid Glass 质感。

## 基础用法

```vue preview
<script setup lang="ts">
import { WMessage, WPricingCard } from 'w-design-vue'
</script>

<template>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px;">
    <WPricingCard
      title="基础版"
      description="适合个人开发者与小型原型项目"
      price="0"
      button-text="免费开始"
      :features="[
        '全部 65+ PC 与移动端基础组件',
        '明暗主题与 5 套预设皮肤',
        { text: '企业级私有定制支持', included: false }
      ]"
      @select="WMessage.info('已选择基础版')"
    />
    <WPricingCard
      title="Pro 专业版"
      badge="最受欢迎"
      description="适合商用中后台与高并发数据应用"
      price="299"
      featured
      button-text="立即升级 Pro"
      :features="[
        '包含全部 Pro 级业务区块组件',
        '万级数据虚拟滚动与 O(1) 选态',
        '企业级私有定制与优先技术支持'
      ]"
      @select="WMessage.success('已选择 Pro 专业版')"
    />
  </div>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `title` | 套餐名称 | `string` | `''` |
| `description` | 套餐描述 | `string` | `''` |
| `price` | 价格数值 | `string \| number` | `'0'` |
| `currency` | 货币符号 | `string` | `'¥'` |
| `period` | 计费周期 | `string` | `'/月'` |
| `badge` | 右上角角标文案 | `string` | `''` |
| `featured` | 是否高亮推荐 | `boolean` | `false` |
| `features` | 权益列表 | `Array<string \| { text: string; included?: boolean }>` | `[]` |
| `buttonText` | 底部按钮文字 | `string` | `'立即订阅'` |
| `glass` | 是否启用 Liquid Glass 质感 | `boolean` | `true` |
