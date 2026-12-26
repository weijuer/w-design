import type { ExtractPropTypes } from 'vue'

export interface CountDownTimeData {
  days: number
  hours: number
  minutes: number
  seconds: number
  milliseconds: number
}

export const wmCountDownProps = {
  time: {
    type: Number,
    default: 0
  },
  format: {
    type: String,
    default: 'HH:mm:ss'
  },
  autoStart: {
    type: Boolean,
    default: true
  },
  millisecond: Boolean
} as const

export const wmCountDownEmits = {
  finish: () => true,
  change: (current: CountDownTimeData) => Boolean(current)
}

export type WmCountDownProps = ExtractPropTypes<typeof wmCountDownProps>
