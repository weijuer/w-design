import type { ExtractPropTypes, PropType } from 'vue'

export type DatePickerType = 'date' | 'datetime' | 'daterange' | 'datetimerange'

export const datePickerProps = {
  modelValue: {
    type: [String, Array] as PropType<string | string[]>,
    default: ''
  },
  type: {
    type: String as PropType<DatePickerType>,
    default: 'date'
  },
  range: {
    type: Boolean,
    default: false
  },
  showTime: {
    type: Boolean,
    default: false
  },
  rangeSeparator: {
    type: String,
    default: ' 至 '
  },
  startPlaceholder: {
    type: String,
    default: '开始日期'
  },
  endPlaceholder: {
    type: String,
    default: '结束日期'
  },
  label: {
    type: String,
    default: ''
  },
  placeholder: {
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
  invalid: {
    type: Boolean,
    default: false
  },
  errorMessage: {
    type: String,
    default: ''
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const datePickerEmits = {
  'update:modelValue': (val: string | string[]) => typeof val === 'string' || Array.isArray(val),
  change: (val: string | string[]) => typeof val === 'string' || Array.isArray(val)
}

export type DatePickerProps = ExtractPropTypes<typeof datePickerProps>
export type DatePickerEmits = typeof datePickerEmits
