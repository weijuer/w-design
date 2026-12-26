import type { ExtractPropTypes, PropType } from 'vue'

export const wmBadgeProps = {
  content: {
    type: [String, Number] as PropType<string | number>,
    default: undefined
  },
  dot: Boolean,
  max: {
    type: Number,
    default: 99
  },
  color: {
    type: String,
    default: ''
  },
  showZero: {
    type: Boolean,
    default: true
  }
} as const

export type WmBadgeProps = ExtractPropTypes<typeof wmBadgeProps>
