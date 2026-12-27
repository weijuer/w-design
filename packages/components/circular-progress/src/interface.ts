import type { ExtractPropTypes, PropType } from 'vue'

export type CircularProgressColor = 'default' | 'primary' | 'success' | 'warning' | 'danger'
export type CircularProgressSize = 'sm' | 'md' | 'lg'

export const circularProgressProps = {
  value: {
    type: Number,
    default: 0
  },
  maxValue: {
    type: Number,
    default: 100
  },
  size: {
    type: String as PropType<CircularProgressSize>,
    default: 'md'
  },
  color: {
    type: String as PropType<CircularProgressColor>,
    default: 'primary'
  },
  strokeWidth: {
    type: Number,
    default: 3.5
  },
  showValueLabel: {
    type: Boolean,
    default: true
  },
  label: {
    type: String,
    default: ''
  },
  indeterminate: Boolean
}

export type CircularProgressProps = ExtractPropTypes<typeof circularProgressProps>
