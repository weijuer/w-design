# User 用户信息

展示用户头像、姓名与职位/简介描述，支持状态点与自定义描述插槽。

## 基础用法

```vue preview
<script setup lang="ts">
import { WUser, WLink, WSpace } from 'w-design-vue'
</script>

<template>
  <WSpace :size="24" wrap>
    <WUser
      name="Alice Chen"
      description="前端架构师 · W.Design"
      :avatar-props="{ status: 'online', bordered: true }"
      focusable
    />
    <WUser
      name="Jane Doe"
      src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
      :avatar-props="{ status: 'busy' }"
    >
      <template #description>
        <WLink href="#user" underline="hover">@janedoe</WLink>
      </template>
    </WUser>
  </WSpace>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| name | `string` | 必填 | 用户名称 |
| description | `string` | `''` | 用户描述文案 |
| src | `string` | `''` | 头像图片地址 |
| avatar-props | `UserAvatarProps` | `{}` | 透传给内部 `WAvatar` 的属性（`src`、`size`、`bordered`、`status`） |
| focusable | `boolean` | `false` | 是否启用悬浮与聚焦反馈 |

## Slots

| 名称 | 说明 |
|------|------|
| name | 自定义用户名称 |
| description | 自定义描述信息（可放置链接或标签） |
