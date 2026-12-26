<template>
  <div class="wm-slider" :class="{ 'is-disabled': disabled }">
    <input
      class="wm-slider__input"
      type="range"
      :value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      @input="onInput"
      @change="onChange"
    />
  </div>
</template>

<script setup lang="ts">
import { wmSliderEmits, wmSliderProps } from './interface'

defineOptions({ name: 'WmSlider' })
defineProps(wmSliderProps)
const emit = defineEmits(wmSliderEmits)

const onInput = (e: Event) => {
  emit('update:modelValue', Number((e.target as HTMLInputElement).value))
}

const onChange = (e: Event) => {
  emit('change', Number((e.target as HTMLInputElement).value))
}
</script>

<style lang="scss" src="./slider.scss" />
