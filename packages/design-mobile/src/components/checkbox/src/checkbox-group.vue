<template>
  <div class="wm-checkbox-group" :class="`is-${direction}`" role="group">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { provide, toRef } from 'vue'
import {
  MOBILE_CHECKBOX_GROUP_KEY,
  type MobileCheckboxValue,
  wmCheckboxGroupEmits,
  wmCheckboxGroupProps
} from './interface'

defineOptions({ name: 'WmCheckboxGroup' })
const props = defineProps(wmCheckboxGroupProps)
const emit = defineEmits(wmCheckboxGroupEmits)

const toggleValue = (val: MobileCheckboxValue) => {
  const list = [...props.modelValue]
  const idx = list.indexOf(val)
  if (idx === -1) list.push(val)
  else list.splice(idx, 1)
  emit('update:modelValue', list)
  emit('change', list)
}

provide(MOBILE_CHECKBOX_GROUP_KEY, {
  modelValue: toRef(props, 'modelValue'),
  disabled: toRef(props, 'disabled'),
  toggleValue
})
</script>
