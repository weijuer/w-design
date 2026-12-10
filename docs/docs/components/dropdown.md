# Dropdown 下拉菜单

将动作或菜单折叠到下拉弹层中，支持悬停/点击触发、分割线与禁用项。

## 基础用法与触发方式

```vue preview
<script setup lang="ts">
import { WDropdown, WDropdownItem, WButton, message } from 'w-design-vue'

const handleCommand = (cmd: string | number) => {
  message.primary(`点击了菜单项：${cmd}`)
}
</script>

<template>
  <div class="demo-row">
    <WDropdown trigger="hover" @command="handleCommand">
      <WButton type="primary">Hover 下拉菜单</WButton>
      <template #dropdown>
        <WDropdownItem command="edit" icon="edit-outlined">编辑资料</WDropdownItem>
        <WDropdownItem command="copy">复制链接</WDropdownItem>
        <WDropdownItem command="share" divided>分享给团队</WDropdownItem>
        <WDropdownItem command="delete" disabled>不可删除</WDropdownItem>
      </template>
    </WDropdown>

    <WDropdown trigger="click" placement="bottom" @command="handleCommand">
      <WButton>Click 触发</WButton>
      <template #dropdown>
        <WDropdownItem command="profile">个人中心</WDropdownItem>
        <WDropdownItem command="settings">系统设置</WDropdownItem>
        <WDropdownItem command="logout" divided>退出登录</WDropdownItem>
      </template>
    </WDropdown>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
</style>
```

## Props

### WDropdown Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| trigger | `'hover' \| 'click' \| 'focus'` | `'hover'` | 触发方式 |
| placement | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | 弹出位置 |
| hide-on-click | `boolean` | `true` | 点击菜单项后是否隐藏 |
| disabled | `boolean` | `false` | 是否禁用 |

### WDropdownItem Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| command | `string \| number` | `''` | 指令标识 |
| icon | `string` | `''` | 图标名称 |
| divided | `boolean` | `false` | 是否显示上分割线 |
| disabled | `boolean` | `false` | 是否禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| command | 点击菜单项时触发 | `(command: string \| number)` |
| visible-change | 显隐变化时触发 | `(visible: boolean)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 触发元素 |
| dropdown | 下拉菜单内容（通常为多个 `WDropdownItem`） |
