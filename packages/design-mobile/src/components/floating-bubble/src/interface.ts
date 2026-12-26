import type { ExtractPropTypes, PropType } from 'vue'

export const wmFloatingBubbleProps = {
  axis: {
    type: String as PropType<'x' | 'y' | 'xy' | 'lock'>,
    default: 'y'
  },
  magnetic: {
    type: String as PropType<'' | 'x' | 'y'>,
    default: 'x'
  },
  icon: {
    type: String,
    default: 'message'
  },
  gap: {
    type: Number,
    default: 24
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmFloatingBubbleEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type WmFloatingBubbleProps = ExtractPropTypes<typeof wmFloatingBubbleProps>
