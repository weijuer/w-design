import type { ExtractPropTypes } from 'vue'

export const wmOverlayProps = {
  show: Boolean,
  zIndex: {
    type: Number,
    default: 2000
  },
  blur: Boolean
} as const

export const wmOverlayEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type WmOverlayProps = ExtractPropTypes<typeof wmOverlayProps>
