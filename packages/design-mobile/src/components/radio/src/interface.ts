import type { ExtractPropTypes, InjectionKey, PropType, Ref } from 'vue'

export type MobileRadioValue = string | number

export interface MobileRadioGroupContext {
  modelValue: Ref<MobileRadioValue>
  disabled: Ref<boolean>
  updateValue: (val: MobileRadioValue) => void
}

export const MOBILE_RADIO_GROUP_KEY: InjectionKey<MobileRadioGroupContext> = Symbol('WmRadioGroup')

export const wmRadioProps = {
  name: {
    type: [String, Number] as PropType<MobileRadioValue>,
    required: true
  },
  disabled: Boolean
} as const

export const wmRadioGroupProps = {
  modelValue: {
    type: [String, Number] as PropType<MobileRadioValue>,
    default: ''
  },
  disabled: Boolean,
  direction: {
    type: String as PropType<'vertical' | 'horizontal'>,
    default: 'vertical'
  }
} as const

export const wmRadioGroupEmits = {
  'update:modelValue': (val: MobileRadioValue) =>
    typeof val === 'string' || typeof val === 'number',
  change: (val: MobileRadioValue) => typeof val === 'string' || typeof val === 'number'
}

export type WmRadioProps = ExtractPropTypes<typeof wmRadioProps>
export type WmRadioGroupProps = ExtractPropTypes<typeof wmRadioGroupProps>
