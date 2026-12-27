import type { ExtractPropTypes, PropType } from 'vue'
import type { PopoverPlacement } from '../../popover'

export const popconfirmProps = {
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  confirmText: {
    type: String,
    default: '确定'
  },
  cancelText: {
    type: String,
    default: '取消'
  },
  confirmType: {
    type: String as PropType<'primary' | 'danger' | 'warning' | 'success'>,
    default: 'primary'
  },
  icon: {
    type: String,
    default: 'exclamation-outlined'
  },
  placement: {
    type: String as PropType<PopoverPlacement>,
    default: 'top'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  offset: {
    type: Number,
    default: 8
  },
  showArrow: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const popconfirmEmits = {
  confirm: () => true,
  cancel: () => true
}

export type PopconfirmProps = ExtractPropTypes<typeof popconfirmProps>
export type PopconfirmEmits = typeof popconfirmEmits
