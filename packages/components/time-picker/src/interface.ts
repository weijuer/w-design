import type { ExtractPropTypes } from 'vue'

export const timePickerProps = {
  modelValue: {
    type: String,
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  min: {
    type: String,
    default: ''
  },
  max: {
    type: String,
    default: ''
  },
  step: {
    type: [Number, String],
    default: undefined
  },
  disabled: {
    type: Boolean,
    default: false
  },
  readonly: {
    type: Boolean,
    default: false
  },
  clearable: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: false
  }
}

export const timePickerEmits = {
  'update:modelValue': (val: string) => typeof val === 'string',
  change: (val: string) => typeof val === 'string'
}

export type TimePickerProps = ExtractPropTypes<typeof timePickerProps>
export type TimePickerEmits = typeof timePickerEmits
