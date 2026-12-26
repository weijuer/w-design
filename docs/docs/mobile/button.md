# Button 按钮

移动端高频触控按钮，支持多种语义类型、4 档尺寸、细边框、加载态、图标组合与 **Liquid Glass** 液态玻璃质感。

## 按钮类型与形态

```vue preview
<script setup lang="ts">
import { WmButton } from 'w-design-mobile'
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px;">
    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
      <WmButton type="primary">主要按钮</WmButton>
      <WmButton type="success">成功按钮</WmButton>
      <WmButton type="default">默认按钮</WmButton>
      <WmButton type="warning">警告按钮</WmButton>
      <WmButton type="danger">危险按钮</WmButton>
    </div>
    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
      <WmButton type="primary" plain>朴素按钮</WmButton>
      <WmButton type="primary" plain hairline>0.5px 细边框</WmButton>
      <WmButton type="primary" round>圆角按钮</WmButton>
      <WmButton type="primary" square>方形按钮</WmButton>
    </div>
  </div>
</template>
```

## 尺寸、图标与 Liquid Glass 质感

```vue preview
<script setup lang="ts">
import { WmButton } from 'w-design-mobile'
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px;">
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px;">
      <WmButton type="primary" size="large">大号按钮</WmButton>
      <WmButton type="primary" size="normal">普通按钮</WmButton>
      <WmButton type="primary" size="small">小型按钮</WmButton>
      <WmButton type="primary" size="mini">迷你</WmButton>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
      <WmButton type="primary" icon="search">搜索</WmButton>
      <WmButton type="success" icon="cart" round>加入购物车</WmButton>
      <WmButton type="primary" loading loading-text="提交中..." />
      <WmButton type="primary" disabled>禁用状态</WmButton>
    </div>

    <div style="padding: 16px; border-radius: 14px; background: linear-gradient(135deg, #4827ec, #06b6d4); display: flex; gap: 10px; align-items: center;">
      <WmButton glass round>Liquid Glass 液态玻璃</WmButton>
      <WmButton glass icon="heart">收藏</WmButton>
    </div>

    <WmButton type="primary" block round>块级通栏主按钮</WmButton>
  </div>
</template>
```

## API 参考

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `type` | 按钮类型 | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `size` | 按钮尺寸 | `'mini' \| 'small' \| 'normal' \| 'large'` | `'normal'` |
| `plain` | 是否朴素按钮 | `boolean` | `false` |
| `hairline` | 是否使用 0.5px 细边框 | `boolean` | `false` |
| `round` | 是否圆角按钮 | `boolean` | `false` |
| `square` | 是否方形按钮 | `boolean` | `false` |
| `block` | 是否块级元素 | `boolean` | `false` |
| `disabled` | 是否禁用 | `boolean` | `false` |
| `loading` | 是否显示加载状态 | `boolean` | `false` |
| `loadingText` | 加载状态提示文字 | `string` | `''` |
| `icon` | 左侧图标名称 | `string` | `''` |
| `glass` | 是否启用 Liquid Glass 液态玻璃质感 | `boolean` | `false` |
| `nativeType` | 原生 `button` 的 `type` 属性 | `'button' \| 'submit' \| 'reset'` | `'button'` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| `click` | 点击按钮且未禁用/未加载时触发 | `event: MouseEvent` |
