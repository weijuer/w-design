# Alert 警告

用于页面中展示重要的提示信息，支持主题色与多种语义状态。

## 基础用法

```vue preview
<script setup lang="ts">
import { WAlert } from 'w-design-vue'
</script>

<template>
  <div class="demo-space">
    <WAlert type="primary" :show-icon="false">主题色提示信息（Primary）</WAlert>
    <WAlert type="success" :show-icon="false">成功提示信息</WAlert>
    <WAlert type="warning" :show-icon="false">警告提示信息</WAlert>
    <WAlert type="error" :show-icon="false">错误提示信息</WAlert>
    <WAlert type="info" :show-icon="false">普通提示信息</WAlert>
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
```

## 带图标与标题描述

```vue preview
<script setup lang="ts">
import { WAlert } from 'w-design-vue'
</script>

<template>
  <div class="demo-space">
    <WAlert
      type="primary"
      title="系统更新通知"
      description="组件库已支持动态主题色与暗黑模式自适应。"
    />
    <WAlert
      type="success"
      title="提交成功"
      description="您的配置已保存并立即生效。"
    />
    <WAlert
      type="warning"
      title="注意检查"
      description="当前环境尚未开启自动备份，请及时处理。"
    />
    <WAlert
      type="error"
      title="校验失败"
      description="请检查必填字段后重新提交表单。"
    />
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
```

## 可关闭

```vue preview
<script setup lang="ts">
import { WAlert } from 'w-design-vue'
</script>

<template>
  <div class="demo-space">
    <WAlert type="primary" closable>主题色提示信息（可关闭）</WAlert>
    <WAlert type="success" closable>成功提示信息（可关闭）</WAlert>
    <WAlert type="warning" closable>警告提示信息（可关闭）</WAlert>
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
```

## 函数式调用（Imperative API）

```vue preview
<script setup lang="ts">
import { WButton, alert } from 'w-design-vue'
</script>

<template>
  <div class="demo-row">
    <WButton type="primary" @click="alert.primary({ title: '主题横幅提示', description: '通过函数式调用直接弹出横幅。' })">
      alert.primary
    </WButton>
    <WButton type="success" @click="alert.success('操作已成功提交')">alert.success</WButton>
    <WButton type="warning" @click="alert.warning('请注意检查配置项')">alert.warning</WButton>
    <WButton type="danger" @click="alert.error('请求失败，请稍后重试')">alert.error</WButton>
  </div>
</template>

<style scoped>
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'error' \| 'info'` | `''` | 警告类型（默认使用主题色） |
| title | `string` | - | 警告标题 |
| description | `string` | - | 辅助描述文案 |
| closable | `boolean` | `false` | 是否可关闭 |
| show-icon | `boolean` | `true` | 是否显示图标 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| close | 关闭时触发 | 无 |
| click | 点击时触发 | `(event: MouseEvent)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 警告内容 |
| icon | 自定义图标 |
| description | 自定义描述内容 |
