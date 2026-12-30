import type { ExtractPropTypes, PropType } from 'vue'

export const wmRollingTextProps = {
  startNum: {
    type: Number,
    default: 0
  },
  targetNum: {
    type: Number,
    default: 0
  },
  duration: {
    type: Number,
    default: 1800
  },
  autoStart: {
    type: Boolean,
    default: true
  },
  direction: {
    type: String as PropType<'up' | 'down'>,
    default: 'down'
  },
  stopOrder: {
    type: String as PropType<'ltr' | 'rtl'>,
    default: 'ltr'
  },
  height: {
    type: Number,
    default: 40
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmRollingTextEmits = {
  finish: () => true
}

export type WmRollingTextProps = ExtractPropTypes<typeof wmRollingTextProps>
export type WmRollingTextEmits = typeof wmRollingTextEmits
