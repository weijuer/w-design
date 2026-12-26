<template>
  <div class="wm-rate" :class="{ 'is-disabled': disabled }" role="radiogroup">
    <button
      v-for="idx in count"
      :key="idx"
      type="button"
      role="radio"
      class="wm-rate__item"
      :class="{ 'is-active': idx <= modelValue }"
      :aria-checked="idx === modelValue"
      :disabled="disabled || readonly"
      @click="onSelect(idx)"
    >
      ★
    </button>
  </div>
</template>

<script setup lang="ts">
import { wmRateEmits, wmRateProps } from './interface'

defineOptions({ name: 'WmRate' })
const props = defineProps(wmRateProps)
const emit = defineEmits(wmRateEmits)

const onSelect = (idx: number) => {
  if (props.disabled || props.readonly) return
  emit('update:modelValue', idx)
  emit('change', idx)
}
</script>

<style lang="scss" src="./rate.scss" />
