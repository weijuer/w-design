<template>
  <div
    class="wm-field"
    :class="{
      'is-disabled': isDisabled,
      'is-required': required,
      'is-error': Boolean(activeError)
    }"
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
          :disabled="isDisabled"
          :readonly="isReadonly"
          :style="{ textAlign: resolvedInputAlign }"
          @input="onInput"
          @focus="emit('focus', $event)"
          @blur="onBlur"
        />
        <input
          v-else
          class="wm-field__control"
          :type="type"
          :value="modelValue"
          :placeholder="placeholder"
          :maxlength="maxlength"
          :disabled="isDisabled"
          :readonly="isReadonly"
          :style="{ textAlign: resolvedInputAlign }"
          @input="onInput"
          @focus="emit('focus', $event)"
          @blur="onBlur"
        />
        <button
          v-if="clearable && String(modelValue).length > 0 && !isDisabled && !isReadonly"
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
      <div v-if="activeError" class="wm-field__error" role="alert">
        {{ activeError }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref } from 'vue'
import WmIcon from '../../icon'
import {
  WM_FORM_KEY,
  type WmFormFieldContext,
  type WmFormValidateTrigger
} from '../../form/src/interface'
import { wmFieldEmits, wmFieldProps } from './interface'

defineOptions({ name: 'WmField' })
const props = defineProps(wmFieldProps)
const emit = defineEmits(wmFieldEmits)

const formContext = inject(WM_FORM_KEY, undefined)
const internalError = ref('')

const isDisabled = computed(() => props.disabled || Boolean(formContext?.disabled))
const isReadonly = computed(() => props.readonly || Boolean(formContext?.readonly))
const resolvedInputAlign = computed(() => props.inputAlign || formContext?.inputAlign || 'left')
const activeError = computed(() => props.errorMessage || internalError.value)

const validate = async (trigger?: WmFormValidateTrigger): Promise<string | null> => {
  const rules = props.rules || []
  const matched = rules.filter(r => {
    if (!trigger || !r.trigger) return true
    return Array.isArray(r.trigger) ? r.trigger.includes(trigger) : r.trigger === trigger
  })
  const val = props.modelValue
  const isEmpty = val === undefined || val === null || val === ''

  for (const rule of matched) {
    if (rule.required && isEmpty) {
      internalError.value = rule.message || `${props.label || props.name || '此项'}不能为空`
      return internalError.value
    }
    if (!isEmpty && rule.pattern && !rule.pattern.test(String(val))) {
      internalError.value = rule.message || '格式不正确'
      return internalError.value
    }
    if (rule.validator) {
      const res = await rule.validator(val, rule)
      if (res === false) {
        internalError.value = rule.message || '校验未通过'
        return internalError.value
      }
      if (typeof res === 'string' && res.length > 0) {
        internalError.value = res
        return internalError.value
      }
    }
  }
  internalError.value = ''
  return null
}

const resetValidation = () => {
  internalError.value = ''
}

const fieldContext: WmFormFieldContext = {
  get name() {
    return props.name
  },
  getValue: () => props.modelValue,
  validate,
  resetValidation
}

onMounted(() => {
  formContext?.addField(fieldContext)
})

onBeforeUnmount(() => {
  formContext?.removeField(fieldContext)
})

const onInput = (e: Event) => {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
  if (props.rules?.length) {
    void validate('onChange')
  }
}

const onBlur = (e: FocusEvent) => {
  emit('blur', e)
  if (props.rules?.length) {
    void validate('onBlur')
  }
}

const onClear = () => {
  emit('update:modelValue', '')
  emit('clear')
  resetValidation()
}

defineExpose({ validate, resetValidation })
</script>

<style lang="scss" src="./field.scss" />
