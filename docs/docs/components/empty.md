# Empty 空状态

空状态时的占位提示，支持自定义描述文案、图片尺寸与底部操作区。

## 基础用法与操作按钮

```vue preview
<script setup lang="ts">
import { WEmpty, WButton, message } from 'w-design-vue'
</script>

<template>
  <div class="demo-grid">
    <WEmpty description="暂无数据" />
    <WEmpty description="未找到匹配的记录" :image-size="72">
      <WButton type="primary" size="small" @click="message.primary('触发重新加载')">
        重新加载
      </WButton>
    </WEmpty>
  </div>
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 24px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| description | `string` | `'暂无数据'` | 描述文案 |
| image | `string` | `''` | 自定义图片地址 |
| image-size | `number \| string` | `88` | 图片尺寸（px） |

## Slots

| 名称 | 说明 |
|------|------|
| image | 自定义空状态图片 |
| description | 自定义描述内容 |
| default | 底部操作按钮区 |
