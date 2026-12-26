import type { ExtractPropTypes, InjectionKey, PropType } from 'vue'
import type { PopoverPlacement, PopoverTrigger } from '../../popover'

export const dropdownProps = {
  trigger: {
    type: String as PropType<PopoverTrigger>,
    default: 'hover'
  },
  placement: {
    type: String as PropType<PopoverPlacement>,
    default: 'bottom'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  hideOnClick: {
    type: Boolean,
    default: true
  },
  showArrow: {
    type: Boolean,
    default: false
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const dropdownEmits = {
  command: (_command: string | number) => true,
  'visible-change': (_visible: boolean) => true
}

export const dropdownItemProps = {
  command: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  divided: {
    type: Boolean,
    default: false
  },
  icon: {
    type: String,
    default: ''
  }
} as const

export interface DropdownContext {
  handleItemClick: (command: string | number) => void
}

export const DROPDOWN_KEY: InjectionKey<DropdownContext> = Symbol('WDropdown')

export type DropdownProps = ExtractPropTypes<typeof dropdownProps>
export type DropdownItemProps = ExtractPropTypes<typeof dropdownItemProps>
