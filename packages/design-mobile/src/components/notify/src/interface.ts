import type { ExtractPropTypes, PropType } from 'vue'

export type MobileNotifyType = 'primary' | 'success' | 'danger' | 'warning'

export interface MobileNotifyOptions {
  type?: MobileNotifyType
  message?: string | number
  color?: string
  background?: string
  duration?: number
}

export const wmNotifyProps = {
  show: Boolean,
  type: {
    type: String as PropType<MobileNotifyType>,
    default: 'danger'
  },
  message: {
    type: [String, Number],
    default: ''
  },
  color: {
    type: String,
    default: ''
  },
  background: {
    type: String,
    default: ''
  }
}

export type WmNotifyProps = ExtractPropTypes<typeof wmNotifyProps>
