import type { ExtractPropTypes, PropType } from 'vue'

export interface FilterOption {
  label: string
  value: string
  count?: number
}

export interface FilterGroup {
  key: string
  label: string
  options: FilterOption[]
}

export const filterBarProps = {
  groups: {
    type: Array as PropType<FilterGroup[]>,
    default: () => []
  },
  modelValue: {
    type: Object as PropType<Record<string, string[]>>,
    default: () => ({})
  },
  showReset: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const filterBarEmits = {
  'update:modelValue': (val: Record<string, string[]>) => typeof val === 'object',
  change: (val: Record<string, string[]>) => typeof val === 'object',
  reset: () => true
}

export type FilterBarProps = ExtractPropTypes<typeof filterBarProps>
export type FilterBarEmits = typeof filterBarEmits
