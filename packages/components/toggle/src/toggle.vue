<template>
  <button
    type="button"
    class="w-toggle"
    :class="[
      `w-toggle--${size}`,
      `w-toggle--${variant}`,
      { 'is-pressed': modelValue, 'is-disabled': disabled }
    ]"
    :aria-pressed="modelValue"
    :aria-label="ariaLabel"
    :disabled="disabled"
    @click="toggle"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { toggleEmits, toggleProps } from './interface'

defineOptions({ name: 'WToggle' })

const props = defineProps(toggleProps)
const emit = defineEmits(toggleEmits)

const toggle = () => {
  if (props.disabled) return
  const nextValue = !props.modelValue
  emit('update:modelValue', nextValue)
  emit('change', nextValue)
}
</script>

<style lang="scss" src="./toggle.scss" />
