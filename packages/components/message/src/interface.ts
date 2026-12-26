import type { ExtractPropTypes, PropType } from 'vue'

export type MessageType = 'primary' | 'info' | 'success' | 'warning' | 'error'

export interface MessageOptions {
  id?: string
  message: string
  type?: MessageType
  duration?: number
  closable?: boolean
  offset?: number
  glass?: boolean
  onClose?: () => void
}

export interface MessageHandler {
  close: () => void
}

export const messageProps = {
  id: {
    type: String,
    default: ''
  },
  message: {
    type: String,
    default: ''
  },
  type: {
    type: String as PropType<MessageType>,
    default: 'info',
    validator(value: string) {
      return ['primary', 'info', 'success', 'warning', 'error'].includes(value)
    }
  },
  duration: {
    type: Number,
    default: 3000
  },
  closable: {
    type: Boolean,
    default: false
  },
  offset: {
    type: Number,
    default: 20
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

export const messageEmits = {
  close: () => true,
  destroy: () => true
}

export type MessageProps = ExtractPropTypes<typeof messageProps>
export type MessageEmits = typeof messageEmits
