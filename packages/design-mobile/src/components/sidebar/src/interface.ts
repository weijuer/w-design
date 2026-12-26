import type { ExtractPropTypes, InjectionKey, Ref } from 'vue'

export interface SidebarContext {
  active: Ref<number | string>
  select: (name: number | string) => void
}

export const SIDEBAR_KEY: InjectionKey<SidebarContext> = Symbol('WmSidebar')

export const wmSidebarProps = {
  modelValue: {
    type: [Number, String],
    default: 0
  }
}

export const wmSidebarItemProps = {
  name: {
    type: [Number, String],
    default: undefined
  },
  title: {
    type: String,
    default: ''
  },
  dot: Boolean,
  badge: {
    type: [Number, String],
    default: ''
  },
  disabled: Boolean
}

export const wmSidebarEmits = {
  'update:modelValue': (val: number | string) => typeof val === 'number' || typeof val === 'string',
  change: (val: number | string) => typeof val === 'number' || typeof val === 'string'
}

export type WmSidebarProps = ExtractPropTypes<typeof wmSidebarProps>
export type WmSidebarItemProps = ExtractPropTypes<typeof wmSidebarItemProps>
