# ActionSheet 动作面板

底部弹出的模态菜单，用于展示多个操作选项。

## 基础用法

```vue preview
<template>
  <div style="max-width: 390px; margin: 0 auto;">
    <WmButton type="primary" @click="show = true">打开动作面板</WmButton>
    <WmActionSheet
      v-model:show="show"
      description="请选择对当前内容的操作"
      :actions="actions"
      @select="onSelect"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { WmActionSheet, WmButton, showToast } from 'w-design-mobile'

const show = ref(false)
const actions = [
  { name: '分享给好友' },
  { name: '复制链接', subname: '将内容链接复制到剪贴板' },
  { name: '删除内容', color: '#ff4d4f' }
]

const onSelect = (item: { name: string }) => {
  showToast(`选择了：${item.name}`)
}
</script>
```
