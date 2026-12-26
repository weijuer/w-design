import type { ExtractPropTypes } from 'vue'

export const backTopProps = {
  visibilityHeight: {
    type: Number,
    default: 200
  },
  right: {
    type: Number,
    default: 40
  },
  bottom: {
    type: Number,
    default: 40
  },
  target: {
    type: String,
    default: ''
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const backTopEmits = {
  click: (evt: MouseEvent) => evt instanceof MouseEvent
}

export type BackTopProps = ExtractPropTypes<typeof backTopProps>
export type BackTopEmits = typeof backTopEmits
