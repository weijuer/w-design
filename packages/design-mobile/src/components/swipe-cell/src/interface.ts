import type { ExtractPropTypes } from 'vue'

export const wmSwipeCellProps = {
  rightWidth: {
    type: Number,
    default: 80
  },
  disabled: Boolean
} as const

export type WmSwipeCellProps = ExtractPropTypes<typeof wmSwipeCellProps>
