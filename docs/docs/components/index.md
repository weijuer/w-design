# PC 组件总览 Components

`w-design-vue` 提供 **65+ 企业级桌面端组件**，统一使用 **`W` 组件前缀**、**`w-` BEM 样式前缀** 与 **`_common/_root.scss` 三层设计令牌**，全面支持暗黑模式、Liquid Glass 液态玻璃质感、万级大数据虚拟滚动、SSR 渲染与 WCAG 无障碍访问。

## 组件分类导览

<div class="w-hero-bento">
  <div class="w-hero-card">
    <span class="w-hero-card__eyebrow">基础与布局</span>
    <h3 class="w-hero-card__title">Button / Icon / Splitter / FloatButton</h3>
    <p class="w-hero-card__desc">按钮、50+ 矢量图标、可拖拽分栏面板、Liquid Glass 悬浮按钮与 24 栅格布局。</p>
  </div>
  <div class="w-hero-card">
    <span class="w-hero-card__eyebrow">表单录入</span>
    <h3 class="w-hero-card__title">Form / DatePicker / ColorPicker / Transfer</h3>
    <p class="w-hero-card__desc">支持校验表单、区间日期与时间选择器、自研颜色选择器、穿梭框与提及输入。</p>
  </div>
  <div class="w-hero-card">
    <span class="w-hero-card__eyebrow">大数据与反馈</span>
    <h3 class="w-hero-card__title">Table / Tree / VirtualList / Command</h3>
    <p class="w-hero-card__desc">支持万级虚拟滚动与 O(1) 反选的表格/树控件、虚拟列表、命令面板与函数式弹窗。</p>
  </div>
</div>

## 全量特色能力矩阵演示

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import {
  WAlert,
  WButton,
  WCard,
  WChip,
  WMessage,
  WSegmented,
  WSparkline,
  WSplitter,
  WStatistic,
  WWatermark
} from 'w-design-vue'

const tab = ref('overview')
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 14px;">
    <WAlert type="info" title="统一三层 Design Tokens：点击右上角颜色圆点可实时切换全站主题色。" />
    <WCard title="组件库核心特色">
      <div style="display: flex; flex-direction: column; gap: 14px;">
        <WSegmented
          v-model="tab"
          :options="[
            { label: '核心特性', value: 'overview' },
            { label: '分栏与水印', value: 'splitter' },
            { label: '趋势与指标', value: 'metrics' }
          ]"
        />

        <div v-if="tab === 'overview'" style="display: flex; flex-wrap: wrap; gap: 8px;">
          <WButton type="primary" size="small" @click="WMessage.success('WMessage 函数式调用成功')">触发 Message</WButton>
          <WButton glass size="small">液态玻璃按钮</WButton>
          <WChip theme="success">万级虚拟滚动</WChip>
          <WChip theme="primary">O(1) Set 选态</WChip>
          <WChip theme="warning">SSR 安全</WChip>
        </div>

        <div v-else-if="tab === 'splitter'" style="height: 140px;">
          <WWatermark content="W Design 5.0">
            <WSplitter :model-value="40">
              <template #first><div style="padding: 12px;">可拖拽左侧分栏</div></template>
              <template #second><div style="padding: 12px;">右侧内容区（已叠加安全水印）</div></template>
            </WSplitter>
          </WWatermark>
        </div>

        <div v-else style="display: flex; align-items: center; gap: 24px;">
          <WStatistic title="组件与模块数" :value="125" suffix="+" />
          <WSparkline :data="[18, 36, 29, 54, 62, 85]" />
        </div>
      </div>
    </WCard>
  </div>
</template>
```
