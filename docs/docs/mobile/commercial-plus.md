# 商业级扩展组件

面向企业移动应用、金融交易与电子签约场景的高级移动端组件，全量内置 Liquid Glass 质感与浅/暗主题自适应。

## WmSegmented 分段控制器

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmSegmented } from 'w-design-mobile'

const period = ref('week')
const options = [
  { label: '日视图', value: 'day' },
  { label: '周视图', value: 'week' },
  { label: '月视图', value: 'month' }
]
</script>

<template>
  <div class="m-demo-col">
    <WmSegmented v-model="period" :options="options" />
    <div class="m-demo-tip">当前周期：{{ period }}</div>
  </div>
</template>

<style scoped>
.m-demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.m-demo-tip {
  font-size: 13px;
  color: var(--w-text-secondary, #64748b);
}
</style>
```

## WmForm + WmField 表单校验

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmForm, WmField, WmButton } from 'w-design-mobile'

const formRef = ref()
const phone = ref('')
const code = ref('')
const statusText = ref('')

const onSubmit = (values: Record<string, any>) => {
  statusText.value = `提交成功：${JSON.stringify(values)}`
}

const onFailed = (info: { errors: Array<{ message: string }> }) => {
  statusText.value = `校验失败：${info.errors.map(e => e.message).join('、')}`
}
</script>

<template>
  <div class="m-demo-col">
    <WmForm ref="formRef" @submit="onSubmit" @failed="onFailed">
      <WmField
        v-model="phone"
        name="phone"
        label="手机号"
        placeholder="请输入 11 位手机号"
        required
        clearable
        :rules="[
          { required: true, message: '请输入手机号' },
          { pattern: /^1\d{10}$/, message: '手机号格式不正确' }
        ]"
      />
      <WmField
        v-model="code"
        name="code"
        label="验证码"
        placeholder="请输入 6 位验证码"
        required
        :rules="[{ required: true, message: '请输入验证码' }]"
      />
    </WmForm>
    <WmButton type="primary" block round @click="formRef?.submit()">立即提交</WmButton>
    <div v-if="statusText" class="m-demo-tip">{{ statusText }}</div>
  </div>
</template>

<style scoped>
.m-demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.m-demo-tip {
  font-size: 13px;
  color: var(--w-text-secondary, #64748b);
}
</style>
```

## WmRollingText 翻滚数字

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmRollingText, WmButton } from 'w-design-mobile'

const rollingRef = ref()
const target = ref(12860)

const replay = () => {
  target.value = target.value === 12860 ? 89425 : 12860
  rollingRef.value?.start()
}
</script>

<template>
  <div class="m-demo-col">
    <WmRollingText ref="rollingRef" :start-num="0" :target-num="target" :height="44" />
    <WmButton size="small" type="primary" @click="replay">切换并重新滚动</WmButton>
  </div>
</template>

<style scoped>
.m-demo-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
</style>
```

## WmSignature 手写签名板

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmSignature } from 'w-design-mobile'

const previewImg = ref('')

const onSubmit = (data: { image: string }) => {
  previewImg.value = data.image
}
</script>

<template>
  <div class="m-demo-col">
    <WmSignature @submit="onSubmit" @clear="previewImg = ''" />
    <img v-if="previewImg" :src="previewImg" alt="签名预览" class="m-sign-preview" />
  </div>
</template>

<style scoped>
.m-demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.m-sign-preview {
  max-width: 240px;
  border: 1px solid var(--w-border-color, #e2e8f0);
  border-radius: 10px;
}
</style>
```

## Props

### WmSegmented Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `string \| number` | `''` | 当前选中值（支持 `v-model`） |
| options | `Array<string \| number \| { label, value, disabled? }>` | `[]` | 选项列表 |
| block | `boolean` | `true` | 是否撑满父容器宽度 |
| size | `'sm' \| 'md' \| 'lg'` | `'md'` | 尺寸 |
| disabled | `boolean` | `false` | 是否禁用 |
| glass | `boolean` | `true` | 是否启用液态玻璃质感 |

### WmRollingText Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| start-num | `number` | `0` | 起始数字 |
| target-num | `number` | `0` | 目标数字 |
| duration | `number` | `1800` | 动画时长（ms） |
| direction | `'up' \| 'down'` | `'down'` | 滚动方向 |
| stop-order | `'ltr' \| 'rtl'` | `'ltr'` | 停止顺序 |
| height | `number` | `40` | 数字卡片高度（px） |
| glass | `boolean` | `true` | 是否启用液态玻璃质感 |

### WmSignature Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | `'png' \| 'jpg' \| 'webp'` | `'png'` | 导出图片格式 |
| pen-color | `string` | 自动跟随主题文字色 | 画笔颜色 |
| line-width | `number` | `3` | 画笔线宽（px） |
| height | `number \| string` | `180` | 画布高度 |
| clear-text | `string` | `'清空'` | 清空按钮文本 |
| confirm-text | `string` | `'确认签名'` | 确认按钮文本 |
| glass | `boolean` | `true` | 是否启用液态玻璃质感 |
