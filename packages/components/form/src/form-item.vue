<template>
  <div
    class="w-form-item"
    :class="{
      'is-required': isRequired,
      'is-error': validateState === 'error',
      'is-success': validateState === 'success'
    }"
  >
    <label
      v-if="label || $slots.label"
      class="w-form-item__label"
      :style="labelStyle"
      :for="fieldId"
    >
      <slot name="label">{{ label }}</slot>
    </label>
    <div class="w-form-item__content">
      <slot></slot>
      <div v-if="showMessage && displayError" :id="errorId" class="w-form-item__error" role="alert">
        {{ displayError }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { isEmail, isURL } from '@w-design/utils'
import { useId } from '../../_utils'
import {
  FORM_KEY,
  type FormItemContext,
  type FormRule,
  type FormValidateTrigger,
  formItemProps
} from './interface'

defineOptions({
  name: 'WFormItem'
})

const props = defineProps(formItemProps)
const formContext = inject(FORM_KEY, undefined)

const uid = useId()
const fieldId = computed(() => (props.prop ? `w-field-${props.prop}-${uid}` : undefined))
const errorId = computed(() => `w-field-error-${uid}`)

const validateState = ref<'idle' | 'error' | 'success'>('idle')
const validateMessage = ref('')
let initialValue: any = undefined

const displayError = computed(() => props.error || validateMessage.value)

watch(
  () => props.error,
  val => {
    if (val) {
      validateState.value = 'error'
      validateMessage.value = val
    } else if (validateState.value === 'error' && !validateMessage.value) {
      validateState.value = 'idle'
    }
  }
)

const normalizedRules = computed<FormRule[]>(() => {
  const formRules = props.prop && formContext?.rules ? formContext.rules[props.prop] : undefined
  const merged: FormRule[] = []

  if (formRules) {
    merged.push(...(Array.isArray(formRules) ? formRules : [formRules]))
  }
  if (props.rules) {
    merged.push(...(Array.isArray(props.rules) ? props.rules : [props.rules]))
  }
  if (props.required && !merged.some(r => r.required)) {
    merged.unshift({ required: true, message: `${props.label || props.prop || '此项'}不能为空` })
  }
  return merged
})

const isRequired = computed(() => props.required || normalizedRules.value.some(r => r.required))

const labelStyle = computed(() => {
  if (formContext?.layout === 'vertical') return undefined
  const width = props.labelWidth ?? formContext?.labelWidth
  if (!width) return undefined
  return {
    width: typeof width === 'number' ? `${width}px` : width,
    textAlign: formContext?.labelAlign ?? 'right'
  }
})

const parsePath = (path: string): string[] =>
  path
    .replace(/\[(\d+)\]/g, '.$1')
    .split('.')
    .filter(Boolean)

const getByPath = (obj: Record<string, any> | undefined, path: string): any => {
  if (!obj || !path) return undefined
  if (path in obj) return obj[path]
  return parsePath(path).reduce<any>((acc, key) => (acc != null ? acc[key] : undefined), obj)
}

const setByPath = (obj: Record<string, any> | undefined, path: string, value: any) => {
  if (!obj || !path) return
  if (path in obj || !path.includes('.')) {
    obj[path] = value
    return
  }
  const keys = parsePath(path)
  let current: any = obj
  for (let i = 0; i < keys.length - 1; i++) {
    if (current[keys[i]] == null || typeof current[keys[i]] !== 'object') return
    current = current[keys[i]]
  }
  current[keys[keys.length - 1]] = value
}

const getFieldValue = () => {
  if (!props.prop || !formContext?.model) return undefined
  return getByPath(formContext.model, props.prop)
}

const isEmptyValue = (val: any) =>
  val === undefined || val === null || val === '' || (Array.isArray(val) && val.length === 0)

const runSingleRule = async (rule: FormRule, value: any): Promise<string | null> => {
  if (rule.required && isEmptyValue(value)) {
    return rule.message || `${props.label || props.prop || '此项'}为必填项`
  }

  if (isEmptyValue(value)) return null

  if (rule.type === 'email' && !isEmail(String(value))) {
    return rule.message || '请输入有效的邮箱地址'
  }
  if (rule.type === 'url' && !isURL(String(value))) {
    return rule.message || '请输入有效的 URL 地址'
  }
  if (rule.type === 'number' && typeof value !== 'number' && Number.isNaN(Number(value))) {
    return rule.message || '请输入有效数字'
  }
  if (rule.min !== undefined) {
    const len = typeof value === 'number' ? value : String(value).length
    if (len < rule.min) {
      return rule.message || `不能少于 ${rule.min}`
    }
  }
  if (rule.max !== undefined) {
    const len = typeof value === 'number' ? value : String(value).length
    if (len > rule.max) {
      return rule.message || `不能超过 ${rule.max}`
    }
  }
  if (rule.pattern && !rule.pattern.test(String(value))) {
    return rule.message || '格式不符合要求'
  }
  if (rule.validator) {
    try {
      const result = await rule.validator(rule, value)
      if (result === false) {
        return rule.message || '校验失败'
      }
      if (typeof result === 'string' && result.length > 0) {
        return result
      }
    } catch (err: any) {
      return err?.message || rule.message || '校验失败'
    }
  }
  return null
}

const validate = async (trigger?: FormValidateTrigger): Promise<boolean> => {
  const rules = normalizedRules.value.filter(rule => {
    if (!trigger || !rule.trigger) return true
    return Array.isArray(rule.trigger) ? rule.trigger.includes(trigger) : rule.trigger === trigger
  })

  if (rules.length === 0) {
    validateState.value = 'idle'
    validateMessage.value = ''
    return true
  }

  const value = getFieldValue()
  for (const rule of rules) {
    const errMsg = await runSingleRule(rule, value)
    if (errMsg) {
      validateState.value = 'error'
      validateMessage.value = errMsg
      formContext?.emitValidate(props.prop, false, errMsg)
      return false
    }
  }

  validateState.value = 'success'
  validateMessage.value = ''
  formContext?.emitValidate(props.prop, true, '')
  return true
}

const clearValidate = () => {
  validateState.value = 'idle'
  validateMessage.value = ''
}

const resetField = () => {
  if (props.prop && formContext?.model) {
    setByPath(
      formContext.model,
      props.prop,
      Array.isArray(initialValue) ? [...initialValue] : initialValue
    )
  }
  clearValidate()
}

const context: FormItemContext = {
  get prop() {
    return props.prop
  },
  validate,
  resetField,
  clearValidate
}

onMounted(() => {
  if (props.prop) {
    const val = getFieldValue()
    initialValue = Array.isArray(val) ? [...val] : val
    formContext?.addField(context)
  }
})

watch(
  () => props.prop,
  (newProp, oldProp) => {
    if (newProp && !oldProp) {
      const val = getFieldValue()
      initialValue = Array.isArray(val) ? [...val] : val
      formContext?.addField(context)
    } else if (!newProp && oldProp) {
      formContext?.removeField(context)
    }
  }
)

onBeforeUnmount(() => {
  formContext?.removeField(context)
})

defineExpose({
  validate,
  resetField,
  clearValidate
})
</script>
