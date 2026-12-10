# Rate 评分

用于对事物进行快速评级或打分，支持辅助文字、自定义星数与只读展示。

## 基础用法与辅助文字

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WRate } from 'w-design-vue'

const score = ref(3)
const texts = ['极差', '失望', '一般', '满意', '惊喜']
</script>

<template>
  <div class="demo-col">
    <WRate v-model="score" show-text :texts="texts" />
    <div class="demo-tip">当前评分：{{ score }} 分</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.demo-tip {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 自定义星数与禁用状态

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WRate } from 'w-design-vue'

const tenScore = ref(7)
</script>

<template>
  <div class="demo-col">
    <WRate v-model="tenScore" :count="10" show-text />
    <WRate :model-value="4" disabled show-text :texts="['极差', '失望', '一般', '推荐', '力荐']" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `number` | `0` | 当前分值（支持 `v-model`） |
| count | `number` | `5` | 最大分值（星星总数） |
| disabled | `boolean` | `false` | 是否只读禁用 |
| clearable | `boolean` | `true` | 再次点击当前分值是否清零 |
| show-text | `boolean` | `false` | 是否显示辅助文字 |
| texts | `string[]` | `[]` | 自定义辅助文字数组 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 评分更新时触发 | `(value: number)` |
| change | 评分变化时触发 | `(value: number)` |
