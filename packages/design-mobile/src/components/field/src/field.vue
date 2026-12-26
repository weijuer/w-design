<template>
  <div
    class="wm-field"
    :class="{ 'is-disabled': disabled, 'is-required': required, 'is-error': Boolean(errorMessage) }"
  >
    <label v-if="label || $slots.label" class="wm-field__label">
      <slot name="label">{{ label }}</slot>
    </label>
    <div class="wm-field__body">
      <div class="wm-field__control-wrap">
        <textarea
          v-if="type === 'textarea'"
          class="wm-field__control wm-field__textarea"
          :value="modelValue"
          :placeholder="placeholder"
          :maxlength="maxlength"
          :disabled="disabled"
          :readonly="readonly"
          :style="{ textAlign: inputAlign }"
          @input="onInput"
          @focus="emit('focus', $event)"
          @blur="emit('blur', $event)"
        />
        <input
          v-else
          class="wm-field__control"
          :type="type"
          :value="modelValue"
          :placeholder="placeholder"
          :maxlength="maxlength"
          :disabled="disabled"
          :readonly="readonly"
          :style="{ textAlign: inputAlign }"
          @input="onInput"
          @focus="emit('focus', $event)"
          @blur="emit('blur', $event)"
        />
        <button
          v-if="clearable && String(modelValue).length > 0 && !disabled && !readonly"
          type="button"
          class="wm-field__clear"
          aria-label="清除输入"
          @click="onClear"
        >
          <wm-icon name="close-outlined" />
        </button>
      </div>
      <div v-if="showWordLimit && maxlength" class="wm-field__word-limit">
        {{ String(modelValue).length }}/{{ maxlength }}
      </div>
      <div v-if="errorMessage" class="wm-field__error" role="alert">
        {{ errorMessage }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import WmIcon from '../../icon'
import { wmFieldEmits, wmFieldProps } from './interface'

defineOptions({ name: 'WmField' })
defineProps(wmFieldProps)
const emit = defineEmits(wmFieldEmits)

const onInput = (e: Event) => {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}

const onClear = () => {
  emit('update:modelValue', '')
  emit('clear')
}
</script>

<style lang="scss" src="./field.scss" />
