# Switch / Stepper / Rate 表单控件

移动端常用录入控件集合：开关、步进器、复选框、单选框、评分与滑块。

## 综合示例

```vue preview
<template>
  <div style="max-width: 390px; margin: 0 auto;">
    <WmCellGroup inset>
      <WmCell title="开关 Switch">
        <template #value><WmSwitch v-model="checked" /></template>
      </WmCell>
      <WmCell title="步进器 Stepper">
        <template #value><WmStepper v-model="count" :min="1" :max="10" /></template>
      </WmCell>
      <WmCell title="评分 Rate">
        <template #value><WmRate v-model="rate" /></template>
      </WmCell>
      <WmCell title="滑块 Slider">
        <template #value><WmSlider v-model="sliderVal" /></template>
      </WmCell>
    </WmCellGroup>
    <div style="padding: 12px 16px;">
      <WmCheckboxGroup v-model="checks" direction="horizontal">
        <WmCheckbox name="a">选项 A</WmCheckbox>
        <WmCheckbox name="b">选项 B</WmCheckbox>
      </WmCheckboxGroup>
    </div>
    <div style="padding: 0 16px;">
      <WmRadioGroup v-model="radio" direction="horizontal">
        <WmRadio name="1">单选 1</WmRadio>
        <WmRadio name="2">单选 2</WmRadio>
      </WmRadioGroup>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  WmCell,
  WmCellGroup,
  WmCheckbox,
  WmCheckboxGroup,
  WmRadio,
  WmRadioGroup,
  WmRate,
  WmSlider,
  WmStepper,
  WmSwitch
} from 'w-design-mobile'

const checked = ref(true)
const count = ref(2)
const rate = ref(4)
const sliderVal = ref(50)
const checks = ref(['a'])
const radio = ref('1')
</script>
```
