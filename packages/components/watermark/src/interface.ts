import type { ExtractPropTypes, PropType } from 'vue'

export const watermarkProps = {
  content: {
    type: [String, Array] as PropType<string | string[]>,
    default: 'W.Design Vue'
  },
  fontSize: {
    type: Number,
    default: 14
  },
  color: {
    type: String,
    default: 'rgba(128, 128, 128, 0.2)'
  },
  rotate: {
    type: Number,
    default: -22
  },
  gap: {
    type: Array as unknown as PropType<[number, number]>,
    default: () => [96, 80]
  },
  zIndex: {
    type: Number,
    default: 9
  }
} as const

export type WatermarkProps = ExtractPropTypes<typeof watermarkProps>
