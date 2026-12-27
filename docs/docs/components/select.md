# Select 选择器

当选项过多时，使用下拉菜单展示并选择内容，支持主题色、单选/多选与禁用态。

## 基础用法与主题色

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSelect } from 'w-design-vue'

const framework = ref('vue')
const options = [
  { label: 'Vue 3', value: 'vue' },
  { label: 'React', value: 'react' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'SolidJS', value: 'solid' }
]
</script>

<template>
  <div class="demo-col">
    <WSelect v-model="framework" label="前端框架" placeholder="请选择框架" type="primary" :options="options" />
    <div class="demo-val">当前选择：{{ framework || '未选择' }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 320px;
}
.demo-val {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 多选与禁用状态

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSelect } from 'w-design-vue'

const skills = ref(['ts', 'vite'])
const options = [
  { label: 'TypeScript', value: 'ts' },
  { label: 'Vite', value: 'vite' },
  { label: 'Vitest', value: 'vitest' },
  { label: 'SCSS', value: 'scss' }
]
</script>

<template>
  <div class="demo-col">
    <WSelect v-model="skills" mode="multiple" multiple label="技术栈多选" placeholder="请选择多项" :options="options" />
    <WSelect placeholder="禁用选择器" disabled :options="options" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 320px;
}
</style>
```

多选时，选中或取消一个选项后下拉面板会保持打开，方便连续选择；点击选择器外部或再次点击触发器后关闭。选中项通过勾选动画和语义色同时标识。

## 分组选项与自定义标签

`options` 支持 `{ label, value, disabled }`，选择器展示 `label`、通过 `value` 更新 `v-model`。也可以用 `WSelectOption` 插槽自定义选项内容。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSelect, WSelectOption } from 'w-design-vue'

const platforms = ref<string[]>(['xhs'])
</script>

<template>
  <div class="select-demo">
    <WSelect v-model="platforms" mode="multiple" placeholder="选择发布平台" aria-label="发布平台">
      <WSelectOption value="xhs" label="小红书">📕 小红书</WSelectOption>
      <WSelectOption value="douyin" label="抖音">🎵 抖音</WSelectOption>
      <WSelectOption value="wechat" label="微信公众号" disabled>微信公众号（未授权）</WSelectOption>
    </WSelect>
    <span>已选平台：{{ platforms.join('、') || '无' }}</span>
  </div>
</template>

<style scoped>
.select-demo { display: grid; gap: 10px; max-width: 320px; color: var(--w-text-secondary, #6b7280); font-size: 13px; }
</style>
```

## 校验状态与圆角风格

支持 `required` 必填星号、`invalid` 错误态与 `error-message` 提示，并提供 `sm` / `md` / `lg` / `full` 四档圆角。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WSelect } from 'w-design-vue'

const state = ref('')
const country = ref('')
const states = [
  { label: 'Florida', value: 'fl' },
  { label: 'Delaware', value: 'de' },
  { label: 'California', value: 'ca' },
  { label: 'Texas', value: 'tx' },
  { label: 'New York', value: 'ny' },
  { label: 'Washington', value: 'wa' }
]
const countries = [
  { label: 'United States', value: 'us' },
  { label: 'China', value: 'cn' },
  { label: 'Japan', value: 'jp' },
  { label: 'Germany', value: 'de' }
]
</script>

<template>
  <div class="demo-col">
    <WSelect
      v-model="state"
      label="State"
      placeholder="Select one"
      required
      :invalid="!state"
      :error-message="!state ? '请在列表中选择一项。' : ''"
      radius="full"
      :options="states"
    />
    <WSelect
      v-model="country"
      label="Country"
      placeholder="Select a country"
      required
      :invalid="!country"
      :error-message="!country ? '请在列表中选择一项。' : ''"
      radius="lg"
      :options="countries"
    />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 340px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `string \| number \| Array` | `''` | 选中值（支持 `v-model`） |
| options | `Array<{ label: string; value: string \| number }>` | `[]` | 下拉选项数据源 |
| mode | `'single' \| 'multiple'` | `'single'` | 选择模式；多选时保持下拉打开，点击外部后关闭 |
| multiple | `boolean` | `false` | 多选兼容属性；与 `mode="multiple"` 等效 |
| type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | `undefined` | 主题色 |
| size | `'small' \| 'medium' \| 'large'` | `undefined` | 尺寸 |
| label | `string` | `undefined` | 标签文本（同时作为可访问名称） |
| placeholder | `string` | `undefined` | 占位提示 |
| required | `boolean` | `false` | 是否必填（显示红色星号） |
| invalid | `boolean` | `false` | 是否处于校验失败状态 |
| error-message | `string` | `''` | 校验错误提示文本 |
| radius | `'sm' \| 'md' \| 'lg' \| 'full'` | `'lg'` | 圆角尺寸 |
| disabled | `boolean` | `false` | 是否禁用 |
| loading | `boolean` | `false` | 加载状态 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 选中值变化时触发 | `(value: unknown)` |
| change | 选中值变化时触发 | `(value: unknown)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 自定义 `WSelectOption` / `WSelectOptionGroup` |
