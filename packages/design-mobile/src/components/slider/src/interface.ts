import type { ExtractPropTypes } from 'vue'

export const wmSliderProps = {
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
  disabled: Boolean
} as const

export const wmSliderEmits = {
  'update:modelValue': (val: number) => typeof val === 'number',
  change: (val: number) => typeof val === 'number'
}

export type WmSliderProps = ExtractPropTypes<typeof wmSliderProps>
