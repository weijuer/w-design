# PC 组件总览 Components

`w-design-vue` 提供 **60+ 企业级桌面端组件**，统一使用 **`W` 组件前缀**、**`w-` BEM 样式前缀** 与 **`_common/_root.scss` 三层设计令牌**，全面支持暗黑模式、Liquid Glass 液态玻璃质感、SSR 渲染与 WCAG 无障碍访问。

## 组件分类导览

<div class="w-hero-bento">
  <div class="w-hero-card">
    <span class="w-hero-card__eyebrow">基础与布局</span>
    <h3 class="w-hero-card__title">Button / Icon / Layout / Card</h3>
    <p class="w-hero-card__desc">按钮、50+ 矢量图标、24 栅格、页面容器、卡片、分割线与滚动阴影。</p>
  </div>
  <div class="w-hero-card">
    <span class="w-hero-card__eyebrow">表单录入</span>
    <h3 class="w-hero-card__title">Form / Input / DatePicker / Select</h3>
    <p class="w-hero-card__desc">支持校验表单、区间日期与时间选择器、自定义颜色选择器与文件上传。</p>
  </div>
  <div class="w-hero-card">
    <span class="w-hero-card__eyebrow">反馈与导航</span>
    <h3 class="w-hero-card__title">Modal / Drawer / Table / Tree</h3>
    <p class="w-hero-card__desc">支持函数式调用的消息/弹窗、级联复选框树、动态排序表格与滑动分段控制器。</p>
  </div>
</div>

## 全量组件演示

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WAlert, WButton, WCard, WChip, WMessage, WSegmented } from 'w-design-vue'

const tab = ref('all')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 14px;">
    <WAlert type="info" title="统一三层 Design Tokens：点击右上角颜色圆点可实时切换全站主题色。" />
    <WCard title="组件库能力矩阵">
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <WSegmented v-model="tab" :options="[{ label: '全部组件', value: 'all' }, { label: 'Liquid Glass', value: 'glass' }, { label: '函数式 API', value: 'api' }]" />
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          <WButton type="primary" size="small" @click="WMessage.success('WMessage 调用成功')">触发 Message</WButton>
          <WButton glass size="small">液态玻璃按钮</WButton>
          <WChip theme="success">SSR 安全</WChip>
          <WChip theme="primary">暗黑适配</WChip>
        </div>
      </div>
    </WCard>
  </div>
</template>
```
