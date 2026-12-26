import type { ExtractPropTypes, PropType } from 'vue'

export type MobileDateColumnType = 'year' | 'month' | 'day'

export const wmDatePickerProps = {
  modelValue: {
    type: Array as PropType<string[]>,
    default: () => ['2026', '01', '01']
  },
  title: {
    type: String,
    default: '选择日期'
  },
  columnsType: {
    type: Array as PropType<MobileDateColumnType[]>,
    default: () => ['year', 'month', 'day']
  },
  minYear: {
    type: Number,
    default: 2020
  },
  maxYear: {
    type: Number,
    default: 2030
  }
} as const

export const wmDatePickerEmits = {
  'update:modelValue': (val: string[]) => Array.isArray(val),
  change: (val: string[]) => Array.isArray(val),
  confirm: (val: string[]) => Array.isArray(val),
  cancel: () => true
}

export type WmDatePickerProps = ExtractPropTypes<typeof wmDatePickerProps>
