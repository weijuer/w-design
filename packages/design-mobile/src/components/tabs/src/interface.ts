import type { ExtractPropTypes, InjectionKey, PropType, Ref } from 'vue'

export type MobileTabName = number | string

export interface MobileTabMeta {
  name: MobileTabName
  title: string
  disabled?: boolean
}

export interface MobileTabsContext {
  active: Ref<MobileTabName>
  register: (tab: MobileTabMeta) => void
  unregister: (name: MobileTabName) => void
}

export const MOBILE_TABS_KEY: InjectionKey<MobileTabsContext> = Symbol('WmTabs')

export const wmTabsProps = {
  modelValue: {
    type: [Number, String] as PropType<MobileTabName>,
    default: 0
  },
  animated: Boolean,
  shrink: Boolean,
  border: {
    type: Boolean,
    default: true
  }
} as const

export const wmTabProps = {
  name: {
    type: [Number, String] as PropType<MobileTabName>,
    default: undefined
  },
  title: {
    type: String,
    default: ''
  },
  disabled: Boolean
} as const

export const wmTabsEmits = {
  'update:modelValue': (val: MobileTabName) => typeof val === 'string' || typeof val === 'number',
  change: (val: MobileTabName) => typeof val === 'string' || typeof val === 'number'
}

export type WmTabsProps = ExtractPropTypes<typeof wmTabsProps>
export type WmTabProps = ExtractPropTypes<typeof wmTabProps>
