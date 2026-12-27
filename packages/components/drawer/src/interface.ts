import type { ExtractPropTypes, PropType } from 'vue'

export type DrawerPlacement = 'left' | 'right' | 'top' | 'bottom'
export type DrawerBackdrop = 'opaque' | 'blur' | 'transparent'
export type DrawerRadius = 'none' | 'sm' | 'md' | 'lg'
export type DrawerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full' | string | number

export const drawerProps = {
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
  placement: {
    type: String as PropType<DrawerPlacement>,
    default: 'right',
    validator(value: string) {
      return ['left', 'right', 'top', 'bottom'].includes(value)
    }
  },
  size: {
    type: [String, Number] as PropType<DrawerSize>,
    default: 'md'
  },
  backdrop: {
    type: String as PropType<DrawerBackdrop>,
    default: 'blur'
  },
  radius: {
    type: String as PropType<DrawerRadius>,
    default: 'lg'
  },
  detached: {
    type: Boolean,
    default: false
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
  destroyOnClose: {
    type: Boolean,
    default: false
  },
  zIndex: {
    type: Number,
    default: 1000
  },
  to: {
    type: String,
    default: 'body'
  },
  showFooter: {
    type: Boolean,
    default: false
  },
  okText: {
    type: String,
    default: '确定'
  },
  cancelText: {
    type: String,
    default: '取消'
  },
  confirmLoading: {
    type: Boolean,
    default: false
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const drawerEmits = {
  'update:modelValue': (val: boolean) => typeof val === 'boolean',
  open: () => true,
  close: () => true,
  ok: () => true,
  cancel: () => true
}

export type DrawerProps = ExtractPropTypes<typeof drawerProps>
export type DrawerEmits = typeof drawerEmits
