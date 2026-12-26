<template>
  <button
    type="button"
    role="switch"
    class="wm-switch"
    :class="{ 'is-checked': modelValue, 'is-disabled': disabled, 'is-loading': loading }"
    :style="{
      fontSize: `${size}px`,
      backgroundColor: modelValue && activeColor ? activeColor : undefined
    }"
    :aria-checked="modelValue"
    :disabled="disabled || loading"
    @click="toggle"
  >
    <span class="wm-switch__node">
      <span v-if="loading" class="wm-switch__loading" />
    </span>
  </button>
</template>

<script setup lang="ts">
import { wmSwitchEmits, wmSwitchProps } from './interface'

defineOptions({ name: 'WmSwitch' })
const props = defineProps(wmSwitchProps)
const emit = defineEmits(wmSwitchEmits)

const toggle = () => {
  if (props.disabled || props.loading) return
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<style lang="scss" src="./switch.scss" />
