<template>
  <div class="w-slider" :class="{ 'is-disabled': disabled }">
    <input
      class="w-slider__input"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :value="modelValue"
      :disabled="disabled"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="modelValue"
      :style="trackStyle"
      @input="onInput"
      @change="onChange"
    />
    <span v-if="showValue" class="w-slider__value">{{ modelValue }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { sliderEmits, sliderProps } from './interface'

defineOptions({
  name: 'WSlider'
})

const props = defineProps(sliderProps)
const emit = defineEmits(sliderEmits)

const percent = computed(() => {
  const span = props.max - props.min
  if (span <= 0) return 0
  return Math.min(100, Math.max(0, ((props.modelValue - props.min) / span) * 100))
})

const trackStyle = computed(() => ({
  '--w-slider-progress': `${percent.value}%`
}))

const onInput = (e: Event) => {
  const val = Number((e.target as HTMLInputElement).value)
  emit('update:modelValue', val)
}

const onChange = (e: Event) => {
  const val = Number((e.target as HTMLInputElement).value)
  emit('change', val)
}
</script>

<style lang="scss" src="./slider.scss" />
