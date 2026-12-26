import type { ExtractPropTypes } from 'vue'

export const wmRateProps = {
  modelValue: {
    type: Number,
    default: 0
  },
  count: {
    type: Number,
    default: 5
  },
  readonly: Boolean,
  disabled: Boolean
} as const

export const wmRateEmits = {
  'update:modelValue': (val: number) => typeof val === 'number',
  change: (val: number) => typeof val === 'number'
}

export type WmRateProps = ExtractPropTypes<typeof wmRateProps>
