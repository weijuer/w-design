import type { ExtractPropTypes } from 'vue'

export const wmStepperProps = {
  modelValue: {
    type: Number,
    default: 1
  },
  min: {
    type: Number,
    default: 1
  },
  max: {
    type: Number,
    default: Infinity
  },
  step: {
    type: Number,
    default: 1
  },
  integer: Boolean,
  disabled: Boolean
} as const

export const wmStepperEmits = {
  'update:modelValue': (val: number) => typeof val === 'number',
  change: (val: number) => typeof val === 'number'
}

export type WmStepperProps = ExtractPropTypes<typeof wmStepperProps>
