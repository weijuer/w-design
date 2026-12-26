import type { ExtractPropTypes, PropType } from 'vue'

export const wmSearchProps = {
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: '请输入搜索关键词'
  },
  shape: {
    type: String as PropType<'square' | 'round'>,
    default: 'round'
  },
  showAction: Boolean,
  actionText: {
    type: String,
    default: '取消'
  },
  clearable: {
    type: Boolean,
    default: true
  },
  disabled: Boolean,
  glass: Boolean
} as const

export const wmSearchEmits = {
  'update:modelValue': (val: string) => typeof val === 'string',
  search: (val: string) => typeof val === 'string',
  cancel: () => true,
  clear: () => true
}

export type WmSearchProps = ExtractPropTypes<typeof wmSearchProps>
