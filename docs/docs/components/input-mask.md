# InputMask 掩码输入框

按指定格式模板实时约束用户输入，内置手机号、日期、银行卡与自定义掩码模式。

## 常见格式预设

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WInputMask, message } from 'w-design-vue'

const phone = ref('')
const date = ref('')
const card = ref('')
const code = ref('')
</script>

<template>
  <div class="demo-space">
    <WInputMask
      v-model="phone"
      mask="111-1111-1111"
      phone
      label="手机号"
      placeholder="___-____-____"
      @complete="(val) => message.success(`手机号输入完成：${val}`)"
    />
    <WInputMask
      v-model="date"
      mask="1111-11-11"
      date
      label="日期"
      placeholder="YYYY-MM-DD"
    />
    <WInputMask
      v-model="card"
      mask="1111 1111 1111 1111"
      credit-card
      label="银行卡号"
      placeholder="____ ____ ____ ____"
    />
    <WInputMask
      v-model="code"
      mask="AA-1111"
      theme="primary"
      label="自定义编号（2位字母 + 4位数字）"
      placeholder="AB-1234"
    />
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 380px;
}
</style>
```

## Props

继承 `WInput` 全部属性，并扩展：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| mask | `string \| Pattern` | 必填 | 掩码模板（`1` 数字、`A` 字母、`*` 任意字符） |
| placeholder-char | `string` | `'_'` | 占位符号 |
| upper-case | `boolean` | `true` | 是否自动将字母转为大写 |
| phone | `boolean` | `false` | 手机号预设模式 |
| date | `boolean` | `false` | 日期预设模式 |
| currency | `boolean` | `false` | 货币预设模式 |
| credit-card | `boolean` | `false` | 银行卡预设模式 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 值更新时触发 | `(value: string)` |
| complete | 掩码全部填写完成时触发 | `(value: string)` |
| change | 值变化时触发 | `(event: Event)` |
