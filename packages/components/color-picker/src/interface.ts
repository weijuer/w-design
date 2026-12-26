import type { ExtractPropTypes, PropType } from 'vue'

export const colorPickerProps = {
  modelValue: {
    type: String,
    default: '#4827ec'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  showText: {
    type: Boolean,
    default: true
  },
  presets: {
    type: Array as PropType<string[]>,
    default: () => []
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const colorPickerEmits = {
  'update:modelValue': (val: string) => typeof val === 'string',
  change: (val: string) => typeof val === 'string'
}

export type ColorPickerProps = ExtractPropTypes<typeof colorPickerProps>
export type ColorPickerEmits = typeof colorPickerEmits
