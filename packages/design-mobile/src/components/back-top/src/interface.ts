import type { ExtractPropTypes } from 'vue'

export const wmBackTopProps = {
  right: {
    type: Number,
    default: 20
  },
  bottom: {
    type: Number,
    default: 72
  },
  visibilityHeight: {
    type: Number,
    default: 200
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmBackTopEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type WmBackTopProps = ExtractPropTypes<typeof wmBackTopProps>
