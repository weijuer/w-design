# Search 搜索

用于移动端搜索场景，支持圆角形状、右侧取消动作与 Liquid Glass 质感。

## 基础用法

```vue preview
<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px;">
    <WmSearch v-model="val1" placeholder="请输入搜索关键词" />
    <WmSearch v-model="val2" show-action glass @search="onSearch" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { WmSearch, showToast } from 'w-design-mobile'

const val1 = ref('')
const val2 = ref('')

const onSearch = (v: string) => {
  showToast(`搜索：${v}`)
}
</script>
```
