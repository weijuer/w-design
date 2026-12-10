# Radio 单选框

在一组备选项中进行单选，支持主题色、单选组与横向/纵向布局。

## 基础用法与单选组

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WRadio, WRadioGroup } from 'w-design-vue'

const city = ref('shanghai')
</script>

<template>
  <div class="demo-col">
    <WRadioGroup v-model="city" label="选择城市" orientation="horizontal">
      <WRadio value="beijing" type="primary">北京</WRadio>
      <WRadio value="shanghai" type="primary">上海</WRadio>
      <WRadio value="shenzhen" type="primary">深圳</WRadio>
      <WRadio value="hangzhou" type="primary" disabled>杭州（禁用）</WRadio>
    </WRadioGroup>
    <div class="demo-val">当前选中：{{ city }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.demo-val {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 语义色与纵向排列

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WRadio, WRadioGroup } from 'w-design-vue'

const level = ref('success')
</script>

<template>
  <WRadioGroup v-model="level" label="告警级别" orientation="vertical">
    <WRadio value="primary" type="primary">Primary 常规</WRadio>
    <WRadio value="success" type="success">Success 正常</WRadio>
    <WRadio value="warning" type="warning">Warning 预警</WRadio>
    <WRadio value="danger" type="danger">Danger 紧急</WRadio>
  </WRadioGroup>
</template>
```

## Props

### WRadio Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `boolean` | `false` | 绑定值（独立使用时） |
| value | `boolean \| string \| number` | `false` | 在 `WRadioGroup` 中的选项值 |
| type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | `'default'` | 主题色类型 |
| size | `'small' \| 'medium' \| 'large'` | `undefined` | 尺寸 |
| default-checked | `boolean` | `false` | 默认是否选中 |
| disabled | `boolean` | `false` | 是否禁用 |

### WRadioGroup Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `unknown` | `undefined` | 选中的选项值（支持 `v-model`） |
| orientation | `'vertical' \| 'horizontal'` | `'vertical'` | 排列方向 |
| options | `string \| string[] \| Option[]` | `[]` | 配置化选项列表 |
| label | `string` | `''` | 分组标题 |
| disabled | `boolean` | `false` | 是否整组禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 选中项变化时触发 | `(value: unknown)` |
| change | 选中项变化时触发 | `(value: unknown)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 单选框文本内容 |
