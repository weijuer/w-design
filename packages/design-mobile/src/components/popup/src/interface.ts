import type { ExtractPropTypes, PropType } from 'vue'

export type MobilePopupPosition = 'center' | 'top' | 'bottom' | 'left' | 'right'

export const wmPopupProps = {
  show: Boolean,
  overlay: {
    type: Boolean,
    default: true
  },
  position: {
    type: String as PropType<MobilePopupPosition>,
    default: 'center'
  },
  round: Boolean,
  closeable: Boolean,
  closeOnClickOverlay: {
    type: Boolean,
    default: true
  },
  lockScroll: {
    type: Boolean,
    default: true
  },
  closeOnPopstate: {
    type: Boolean,
    default: true
  },
  safeAreaInsetBottom: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: true
  },
  zIndex: {
    type: Number,
    default: 2001
  },
  teleport: {
    type: String,
    default: 'body'
  }
} as const

export const wmPopupEmits = {
  'update:show': (val: boolean) => typeof val === 'boolean',
  open: () => true,
  close: () => true
}

export type WmPopupProps = ExtractPropTypes<typeof wmPopupProps>
