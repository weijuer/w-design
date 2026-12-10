# InputSearch 搜索框

带有搜索触发按钮与加载状态的搜索输入框，适合列表检索与全局搜索场景。

## 基础用法与搜索按钮

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WInputSearch, message } from 'w-design-vue'

const keyword = ref('')
const loading = ref(false)

const onSearch = (val: string) => {
  loading.value = true
  message.primary(`正在搜索：${val || '全部内容'}`)
  setTimeout(() => {
    loading.value = false
  }, 600)
}
</script>

<template>
  <div class="demo-space">
    <WInputSearch
      v-model="keyword"
      placeholder="输入关键词回车或点击搜索"
      @search="onSearch"
    />
    <WInputSearch
      v-model="keyword"
      theme="primary"
      enter-button="搜索"
      :loading="loading"
      placeholder="带自定义文字按钮与加载态"
      @search="onSearch"
    />
  </div>
</template>

<style scoped>
.demo-space {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 420px;
}
</style>
```

## Props

继承 `WInput` 全部属性，并扩展：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| enter-button | `string \| object` | - | 自定义搜索按钮文案或组件 |
| loading | `boolean` | `false` | 是否处于搜索加载中 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| search | 点击搜索按钮或按下回车时触发 | `(value: string)` |
