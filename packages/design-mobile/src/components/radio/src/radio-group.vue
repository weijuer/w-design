<template>
  <div class="wm-radio-group" :class="`is-${direction}`" role="radiogroup">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { provide, toRef } from 'vue'
import {
  MOBILE_RADIO_GROUP_KEY,
  type MobileRadioValue,
  wmRadioGroupEmits,
  wmRadioGroupProps
} from './interface'

defineOptions({ name: 'WmRadioGroup' })
const props = defineProps(wmRadioGroupProps)
const emit = defineEmits(wmRadioGroupEmits)

const updateValue = (val: MobileRadioValue) => {
  emit('update:modelValue', val)
  emit('change', val)
}

provide(MOBILE_RADIO_GROUP_KEY, {
  modelValue: toRef(props, 'modelValue'),
  disabled: toRef(props, 'disabled'),
  updateValue
})
</script>
