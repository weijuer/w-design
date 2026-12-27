# Slider 滑块

参考现代无障碍交互规范设计的区间滑块组件，支持单值与双滑块区间选择、标签与格式化输出、垂直方向、刻度标记、步长圆点、悬浮气泡提示、尺寸/主题色/Liquid Glass 质感以及完整键盘导航。

## 基础用法与格式化输出

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSlider } from 'w-design-vue'

const volume = ref(45)
</script>

<template>
  <div class="demo-col">
    <WSlider
      v-model="volume"
      label="系统音量"
      show-value
      show-tooltip
      :format-value="v => `${v}%`"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 420px;
}
</style>
```

## 区间选择（Range Slider）

传入 `[min, max]` 数组即可自动切换为双滑块区间模式，支持点击轨道自动吸附最近滑块与键盘微调。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSlider } from 'w-design-vue'

const priceRange = ref<[number, number]>([200, 750])
</script>

<template>
  <div class="demo-col">
    <WSlider
      v-model="priceRange"
      label="价格筛选区间"
      :min="0"
      :max="1000"
      :step="50"
      show-value
      show-tooltip
      :format-value="v => (Array.isArray(v) ? `¥${v[0]} - ¥${v[1]}` : `¥${v}`)"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 420px;
}
</style>
```

## 刻度标记、步长圆点与主题尺寸

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSlider } from 'w-design-vue'

const temp = ref(24)
const quality = ref(60)
</script>

<template>
  <div class="demo-col">
    <WSlider
      v-model="temp"
      label="温度调节"
      :min="16"
      :max="32"
      :step="4"
      show-steps
      show-value
      :marks="[
        { value: 16, label: '16°C' },
        { value: 24, label: '24°C' },
        { value: 32, label: '32°C' }
      ]"
      color="warning"
      style="margin-bottom: 16px;"
    />
    <WSlider v-model="quality" label="画质等级 (Large + Glass)" size="large" color="success" glass show-value />
    <WSlider :model-value="40" label="小尺寸禁用态" size="small" disabled show-value />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 420px;
}
</style>
```

## 垂直方向（Vertical）

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSlider } from 'w-design-vue'

const brightness = ref(70)
const bass = ref<[number, number]>([30, 80])
</script>

<template>
  <div class="demo-vertical">
    <WSlider v-model="brightness" orientation="vertical" label="亮度" show-value show-tooltip />
    <WSlider v-model="bass" orientation="vertical" label="频段" color="info" show-value show-tooltip />
  </div>
</template>

<style scoped>
.demo-vertical {
  display: flex;
  gap: 48px;
  align-items: flex-start;
  padding: 12px 0;
}
</style>
```

## API

### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `model-value` (`v-model`) | `number \| [number, number]` | `0` | 绑定值，传入数组时自动启用区间双滑块模式 |
| `min` | `number` | `0` | 最小值 |
| `max` | `number` | `100` | 最大值 |
| `step` | `number` | `1` | 步长 |
| `label` | `string` | `''` | 顶部标签文案 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 滑块方向 |
| `size` | `'small' \| 'default' \| 'large'` | `'default'` | 尺寸规格 |
| `color` | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'primary'` | 主题颜色 |
| `disabled` | `boolean` | `false` | 是否禁用 |
| `show-value` | `boolean` | `false` | 是否在顶部右侧显示当前值 |
| `show-tooltip` | `boolean` | `false` | 悬停/拖拽时是否显示数值气泡 |
| `show-steps` | `boolean` | `false` | 是否在轨道上显示步长刻度圆点 |
| `marks` | `Array<number \| { value: number; label?: string }>` | `[]` | 自定义可点击刻度标记 |
| `format-value` | `(value: number \| [number, number]) => string` | `-` | 自定义数值格式化函数 |
| `vertical-height` | `number` | `180` | 垂直方向时的轨道高度（px） |
| `glass` | `boolean` | `false` | 是否启用 Liquid Glass 液态玻璃轨道 |

### Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| `update:modelValue` | 拖拽或键盘微调时实时触发 | `(value: number \| [number, number])` |
| `change` | 拖拽结束、点击刻度或键盘调整提交时触发 | `(value: number \| [number, number])` |

### Slots

| 插槽名 | 说明 |
|--------|------|
| `label` | 自定义顶部左侧标签内容 |
| `output` | 自定义顶部右侧数值输出（作用域参数 `{ value }`） |
