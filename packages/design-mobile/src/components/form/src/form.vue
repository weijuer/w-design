<template>
  <form
    class="wm-form"
    :class="{ 'is-inset': inset, 'is-glass': glass }"
    novalidate
    @submit.prevent="onSubmit"
  >
    <slot></slot>
  </form>
</template>

<script setup lang="ts">
import { provide, reactive, toRefs } from 'vue'
import { WM_FORM_KEY, type WmFormFieldContext, wmFormEmits, wmFormProps } from './interface'

defineOptions({ name: 'WmForm' })

const props = defineProps(wmFormProps)
const emit = defineEmits(wmFormEmits)

const fields = new Set<WmFormFieldContext>()

const addField = (field: WmFormFieldContext) => {
  fields.add(field)
}

const removeField = (field: WmFormFieldContext) => {
  fields.delete(field)
}

const getValues = (): Record<string, any> => {
  const values: Record<string, any> = {}
  fields.forEach(field => {
    if (field.name) {
      values[field.name] = field.getValue()
    }
  })
  return values
}

const validate = async (names?: string | string[]): Promise<boolean> => {
  const targetList = names ? (Array.isArray(names) ? names : [names]) : null
  const targets = Array.from(fields).filter(f => !targetList || targetList.includes(f.name))
  const results = await Promise.all(targets.map(f => f.validate()))
  return results.every(err => !err)
}

const resetValidation = (names?: string | string[]) => {
  const targetList = names ? (Array.isArray(names) ? names : [names]) : null
  fields.forEach(f => {
    if (!targetList || targetList.includes(f.name)) {
      f.resetValidation()
    }
  })
}

const onSubmit = async () => {
  const errors: Array<{ name: string; message: string }> = []
  for (const field of fields) {
    const err = await field.validate()
    if (err) {
      errors.push({ name: field.name, message: err })
    }
  }
  const values = getValues()
  if (errors.length === 0) {
    emit('submit', values)
  } else {
    emit('failed', { values, errors })
  }
}

provide(
  WM_FORM_KEY,
  reactive({
    ...toRefs(props),
    addField,
    removeField
  })
)

defineExpose({
  validate,
  resetValidation,
  getValues,
  submit: onSubmit
})
</script>

<style lang="scss" src="./form.scss" />
