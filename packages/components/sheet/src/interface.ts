import type { ExtractPropTypes, PropType } from 'vue'

export type SheetSide = 'bottom' | 'right' | 'left' | 'top'
export type SheetSize = 'sm' | 'md' | 'lg' | 'auto' | string | number

export const sheetProps = {
  modelValue: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  side: {
    type: String as PropType<SheetSide>,
    default: 'bottom'
  },
  size: {
    type: [String, Number] as PropType<SheetSize>,
    default: 'md'
  },
  showHandle: {
    type: Boolean,
    default: true
  },
  closable: {
    type: Boolean,
    default: true
  },
  mask: {
    type: Boolean,
    default: true
  },
  maskClosable: {
    type: Boolean,
    default: true
  },
  closeOnEsc: {
    type: Boolean,
    default: true
  },
  showFooter: {
    type: Boolean,
    default: false
  },
  okText: {
    type: String,
    default: '确认'
  },
  cancelText: {
    type: String,
    default: '取消'
  },
  glass: {
    type: Boolean,
    default: true
  },
  zIndex: {
    type: Number,
    default: 1000
  },
  to: {
    type: String,
    default: 'body'
  }
} as const

export const sheetEmits = {
  'update:modelValue': (val: boolean) => typeof val === 'boolean',
  open: () => true,
  close: () => true,
  ok: () => true,
  cancel: () => true
}

export type SheetProps = ExtractPropTypes<typeof sheetProps>
export type SheetEmits = typeof sheetEmits
