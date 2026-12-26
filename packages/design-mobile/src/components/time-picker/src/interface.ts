import type { ExtractPropTypes, PropType } from 'vue'

export type MobileTimeColumnType = 'hour' | 'minute' | 'second'

export const wmTimePickerProps = {
  modelValue: {
    type: Array as PropType<string[]>,
    default: () => ['12', '00']
  },
  title: {
    type: String,
    default: '选择时间'
  },
  columnsType: {
    type: Array as PropType<MobileTimeColumnType[]>,
    default: () => ['hour', 'minute']
  }
} as const

export const wmTimePickerEmits = {
  'update:modelValue': (val: string[]) => Array.isArray(val),
  change: (val: string[]) => Array.isArray(val),
  confirm: (val: string[]) => Array.isArray(val),
  cancel: () => true
}

export type WmTimePickerProps = ExtractPropTypes<typeof wmTimePickerProps>
