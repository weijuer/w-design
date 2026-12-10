import type { ExtractPropTypes } from 'vue'

export const sliderProps = {
  modelValue: {
    type: Number,
    default: 0
  },
  min: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 100
  },
  step: {
    type: Number,
    default: 1
  },
  disabled: {
    type: Boolean,
    default: false
  },
  showValue: {
    type: Boolean,
    default: false
  }
} as const

export const sliderEmits = {
  'update:modelValue': (val: number) => typeof val === 'number',
  change: (val: number) => typeof val === 'number'
}

export type SliderProps = ExtractPropTypes<typeof sliderProps>
export type SliderEmits = typeof sliderEmits
