# Avatar 头像

用来代表用户或事物，支持图片、字符、状态点、描边以及头像组（`WAvatarGroup`）展示。

## 基础用法与状态点

```vue preview
<script setup lang="ts">
import { WAvatar, WSpace } from 'w-design-vue'
</script>

<template>
  <WSpace :size="16" align="center" wrap>
    <WAvatar name="Alice" />
    <WAvatar src="https://i.pravatar.cc/150?u=a042581f4e29026704d" bordered />
    <WAvatar name="Bob" status="online" bordered />
    <WAvatar name="Eve" status="busy" />
    <WAvatar name="Off" status="offline" />
  </WSpace>
</template>
```

## 不同尺寸与头像组

```vue preview
<script setup lang="ts">
import { WAvatar, WAvatarGroup, WSpace } from 'w-design-vue'
</script>

<template>
  <div class="demo-col">
    <WSpace :size="12" align="center">
      <WAvatar name="Tiny" size="tiny" />
      <WAvatar name="Small" size="small" />
      <WAvatar name="Default" size="default" />
      <WAvatar name="Medium" size="medium" />
      <WAvatar name="Large" size="large" />
    </WSpace>
    <WAvatarGroup>
      <WAvatar src="https://i.pravatar.cc/150?u=1" bordered />
      <WAvatar src="https://i.pravatar.cc/150?u=2" bordered />
      <WAvatar src="https://i.pravatar.cc/150?u=3" bordered />
      <WAvatar name="+5" bordered />
    </WAvatarGroup>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| src | `string` | `''` | 图片头像地址 |
| name | `string` | `''` | 字符头像名称 |
| size | `'tiny' \| 'small' \| 'default' \| 'medium' \| 'large'` | `'default'` | 头像尺寸 |
| bordered | `boolean` | `false` | 是否显示外圈描边 |
| status | `'online' \| 'offline' \| 'busy'` | - | 右下角状态指示点 |

## Slots

| 名称 | 说明 |
|------|------|
| icon | 自定义头像图标 |
