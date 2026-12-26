import type { ExtractPropTypes } from 'vue'

export const wmSwipeProps = {
  autoplay: {
    type: Number,
    default: 0
  },
  showIndicators: {
    type: Boolean,
    default: true
  },
  initialSwipe: {
    type: Number,
    default: 0
  }
} as const

export const wmSwipeEmits = {
  change: (index: number) => typeof index === 'number'
}

export type WmSwipeProps = ExtractPropTypes<typeof wmSwipeProps>
