<template>
  <div
    class="w-segmented"
    :class="[`w-segmented--${size}`, { 'is-block': block, 'is-disabled': disabled }]"
    role="radiogroup"
  >
    <button
      v-for="opt in normalizedOptions"
      :key="opt.value"
      type="button"
      role="radio"
      class="w-segmented__item"
      :class="{
        'is-active': opt.value === modelValue,
        'is-disabled': disabled || opt.disabled
      }"
      :aria-checked="opt.value === modelValue"
      :disabled="disabled || opt.disabled"
      @click="onSelect(opt)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { type SegmentedOption, segmentedEmits, segmentedProps } from './interface'

defineOptions({
  name: 'WSegmented'
})

const props = defineProps(segmentedProps)
const emit = defineEmits(segmentedEmits)

const normalizedOptions = computed<SegmentedOption[]>(() =>
  props.options.map(item =>
    typeof item === 'object' ? item : { label: String(item), value: item }
  )
)

const onSelect = (opt: SegmentedOption) => {
  if (props.disabled || opt.disabled || opt.value === props.modelValue) return
  emit('update:modelValue', opt.value)
  emit('change', opt.value)
}
</script>

<style lang="scss" src="./segmented.scss" />
