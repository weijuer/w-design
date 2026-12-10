<template>
  <form
    class="w-form"
    :class="[`w-form--${layout}`, { 'is-disabled': disabled }]"
    novalidate
    @submit.prevent="onSubmit"
  >
    <slot></slot>
  </form>
</template>

<script setup lang="ts">
import { provide, reactive, toRefs } from 'vue'
import { FORM_KEY, type FormItemContext, formEmits, formProps } from './interface'

defineOptions({
  name: 'WForm'
})

const props = defineProps(formProps)
const emit = defineEmits(formEmits)

const fields = new Set<FormItemContext>()

const addField = (field: FormItemContext) => {
  if (field.prop) {
    fields.add(field)
  }
}

const removeField = (field: FormItemContext) => {
  fields.delete(field)
}

const emitValidate = (prop: string, isValid: boolean, message: string) => {
  emit('validate', prop, isValid, message)
}

const validateField = async (targetProps?: string | string[]): Promise<boolean> => {
  const propList = targetProps ? (Array.isArray(targetProps) ? targetProps : [targetProps]) : null

  const targets = Array.from(fields).filter(field => !propList || propList.includes(field.prop))

  if (targets.length === 0) return true

  const results = await Promise.all(targets.map(field => field.validate()))
  return results.every(Boolean)
}

const validate = (): Promise<boolean> => validateField()

const resetFields = (targetProps?: string | string[]) => {
  const propList = targetProps ? (Array.isArray(targetProps) ? targetProps : [targetProps]) : null

  fields.forEach(field => {
    if (!propList || propList.includes(field.prop)) {
      field.resetField()
    }
  })
}

const clearValidate = (targetProps?: string | string[]) => {
  const propList = targetProps ? (Array.isArray(targetProps) ? targetProps : [targetProps]) : null

  fields.forEach(field => {
    if (!propList || propList.includes(field.prop)) {
      field.clearValidate()
    }
  })
}

const onSubmit = (evt: Event) => {
  emit('submit', evt)
}

provide(
  FORM_KEY,
  reactive({
    ...toRefs(props),
    addField,
    removeField,
    emitValidate
  })
)

defineExpose({
  validate,
  validateField,
  resetFields,
  clearValidate
})
</script>

<style lang="scss" src="./form.scss" />
