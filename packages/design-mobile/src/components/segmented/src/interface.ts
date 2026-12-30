import type { ExtractPropTypes, PropType } from 'vue'

export interface WmSegmentedOption {
  label: string
  value: string | number
  disabled?: boolean
}

export const wmSegmentedProps = {
  modelValue: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  options: {
    type: Array as PropType<Array<string | number | WmSegmentedOption>>,
    default: () => []
  },
  block: {
    type: Boolean,
    default: true
  },
  size: {
    type: String as PropType<'sm' | 'md' | 'lg'>,
    default: 'md'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmSegmentedEmits = {
  'update:modelValue': (_val: string | number) => true,
  change: (_val: string | number) => true
}

export type WmSegmentedProps = ExtractPropTypes<typeof wmSegmentedProps>
export type WmSegmentedEmits = typeof wmSegmentedEmits
