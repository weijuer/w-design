import type { ExtractPropTypes } from 'vue'

export const wmProgressProps = {
  percentage: {
    type: Number,
    default: 0
  },
  strokeWidth: {
    type: Number,
    default: 4
  },
  color: {
    type: String,
    default: ''
  },
  trackColor: {
    type: String,
    default: ''
  },
  pivotText: {
    type: String,
    default: undefined
  },
  showPivot: {
    type: Boolean,
    default: true
  },
  inactive: Boolean
} as const

export type WmProgressProps = ExtractPropTypes<typeof wmProgressProps>
