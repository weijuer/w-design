# Swipe & SwipeCell 轮播与滑动单元格

支持 Touch 手势的移动端轮播图（支持自动轮播、初始索引与指示器控制）以及左滑露出操作按钮的滑动单元格。

## 轮播图与滑动单元格

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmButton, WmCell, WmSwipe, WmSwipeCell, WmSwipeItem, showToast } from 'w-design-mobile'

const slides = ['#4827ec', '#1677ff', '#10b981']
const current = ref(0)
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
    <div style="font-size: 13px; opacity: 0.75;">当前轮播索引：{{ current + 1 }} / {{ slides.length }}</div>
    <WmSwipe :autoplay="3000" :initial-swipe="0" show-indicators style="border-radius: 12px;" @change="(i) => (current = i)">
      <WmSwipeItem v-for="(bg, idx) in slides" :key="idx">
        <div :style="{ height: '140px', background: bg, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }">
          轮播卡片 {{ idx + 1 }}
        </div>
      </WmSwipeItem>
    </WmSwipe>

    <WmSwipeCell :right-width="140">
      <WmCell title="左滑露出双操作按钮" value="支持收藏 / 删除" />
      <template #right>
        <div style="display: flex; height: 100%;">
          <WmButton type="primary" square style="height: 100%; width: 70px;" @click="showToast('已收藏')">
            收藏
          </WmButton>
          <WmButton type="danger" square style="height: 100%; width: 70px;" @click="showToast('点击删除')">
            删除
          </WmButton>
        </div>
      </template>
    </WmSwipeCell>
  </div>
</template>
```

## API 参考

### WmSwipe Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `autoplay` | 自动轮播间隔（ms），`0` 关闭 | `number` | `0` |
| `showIndicators` | 是否显示指示器 | `boolean` | `true` |
| `initialSwipe` | 初始位置索引 | `number` | `0` |

### WmSwipe Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| `change` | 每一页轮播结束后触发 | `index: number` |
