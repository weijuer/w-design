import type { ExtractPropTypes } from 'vue'

export interface MobileDialogOptions {
  title?: string
  message?: string
  confirmButtonText?: string
  cancelButtonText?: string
  showCancelButton?: boolean
  glass?: boolean
}

export const wmDialogProps = {
  show: Boolean,
  title: {
    type: String,
    default: ''
  },
  message: {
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
  showConfirmButton: {
    type: Boolean,
    default: true
  },
  showCancelButton: Boolean,
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmDialogEmits = {
  'update:show': (val: boolean) => typeof val === 'boolean',
  confirm: () => true,
  cancel: () => true
}

export type WmDialogProps = ExtractPropTypes<typeof wmDialogProps>
