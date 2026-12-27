# SettingCard 设置项卡片 (Pro)

用于 SaaS 控制台与系统偏好设置页的标准化配置项卡片，支持图标、徽章、说明文案、内置开关与自定义控件插槽。

## 基础用法与自定义控件

```vue preview
<template>
  <div style="display: flex; flex-direction: column; gap: 12px; max-width: 680px;">
    <w-setting-card
      v-model="autoSync"
      icon="shield-check"
      title="自动安全审计"
      badge="Pro"
      description="每次构建前自动执行依赖漏洞与权限合规扫描。"
    />
    <w-setting-card
      v-model="glassMode"
      glass
      icon="star-filled"
      title="Liquid Glass 视觉增强"
      description="为浮层与卡片容器启用折射高光与动态磨砂背景。"
    />
    <w-setting-card
      title="数据导出格式"
      description="选择默认导出的报表文件格式。"
      :switchable="false"
    >
      <template #control>
        <w-button size="small" variant="outline">CSV / Parquet</w-button>
      </template>
    </w-setting-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WSettingCard } from 'w-design-vue'

const autoSync = ref(true)
const glassMode = ref(false)
</script>
```

## API

### Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| title | 设置项标题 | `string` | `''` |
| description | 设置项说明文案 | `string` | `''` |
| icon | 左侧图标名称（来自 `@w-design/icons`） | `string` | `''` |
| badge | 标题旁徽章文案 | `string` | `''` |
| switchable | 是否渲染右侧默认开关 | `boolean` | `true` |
| modelValue | 开关绑定值（支持 `v-model`） | `boolean` | `false` |
| disabled | 是否禁用 | `boolean` | `false` |
| glass | 是否启用 Liquid Glass 液态玻璃样式 | `boolean` | `false` |

### Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| update:modelValue | 开关状态变化时触发 | `(value: boolean)` |
| change | 开关状态变化时触发 | `(value: boolean)` |

### Slots

| 插槽名 | 说明 |
|---|---|
| control | 自定义右侧控件区域（覆盖默认开关） |
