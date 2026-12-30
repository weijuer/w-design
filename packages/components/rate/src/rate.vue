<template>
  <div
    class="w-rate"
    :class="{ 'is-disabled': disabled, 'is-glass': glass }"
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
      <svg class="w-rate__star" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <defs>
          <linearGradient :id="`w-rate-grad-${item}`" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffd60a" />
            <stop offset="100%" stop-color="#ff9f0a" />
          </linearGradient>
        </defs>
        <path
          class="w-rate__star-path"
          :fill="item <= displayValue ? `url(#w-rate-grad-${item})` : 'currentColor'"
          d="M12 2.4l2.86 5.8 6.4.93-4.63 4.51 1.09 6.37L12 17l-5.72 3.01 1.09-6.37L2.74 9.13l6.4-.93L12 2.4z"
        />
      </svg>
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
