# Marquee 无限跑马灯

平滑无限滚动的内容跑马灯组件，支持悬停暂停、反向滚动、边缘渐隐遮罩与减动效适配，适合实时热点播报条、合作伙伴展示与数据滚动墙。

## 基础用法

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WCard, WChip, WButton, WMarquee } from 'w-design-vue'
</script>
<template>
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <w-marquee :duration="22" pause-on-hover>
      <w-chip type="danger" flat>🔥 AI Agent 一人公司实测 · 482.5w 热度</w-chip>
      <w-chip type="warning" flat>⚡ 极简桌面改造 Reels · +215% 飙升</w-chip>
      <w-chip type="success" flat>📈 微信小店私域联动新规 · 264.0w 热度</w-chip>
      <w-chip type="primary" flat>🎬 30秒口播黄金三秒拆解 · 356.7w 热度</w-chip>
    </w-marquee>

    <w-marquee :duration="26" reverse pause-on-hover>
      <w-card style="min-width: 200px;">微信公众号 · 34.3w 粉</w-card>
      <w-card style="min-width: 200px;">小红书 · 28.6w 粉</w-card>
      <w-card style="min-width: 200px;">抖音 · 41.9w 粉</w-card>
      <w-card style="min-width: 200px;">Instagram · 6.4w 粉</w-card>
    </w-marquee>
  </div>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| duration | 单轮滚动时长（秒） | `number` | `28` |
| pauseOnHover | 鼠标悬停时是否暂停 | `boolean` | `true` |
| reverse | 是否反向滚动 | `boolean` | `false` |
| gap | 子项间距 | `string` | `'16px'` |
| fadeEdges | 是否开启左右边缘渐隐遮罩 | `boolean` | `true` |
