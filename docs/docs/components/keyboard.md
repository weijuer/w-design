# Keyboard 键盘按键

用于展示键盘快捷键组合，支持常见修饰键图标自动映射。

## 基础用法

```vue preview
<script setup lang="ts">
import { WKbd } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WKbd keys="command">K</WKbd>
    <WKbd :keys="['command', 'shift']">P</WKbd>
    <WKbd :keys="['ctrl', 'option']">N</WKbd>
    <WKbd keys="enter" />
    <WKbd keys="escape" />
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## 组合与方向键

```vue preview
<script setup lang="ts">
import { WKbd } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WKbd :keys="['up', 'down', 'left', 'right']" />
    <WKbd :keys="['command', 'option']">I</WKbd>
    <WKbd keys="tab">切换焦点</WKbd>
    <WKbd keys="space">确认</WKbd>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| keys | `KbdKey \| KbdKey[]` | `''` | 修饰键或功能键标识（如 `command`、`shift`、`ctrl`、`option`、`enter`、`escape`、`tab`、`space`、方向键等） |
| class-name | `string` | `''` | 自定义类名 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| click | 点击按键时触发 | `(event: MouseEvent)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 按键主文本内容 |
