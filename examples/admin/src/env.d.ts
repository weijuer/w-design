/// <reference types="vite/client" />

declare module 'w-design-vue' {
  import type { DefineComponent } from 'vue'
  const WDesignVue: any
  export default WDesignVue

  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export const WAside: typeof component
  export const WAvatar: typeof component
  export const WAvatarGroup: typeof component
  export const WBadge: typeof component
  export const WBreadcrumb: typeof component
  export const WBreadcrumbItem: typeof component
  export const WButton: typeof component
  export const WCard: typeof component
  export const WCheckbox: typeof component
  export const WChip: typeof component
  export const WDialog: typeof component
  export const WDivider: typeof component
  export const WDropdown: typeof component
  export const WDropdownItem: typeof component
  export const WEmpty: typeof component
  export const WForm: typeof component
  export const WFormItem: typeof component
  export const WIcon: typeof component
  export const WInput: typeof component
  export const WMenu: typeof component
  export const WMenuItem: typeof component
  export const WPopover: typeof component
  export const WProgress: typeof component
  export const WResult: typeof component
  export const WSelect: typeof component
  export const WSelectOption: typeof component
  export const WStatistic: typeof component
  export const WSubMenu: typeof component
  export const WSwitch: typeof component
  export const WTab: typeof component
  export const WTable: typeof component
  export const WTabs: typeof component
  export const WTooltip: typeof component
  export const WWatermark: typeof component
}
