import type { ExtractPropTypes, PropType } from 'vue'

export type ToastColor = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type ToastType = ToastColor | 'error'
export type ToastPlacement =
  | 'bottom-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'top-right'
  | 'top-left'
  | 'top-center'

export interface ToastOptions {
  id?: string
  title?: string
  description?: string
  message?: string
  color?: ToastColor
  type?: ToastType
  placement?: ToastPlacement
  position?: ToastPlacement
  duration?: number
  closable?: boolean
  offset?: number
  actionText?: string
  onAction?: () => void
  onClose?: () => void
  glass?: boolean
}

export const toastProps = {
  id: {
    type: String,
    default: ''
  },
  modelValue: {
    type: Boolean,
    default: true
  },
  title: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    default: ''
  },
  color: {
    type: String as PropType<ToastColor>,
    default: 'default'
  },
  type: {
    type: String as PropType<ToastType>,
    default: undefined
  },
  placement: {
    type: String as PropType<ToastPlacement>,
    default: 'bottom-right'
  },
  duration: {
    type: Number,
    default: 4000
  },
  closable: {
    type: Boolean,
    default: true
  },
  actionText: {
    type: String,
    default: ''
  },
  glass: {
    type: Boolean,
    default: true
  },
  standalone: {
    type: Boolean,
    default: false
  }
} as const

export const toastEmits = {
  'update:modelValue': (val: boolean) => typeof val === 'boolean',
  close: () => true,
  action: () => true
}

export type ToastProps = ExtractPropTypes<typeof toastProps>
export type ToastEmits = typeof toastEmits
