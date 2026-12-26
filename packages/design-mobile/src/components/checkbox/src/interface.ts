import type { ExtractPropTypes, InjectionKey, PropType, Ref } from 'vue'

export type MobileCheckboxValue = string | number

export interface MobileCheckboxGroupContext {
  modelValue: Ref<MobileCheckboxValue[]>
  disabled: Ref<boolean>
  toggleValue: (val: MobileCheckboxValue) => void
}

export const MOBILE_CHECKBOX_GROUP_KEY: InjectionKey<MobileCheckboxGroupContext> =
  Symbol('WmCheckboxGroup')

export const wmCheckboxProps = {
  modelValue: {
    type: Boolean,
    default: false
  },
  name: {
    type: [String, Number] as PropType<MobileCheckboxValue>,
    default: ''
  },
  shape: {
    type: String as PropType<'round' | 'square'>,
    default: 'round'
  },
  disabled: Boolean
} as const

export const wmCheckboxGroupProps = {
  modelValue: {
    type: Array as PropType<MobileCheckboxValue[]>,
    default: () => []
  },
  disabled: Boolean,
  direction: {
    type: String as PropType<'vertical' | 'horizontal'>,
    default: 'vertical'
  }
} as const

export const wmCheckboxEmits = {
  'update:modelValue': (val: boolean) => typeof val === 'boolean',
  change: (val: boolean) => typeof val === 'boolean'
}

export const wmCheckboxGroupEmits = {
  'update:modelValue': (val: MobileCheckboxValue[]) => Array.isArray(val),
  change: (val: MobileCheckboxValue[]) => Array.isArray(val)
}

export type WmCheckboxProps = ExtractPropTypes<typeof wmCheckboxProps>
export type WmCheckboxGroupProps = ExtractPropTypes<typeof wmCheckboxGroupProps>
