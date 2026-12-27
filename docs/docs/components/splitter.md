# Splitter 分割面板

支持鼠标拖拽与键盘方向键调节比例的分栏布局组件，常用于 IDE 工作台、数据对比视图与双栏编辑器。

## 水平与垂直分割

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSplitter } from 'w-design-vue'

const ratio = ref(38)
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <div style="font-size: 13px; color: var(--w-text-secondary, #64748b);">当前主面板比例：{{ ratio }}%</div>
    <div style="height: 220px;">
      <WSplitter v-model="ratio" :min="20" :max="80">
        <template #first>
          <div style="padding: 16px;">左侧导航 / 目录面板（{{ ratio }}%）</div>
        </template>
        <template #second>
          <WSplitter direction="vertical" :model-value="55">
            <template #first>
              <div style="padding: 16px;">右上代码 / 预览区</div>
            </template>
            <template #second>
              <div style="padding: 16px;">右下控制台 / 日志区</div>
            </template>
          </WSplitter>
        </template>
      </WSplitter>
    </div>
  </div>
</template>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `modelValue` (`v-model`) | 主面板占比百分比 | `number` | `50` |
| `direction` | 分割方向 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `min` | 最小百分比 | `number` | `15` |
| `max` | 最大百分比 | `number` | `85` |
| `disabled` | 是否禁用拖拽 | `boolean` | `false` |
