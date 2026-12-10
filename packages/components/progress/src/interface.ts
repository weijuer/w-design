import type { ExtractPropTypes, PropType } from 'vue'

export type Type =
  | 'bar'
  | 'line'
  | 'circle'
  | 'dashboard'
  | 'success'
  | 'warning'
  | 'error'
  | 'danger'
  | 'info'
export type Size = number | 'default' | 'small' | 'medium' | 'large'

export const progressProps = {
  percent: {
    type: [Number, String],
    default: 0
  },
  size: {
    type: [Number, String] as PropType<Size>,
    default: 'default'
  },
  type: {
    type: String as PropType<Type>,
    default: 'bar'
  },
  color: {
    type: String,
    default: ''
  },
  showText: {
    type: Boolean,
    default: true
  }
}

export const progressEmits = ['click']

export type ProgressProps = ExtractPropTypes<typeof progressProps>
export type ProgressEmits = typeof progressEmits
