import type { ExtractPropTypes } from 'vue'

export const wmSwitchProps = {
  modelValue: {
    type: Boolean,
    default: false
  },
  disabled: Boolean,
  loading: Boolean,
  size: {
    type: Number,
    default: 26
  },
  activeColor: {
    type: String,
    default: ''
  }
} as const

export const wmSwitchEmits = {
  'update:modelValue': (val: boolean) => typeof val === 'boolean',
  change: (val: boolean) => typeof val === 'boolean'
}

export type WmSwitchProps = ExtractPropTypes<typeof wmSwitchProps>
