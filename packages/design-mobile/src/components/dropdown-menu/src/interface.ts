import type { ExtractPropTypes, InjectionKey, PropType, Ref } from 'vue'

export interface MobileDropdownOption {
  text: string
  value: string | number
}

export interface MobileDropdownItemMeta {
  uid: number
  title: string
  disabled: boolean
  activeLabel: string
}

export interface MobileDropdownMenuContext {
  activeUid: Ref<number | null>
  activeColor: Ref<string>
  register: (meta: MobileDropdownItemMeta) => void
  unregister: (uid: number) => void
  toggle: (uid: number) => void
  close: () => void
}

export const MOBILE_DROPDOWN_KEY: InjectionKey<MobileDropdownMenuContext> = Symbol('WmDropdownMenu')

export const wmDropdownMenuProps = {
  activeColor: {
    type: String,
    default: 'var(--color-primary, #4827ec)'
  },
  overlay: {
    type: Boolean,
    default: true
  },
  closeOnClickOverlay: {
    type: Boolean,
    default: true
  }
} as const

export const wmDropdownItemProps = {
  modelValue: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  title: {
    type: String,
    default: ''
  },
  options: {
    type: Array as PropType<MobileDropdownOption[]>,
    default: () => []
  },
  disabled: Boolean
} as const

export const wmDropdownItemEmits = {
  'update:modelValue': (val: string | number) => typeof val === 'string' || typeof val === 'number',
  change: (val: string | number) => typeof val === 'string' || typeof val === 'number'
}

export type WmDropdownMenuProps = ExtractPropTypes<typeof wmDropdownMenuProps>
export type WmDropdownItemProps = ExtractPropTypes<typeof wmDropdownItemProps>
