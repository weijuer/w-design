import type { ExtractPropTypes, InjectionKey, PropType, Ref } from 'vue'

export type MobileCollapseName = string | number

export interface MobileCollapseContext {
  activeNames: Ref<MobileCollapseName | MobileCollapseName[]>
  accordion: Ref<boolean>
  toggle: (name: MobileCollapseName) => void
}

export const MOBILE_COLLAPSE_KEY: InjectionKey<MobileCollapseContext> = Symbol('WmCollapse')

export const wmCollapseProps = {
  modelValue: {
    type: [String, Number, Array] as PropType<MobileCollapseName | MobileCollapseName[]>,
    default: () => []
  },
  accordion: Boolean,
  border: {
    type: Boolean,
    default: true
  }
} as const

export const wmCollapseItemProps = {
  name: {
    type: [String, Number] as PropType<MobileCollapseName>,
    required: true
  },
  title: {
    type: String,
    default: ''
  },
  value: {
    type: String,
    default: ''
  },
  disabled: Boolean
} as const

export const wmCollapseEmits = {
  'update:modelValue': (val: MobileCollapseName | MobileCollapseName[]) => val !== undefined,
  change: (val: MobileCollapseName | MobileCollapseName[]) => val !== undefined
}

export type WmCollapseProps = ExtractPropTypes<typeof wmCollapseProps>
export type WmCollapseItemProps = ExtractPropTypes<typeof wmCollapseItemProps>
