import type { ExtractPropTypes, PropType } from 'vue'
import type { Type } from '../../_utils'

export const alertProps = {
  type: {
    type: String as PropType<Type | 'error'>,
    default: ''
  },
  description: [String, Object],
  className: String,
  title: String,
  closable: Boolean,
  showIcon: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: false
  }
}

export const alertEmits = ['click', 'close']

export type AlertProps = ExtractPropTypes<typeof alertProps>
export type AlertEmits = typeof alertEmits
