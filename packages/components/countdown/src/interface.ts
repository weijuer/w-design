import type { ExtractPropTypes, PropType } from 'vue'

export const countdownProps = {
  value: {
    type: [Number, Object] as PropType<number | Date>,
    default: 0
  },
  format: {
    type: String,
    default: 'HH:mm:ss'
  },
  title: {
    type: String,
    default: ''
  },
  prefix: {
    type: String,
    default: ''
  },
  suffix: {
    type: String,
    default: ''
  }
} as const

export const countdownEmits = {
  finish: () => true,
  change: (remainMs: number) => typeof remainMs === 'number'
}

export type CountdownProps = ExtractPropTypes<typeof countdownProps>
export type CountdownEmits = typeof countdownEmits
