import type { ExtractPropTypes, PropType } from 'vue'

export type Numeric = string | number

export type Status = 'primary' | 'success' | 'warning' | 'info' | 'danger'

export type Position = 'top-left' | 'bottom-left' | 'bottom-right'

export const badgeProps = {
  content: [Number, String],
  status: {
    type: String as PropType<Status>,
    default: ''
  },
  color: {
    type: String,
    default: ''
  },
  dot: Boolean,
  max: {
    type: [Number, String],
    default: ''
  },
  offset: {
    type: Array as unknown as PropType<[Numeric, Numeric]>,
    default: () => []
  },
  showZero: {
    type: Boolean,
    default: true
  },
  position: {
    type: String as PropType<Position>,
    default: 'top-right'
  }
}

export type BadgeProps = ExtractPropTypes<typeof badgeProps>
