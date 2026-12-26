import type { ExtractPropTypes, PropType } from 'vue'

export const wmActionBarProps = {
  safeAreaInsetBottom: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmActionBarIconProps = {
  icon: {
    type: String,
    default: ''
  },
  text: {
    type: String,
    default: ''
  },
  badge: {
    type: [Number, String],
    default: ''
  },
  dot: Boolean
}

export const wmActionBarButtonProps = {
  type: {
    type: String as PropType<'primary' | 'warning' | 'danger' | 'default'>,
    default: 'danger'
  },
  text: {
    type: String,
    default: ''
  },
  disabled: Boolean,
  loading: Boolean
} as const

export type WmActionBarProps = ExtractPropTypes<typeof wmActionBarProps>
