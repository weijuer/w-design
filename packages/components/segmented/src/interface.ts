import type { ExtractPropTypes, PropType } from 'vue'

export interface SegmentedOption {
  label: string
  value: string | number
  disabled?: boolean
}

export type SegmentedSize = 'small' | 'default' | 'large'

export const segmentedProps = {
  modelValue: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  options: {
    type: Array as PropType<Array<string | number | SegmentedOption>>,
    default: () => []
  },
  size: {
    type: String as PropType<SegmentedSize>,
    default: 'default'
  },
  block: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const segmentedEmits = {
  'update:modelValue': (val: string | number) => typeof val === 'string' || typeof val === 'number',
  change: (val: string | number) => typeof val === 'string' || typeof val === 'number'
}

export type SegmentedProps = ExtractPropTypes<typeof segmentedProps>
export type SegmentedEmits = typeof segmentedEmits
