# Popup 弹出层

移动端弹出层容器，支持中心、顶部、底部、左侧、右侧 5 个方向弹出，默认开启 **Liquid Glass** 液态玻璃质感、滚动锁定与底部安全区适配。

## 弹出方向与交互控制

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmButton, WmPopup } from 'w-design-mobile'

const show = ref(false)
const pos = ref<'center' | 'top' | 'bottom' | 'left' | 'right'>('bottom')
const useGlass = ref(true)

const open = (p: 'center' | 'top' | 'bottom' | 'left' | 'right', glass = true) => {
  pos.value = p
  useGlass.value = glass
  show.value = true
}
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 8px;">
    <WmButton type="primary" @click="open('center')">居中弹出</WmButton>
    <WmButton @click="open('top')">顶部弹出</WmButton>
    <WmButton @click="open('bottom')">底部弹出</WmButton>
    <WmButton @click="open('left')">左侧弹出</WmButton>
    <WmButton @click="open('right')">右侧弹出</WmButton>
    <WmButton plain @click="open('bottom', false)">纯色底部弹层</WmButton>

    <WmPopup v-model:show="show" :position="pos" :glass="useGlass" round closeable>
      <div style="padding: 32px 24px; min-width: 240px;">
        <h4 style="margin: 0 0 8px;">{{ pos }} 弹层（{{ useGlass ? 'Liquid Glass' : '实底模式' }}）</h4>
        <p style="margin: 0; font-size: 13px; opacity: 0.75;">支持遮罩点击关闭、滚动锁定与全面屏底部安全区适配。</p>
      </div>
    </WmPopup>
  </div>
</template>
```

## API 参考

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `show` (`v-model:show`) | 是否显示弹出层 | `boolean` | `false` |
| `position` | 弹出位置 | `'center' \| 'top' \| 'bottom' \| 'left' \| 'right'` | `'center'` |
| `overlay` | 是否显示遮罩层 | `boolean` | `true` |
| `round` | 是否显示圆角 | `boolean` | `false` |
| `closeable` | 是否显示关闭图标 | `boolean` | `false` |
| `closeOnClickOverlay` | 点击遮罩是否关闭 | `boolean` | `true` |
| `lockScroll` | 是否锁定背景滚动 | `boolean` | `true` |
| `closeOnPopstate` | 页面回退时是否自动关闭 | `boolean` | `true` |
| `safeAreaInsetBottom` | 是否开启底部安全区适配 | `boolean` | `true` |
| `glass` | 是否启用 Liquid Glass 液态玻璃 | `boolean` | `true` |
| `zIndex` | 层级 | `number` | `2001` |
| `teleport` | 挂载节点选择器 | `string` | `'body'` |

### Events

| 事件名 | 说明 |
|---|---|
| `open` | 打开弹出层时触发 |
| `close` | 关闭弹出层时触发 |
