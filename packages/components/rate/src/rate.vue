<template>
  <div
    class="w-rate"
    :class="{ 'is-disabled': disabled }"
    role="radiogroup"
    aria-label="Rating"
    @mouseleave="hoverValue = 0"
  >
    <button
      v-for="item in count"
      :key="item"
      type="button"
      class="w-rate__item"
      :class="{ 'is-active': item <= displayValue }"
      role="radio"
      :aria-checked="item === modelValue"
      :aria-label="`${item} star`"
      :disabled="disabled"
      @mouseenter="!disabled && (hoverValue = item)"
      @click="selectValue(item)"
      @keydown.right.prevent="stepValue(1)"
      @keydown.up.prevent="stepValue(1)"
      @keydown.left.prevent="stepValue(-1)"
      @keydown.down.prevent="stepValue(-1)"
    >
      <span class="w-rate__star" aria-hidden="true">★</span>
    </button>
    <span v-if="showText && currentText" class="w-rate__text">{{ currentText }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { rateEmits, rateProps } from './interface'

defineOptions({
  name: 'WRate'
})

const props = defineProps(rateProps)
const emit = defineEmits(rateEmits)

const hoverValue = ref(0)

const displayValue = computed(() => hoverValue.value || props.modelValue)
const currentText = computed(() => {
  const idx = Math.ceil(displayValue.value) - 1
  if (idx < 0) return ''
  return props.texts[idx] ?? `${displayValue.value}`
})

const selectValue = (val: number) => {
  if (props.disabled) return
  const next = props.clearable && props.modelValue === val ? 0 : val
  emit('update:modelValue', next)
  emit('change', next)
}

const stepValue = (delta: number) => {
  if (props.disabled) return
  const next = Math.min(props.count, Math.max(0, props.modelValue + delta))
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<style lang="scss" src="./rate.scss" />
