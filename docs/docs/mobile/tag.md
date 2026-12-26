# Tag & Badge 标签与徽标

用于标记状态属性与展示未读消息数、小红点。

## 基础用法与状态展示

```vue preview
<script setup lang="ts">
import { WmBadge, WmButton, WmSpace, WmTag } from 'w-design-mobile'
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
    <WmSpace wrap>
      <WmTag type="primary">主要标签</WmTag>
      <WmTag type="success">成功标签</WmTag>
      <WmTag type="warning">警告标签</WmTag>
      <WmTag type="danger">危险标签</WmTag>
      <WmTag type="primary" plain>空心标签</WmTag>
      <WmTag type="primary" round>圆角标签</WmTag>
    </WmSpace>

    <WmSpace :size="16">
      <WmBadge :content="5"><WmButton size="small">消息</WmButton></WmBadge>
      <WmBadge :content="120" :max="99"><WmButton size="small">通知</WmButton></WmBadge>
      <WmBadge dot><WmButton size="small">动态</WmButton></WmBadge>
    </WmSpace>
  </div>
</template>
```

## API 参考

### WmTag Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `type` | 标签类型 | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `plain` | 是否为空心样式 | `boolean` | `false` |
| `round` | 是否为圆角样式 | `boolean` | `false` |
| `closeable` | 是否为可关闭标签 | `boolean` | `false` |

### WmBadge Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `content` | 徽标内容 | `string \| number` | `''` |
| `max` | 最大值，超过显示 `{max}+` | `number` | `99` |
| `dot` | 是否展示为小红点 | `boolean` | `false` |
