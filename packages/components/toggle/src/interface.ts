import type { ExtractPropTypes, PropType } from 'vue'

export type ToggleSize = 'small' | 'default' | 'large'
export type ToggleVariant = 'default' | 'outline'

export const toggleProps = {
  modelValue: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  size: { type: String as PropType<ToggleSize>, default: 'default' },
  variant: { type: String as PropType<ToggleVariant>, default: 'default' },
  ariaLabel: { type: String, default: undefined }
} as const

export const toggleEmits = {
  'update:modelValue': (value: boolean) => typeof value === 'boolean',
  change: (value: boolean) => typeof value === 'boolean'
}

export type ToggleProps = ExtractPropTypes<typeof toggleProps>
export type ToggleEmits = typeof toggleEmits
