import type { ExtractPropTypes, PropType } from 'vue'

export type MobileButtonType = 'default' | 'primary' | 'success' | 'warning' | 'danger'
export type MobileButtonSize = 'mini' | 'small' | 'normal' | 'large'

export const wmButtonProps = {
  type: {
    type: String as PropType<MobileButtonType>,
    default: 'default'
  },
  size: {
    type: String as PropType<MobileButtonSize>,
    default: 'normal'
  },
  plain: Boolean,
  hairline: Boolean,
  round: Boolean,
  square: Boolean,
  block: Boolean,
  disabled: Boolean,
  loading: Boolean,
  glass: Boolean,
  icon: {
    type: String,
    default: ''
  },
  loadingText: {
    type: String,
    default: ''
  },
  nativeType: {
    type: String as PropType<'button' | 'submit' | 'reset'>,
    default: 'button'
  }
} as const

export const wmButtonEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type WmButtonProps = ExtractPropTypes<typeof wmButtonProps>
