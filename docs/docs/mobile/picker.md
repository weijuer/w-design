# Picker 选择器

移动端单列与多列选择器，通常配合 `WmPopup` 底部弹出使用。

## 弹出选择示例

```vue preview
<template>
  <div style="max-width: 390px; margin: 0 auto;">
    <WmCellGroup inset>
      <WmCell title="所在城市" :value="cityText" is-link @click="show = true" />
    </WmCellGroup>
    <WmPopup v-model:show="show" position="bottom" round>
      <WmPicker
        v-model="selected"
        title="选择城市"
        :columns="columns"
        @confirm="onConfirm"
        @cancel="show = false"
      />
    </WmPopup>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { WmCell, WmCellGroup, WmPicker, WmPopup } from 'w-design-mobile'

const show = ref(false)
const selected = ref(['sh'])
const columns = [
  { text: '上海', value: 'sh' },
  { text: '北京', value: 'bj' },
  { text: '杭州', value: 'hz' },
  { text: '深圳', value: 'sz' }
]

const cityText = computed(() => columns.find(c => c.value === selected.value[0])?.text ?? '请选择')
const onConfirm = () => {
  show.value = false
}
</script>
```
