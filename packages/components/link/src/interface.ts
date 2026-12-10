import type { ExtractPropTypes, PropType } from 'vue'

export type LinkType = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type LinkUnderline = 'none' | 'hover' | 'always' | 'active'

export const linkProps = {
  href: {
    type: String,
    default: undefined
  },
  type: {
    type: String as PropType<LinkType>,
    default: 'primary'
  },
  underline: {
    type: String as PropType<LinkUnderline>,
    default: 'hover'
  },
  external: {
    type: Boolean,
    default: false
  },
  showAnchorIcon: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  }
} as const

export const linkEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type LinkProps = ExtractPropTypes<typeof linkProps>
export type LinkEmits = typeof linkEmits
