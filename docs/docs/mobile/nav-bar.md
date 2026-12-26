# NavBar & Tabbar 导航栏与标签栏

移动端顶部导航栏与底部标签栏，默认开启 **Liquid Glass** 液态玻璃质感与安全区适配；`WmTabbar` 激活项内置微缩放弹性动画。

## 基础用法

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmNavBar, WmTabbar, WmTabbarItem, showToast } from 'w-design-mobile'

const active = ref(0)
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; border: 1px solid var(--w-border-color, #e2e8f0); border-radius: 12px; overflow: hidden;">
    <WmNavBar
      title="商品详情"
      left-text="返回"
      left-arrow
      right-text="分享"
      :fixed="false"
      @click-left="showToast('点击返回')"
      @click-right="showToast('点击分享')"
    />

    <div style="padding: 20px 16px; text-align: center; font-size: 13px; color: var(--w-text-secondary, #64748b);">
      当前底部标签索引：{{ active }}
    </div>

    <WmTabbar v-model="active" :fixed="false">
      <WmTabbarItem :name="0" icon="home">首页</WmTabbarItem>
      <WmTabbarItem :name="1" icon="appstore" badge="5">分类</WmTabbarItem>
      <WmTabbarItem :name="2" icon="cart" badge="99+">购物车</WmTabbarItem>
      <WmTabbarItem :name="3" icon="user" dot>我的</WmTabbarItem>
    </WmTabbar>
  </div>
</template>
```

## API 参考

### WmNavBar Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `title` | 标题 | `string` | `''` |
| `leftText` | 左侧文案 | `string` | `''` |
| `rightText` | 右侧文案 | `string` | `''` |
| `leftArrow` | 是否显示左侧箭头 | `boolean` | `false` |
| `border` | 是否显示下边框 | `boolean` | `true` |
| `fixed` | 是否固定在顶部 | `boolean` | `false` |
| `safeAreaInsetTop` | 是否开启顶部安全区适配 | `boolean` | `false` |
| `glass` | 是否开启 Liquid Glass 质感 | `boolean` | `true` |

### WmNavBar Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| `clickLeft` | 点击左侧按钮时触发 | `event: MouseEvent` |
| `clickRight` | 点击右侧按钮时触发 | `event: MouseEvent` |
