import type { ExtractPropTypes, PropType } from 'vue'

export interface CascaderOption {
  label: string
  value: string | number
  disabled?: boolean
  children?: CascaderOption[]
}

export const cascaderProps = {
  modelValue: {
    type: Array as PropType<Array<string | number>>,
    default: () => []
  },
  options: {
    type: Array as PropType<CascaderOption[]>,
    default: () => []
  },
  placeholder: {
    type: String,
    default: '请选择'
  },
  separator: {
    type: String,
    default: ' / '
  },
  clearable: {
    type: Boolean,
    default: true
  },
  disabled: {
    type: Boolean,
    default: false
  },
  expandTrigger: {
    type: String as PropType<'click' | 'hover'>,
    default: 'click'
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const cascaderEmits = {
  'update:modelValue': (val: Array<string | number>) => Array.isArray(val),
  change: (val: Array<string | number>, selectedOptions: CascaderOption[]) =>
    Array.isArray(val) && Array.isArray(selectedOptions)
}

export type CascaderProps = ExtractPropTypes<typeof cascaderProps>
export type CascaderEmits = typeof cascaderEmits
