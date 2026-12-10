# Descriptions 描述列表

成组展示多个只读字段，常用于详情页信息概览。

## 基础用法与边框模式

```vue preview
<script setup lang="ts">
import { WDescriptions, WDescriptionsItem, WButton } from 'w-design-vue'
</script>

<template>
  <WDescriptions title="用户信息" :column="2" border>
    <template #extra>
      <WButton type="primary" size="small">编辑</WButton>
    </template>
    <WDescriptionsItem label="用户名">Alice</WDescriptionsItem>
    <WDescriptionsItem label="手机号">13800138000</WDescriptionsItem>
    <WDescriptionsItem label="居住地">上海市浦东新区</WDescriptionsItem>
    <WDescriptionsItem label="邮箱">alice@wdesign.dev</WDescriptionsItem>
    <WDescriptionsItem label="备注" :span="2">核心前端组件库维护者</WDescriptionsItem>
  </WDescriptions>
</template>
```

## 尺寸对比

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WDescriptions, WDescriptionsItem, WButton } from 'w-design-vue'

const size = ref<'small' | 'default' | 'large'>('default')
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <WButton
        v-for="s in ['small', 'default', 'large'] as const"
        :key="s"
        size="small"
        :type="size === s ? 'primary' : 'default'"
        @click="size = s"
      >
        {{ s }}
      </WButton>
    </div>
    <WDescriptions title="服务状态" :size="size" :column="3" border>
      <WDescriptionsItem label="实例名">prod-web-01</WDescriptionsItem>
      <WDescriptionsItem label="区域">cn-east-1</WDescriptionsItem>
      <WDescriptionsItem label="运行时间">42 天</WDescriptionsItem>
    </WDescriptions>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.demo-row {
  display: flex;
  gap: 8px;
}
</style>
```

## Props

### WDescriptions Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | `string` | `''` | 列表标题 |
| extra | `string` | `''` | 右上角操作区文案 |
| column | `number` | `3` | 每行展示列数 |
| border | `boolean` | `false` | 是否带有边框 |
| size | `'small' \| 'default' \| 'large'` | `'default'` | 列表尺寸 |

### WDescriptionsItem Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| label | `string` | `''` | 标签名称 |
| span | `number` | `1` | 占据列数 |

## Slots

| 名称 | 说明 |
|------|------|
| extra | 自定义右上角操作区 |
| label | `WDescriptionsItem` 自定义标签 |
