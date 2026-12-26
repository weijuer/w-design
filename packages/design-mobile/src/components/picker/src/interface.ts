import type { ExtractPropTypes, PropType } from 'vue'

export interface MobilePickerOption {
  text: string
  value: string | number
  disabled?: boolean
}

export const wmPickerProps = {
  modelValue: {
    type: Array as PropType<Array<string | number>>,
    default: () => []
  },
  columns: {
    type: Array as PropType<MobilePickerOption[] | MobilePickerOption[][]>,
    default: () => []
  },
  title: {
    type: String,
    default: ''
  },
  confirmButtonText: {
    type: String,
    default: '确认'
  },
  cancelButtonText: {
    type: String,
    default: '取消'
  },
  showToolbar: {
    type: Boolean,
    default: true
  }
} as const

export const wmPickerEmits = {
  'update:modelValue': (val: Array<string | number>) => Array.isArray(val),
  confirm: (val: Array<string | number>) => Array.isArray(val),
  cancel: () => true,
  change: (val: Array<string | number>) => Array.isArray(val)
}

export type WmPickerProps = ExtractPropTypes<typeof wmPickerProps>
