import type { ExtractPropTypes } from 'vue'

export const wmSkeletonProps = {
  title: Boolean,
  avatar: Boolean,
  round: Boolean,
  row: {
    type: Number,
    default: 3
  },
  animate: {
    type: Boolean,
    default: true
  },
  loading: {
    type: Boolean,
    default: true
  }
} as const

export type WmSkeletonProps = ExtractPropTypes<typeof wmSkeletonProps>
