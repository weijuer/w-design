import type { ExtractPropTypes, PropType } from 'vue'

export const tagInputProps = {
  modelValue: {
    type: Array as PropType<string[]>,
    default: () => []
  },
  placeholder: {
    type: String,
    default: '输入标签后按回车添加'
  },
  max: {
    type: Number,
    default: undefined
  },
  allowDuplicates: {
    type: Boolean,
    default: false
  },
  clearable: {
    type: Boolean,
    default: true
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String as PropType<'primary' | 'success' | 'warning' | 'danger' | 'info'>,
    default: 'primary'
  }
} as const

export const tagInputEmits = {
  'update:modelValue': (val: string[]) => Array.isArray(val),
  change: (val: string[]) => Array.isArray(val),
  add: (tag: string) => typeof tag === 'string',
  remove: (tag: string, index: number) => typeof tag === 'string' && typeof index === 'number'
}

export type TagInputProps = ExtractPropTypes<typeof tagInputProps>
export type TagInputEmits = typeof tagInputEmits
