import type { ExtractPropTypes, PropType } from 'vue'

export type NotificationType = 'primary' | 'info' | 'success' | 'warning' | 'error'
export type NotificationPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'

export interface NotificationOptions {
  id?: string
  title?: string
  message: string
  type?: NotificationType
  position?: NotificationPosition
  duration?: number
  closable?: boolean
  offset?: number
  glass?: boolean
  onClose?: () => void
}

export interface NotificationHandler {
  close: () => void
}

export const notificationProps = {
  id: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    default: ''
  },
  type: {
    type: String as PropType<NotificationType>,
    default: 'info',
    validator(value: string) {
      return ['primary', 'info', 'success', 'warning', 'error'].includes(value)
    }
  },
  position: {
    type: String as PropType<NotificationPosition>,
    default: 'top-right',
    validator(value: string) {
      return ['top-right', 'top-left', 'bottom-right', 'bottom-left'].includes(value)
    }
  },
  duration: {
    type: Number,
    default: 4500
  },
  closable: {
    type: Boolean,
    default: true
  },
  offset: {
    type: Number,
    default: 16
  },
  glass: {
    type: Boolean,
    default: false
  },
  onClose: {
    type: Function as PropType<() => void>,
    default: undefined
  }
} as const

export const notificationEmits = {
  close: () => true,
  destroy: () => true
}

export type NotificationProps = ExtractPropTypes<typeof notificationProps>
export type NotificationEmits = typeof notificationEmits
