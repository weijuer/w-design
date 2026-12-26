import type { ExtractPropTypes } from 'vue'

export const wmCellGroupProps = {
  title: {
    type: String,
    default: ''
  },
  inset: Boolean,
  border: {
    type: Boolean,
    default: true
  }
} as const

export type WmCellGroupProps = ExtractPropTypes<typeof wmCellGroupProps>
