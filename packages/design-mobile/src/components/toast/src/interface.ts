import type { ExtractPropTypes, PropType } from 'vue'

export type MobileToastType = 'text' | 'loading' | 'success' | 'fail'
export type MobileToastPosition = 'top' | 'middle' | 'bottom'

export interface ToastOptions {
  type?: MobileToastType
  message?: string | number
  position?: MobileToastPosition
  duration?: number
  forbidClick?: boolean
}

export const wmToastProps = {
  show: Boolean,
  type: {
    type: String as PropType<MobileToastType>,
    default: 'text'
  },
  message: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  position: {
    type: String as PropType<MobileToastPosition>,
    default: 'middle'
  },
  forbidClick: Boolean
} as const

export type WmToastProps = ExtractPropTypes<typeof wmToastProps>
