import type { ExtractPropTypes, PropType } from 'vue'

export type MobileTagType = 'default' | 'primary' | 'success' | 'warning' | 'danger'
export type MobileTagSize = 'medium' | 'large'

export const wmTagProps = {
  type: {
    type: String as PropType<MobileTagType>,
    default: 'default'
  },
  size: {
    type: String as PropType<MobileTagSize>,
    default: 'medium'
  },
  plain: Boolean,
  round: Boolean,
  mark: Boolean,
  closeable: Boolean,
  show: {
    type: Boolean,
    default: true
  }
} as const

export const wmTagEmits = {
  close: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type WmTagProps = ExtractPropTypes<typeof wmTagProps>
