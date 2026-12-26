import type { ExtractPropTypes, InjectionKey, PropType, Ref } from 'vue'

export type TabbarValue = number | string

export interface TabbarContext {
  active: Ref<TabbarValue>
  activeColor: Ref<string>
  inactiveColor: Ref<string>
  selectItem: (name: TabbarValue) => void
}

export const TABBAR_KEY: InjectionKey<TabbarContext> = Symbol('WmTabbar')

export const wmTabbarProps = {
  modelValue: {
    type: [Number, String] as PropType<TabbarValue>,
    default: 0
  },
  fixed: {
    type: Boolean,
    default: true
  },
  border: {
    type: Boolean,
    default: true
  },
  safeAreaInsetBottom: {
    type: Boolean,
    default: true
  },
  placeholder: Boolean,
  glass: {
    type: Boolean,
    default: true
  },
  activeColor: {
    type: String,
    default: ''
  },
  inactiveColor: {
    type: String,
    default: ''
  },
  zIndex: {
    type: Number,
    default: 100
  }
} as const

export const wmTabbarItemProps = {
  name: {
    type: [Number, String] as PropType<TabbarValue>,
    default: undefined
  },
  icon: {
    type: String,
    default: ''
  },
  dot: Boolean,
  badge: {
    type: [Number, String] as PropType<number | string>,
    default: ''
  }
} as const

export const wmTabbarEmits = {
  'update:modelValue': (val: TabbarValue) => typeof val === 'string' || typeof val === 'number',
  change: (val: TabbarValue) => typeof val === 'string' || typeof val === 'number'
}

export type WmTabbarProps = ExtractPropTypes<typeof wmTabbarProps>
export type WmTabbarItemProps = ExtractPropTypes<typeof wmTabbarItemProps>
