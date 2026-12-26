import type { ExtractPropTypes } from 'vue'

export const wmWatermarkProps = {
  content: {
    type: String,
    default: 'W Design Mobile'
  },
  fullPage: Boolean,
  opacity: {
    type: Number,
    default: 0.14
  }
} as const

export type WmWatermarkProps = ExtractPropTypes<typeof wmWatermarkProps>
