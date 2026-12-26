<template>
  <div class="wm-stepper" :class="{ 'is-disabled': disabled }">
    <button
      type="button"
      class="wm-stepper__minus"
      :disabled="disabled || modelValue <= min"
      aria-label="减少"
      @click="update(modelValue - step)"
    >
      −
    </button>
    <input
      class="wm-stepper__input"
      type="number"
      :value="modelValue"
      :disabled="disabled"
      aria-label="步进器输入"
      @change="onInputChange"
    />
    <button
      type="button"
      class="wm-stepper__plus"
      :disabled="disabled || modelValue >= max"
      aria-label="增加"
      @click="update(modelValue + step)"
    >
      +
    </button>
  </div>
</template>

<script setup lang="ts">
import { wmStepperEmits, wmStepperProps } from './interface'

defineOptions({ name: 'WmStepper' })
const props = defineProps(wmStepperProps)
const emit = defineEmits(wmStepperEmits)

const clamp = (val: number) => {
  const num = props.integer ? Math.round(val) : val
  return Math.min(props.max, Math.max(props.min, num))
}

const update = (val: number) => {
  if (props.disabled || Number.isNaN(val)) return
  const next = clamp(val)
  emit('update:modelValue', next)
  emit('change', next)
}

const onInputChange = (e: Event) => {
  update(Number((e.target as HTMLInputElement).value))
}
</script>

<style lang="scss" src="./stepper.scss" />
