import type { ExtractPropTypes, PropType } from 'vue'

export const rateProps = {
  modelValue: {
    type: Number,
    default: 0
  },
  count: {
    type: Number,
    default: 5
  },
  disabled: {
    type: Boolean,
    default: false
  },
  clearable: {
    type: Boolean,
    default: true
  },
  showText: {
    type: Boolean,
    default: false
  },
  texts: {
    type: Array as PropType<string[]>,
    default: () => []
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const rateEmits = {
  'update:modelValue': (val: number) => typeof val === 'number',
  change: (val: number) => typeof val === 'number'
}

export type RateProps = ExtractPropTypes<typeof rateProps>
export type RateEmits = typeof rateEmits
