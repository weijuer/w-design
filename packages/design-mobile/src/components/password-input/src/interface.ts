import type { ExtractPropTypes } from 'vue'

export const wmPasswordInputProps = {
  value: {
    type: String,
    default: ''
  },
  length: {
    type: Number,
    default: 6
  },
  gutter: {
    type: Number,
    default: 0
  },
  mask: {
    type: Boolean,
    default: true
  },
  focused: Boolean,
  info: {
    type: String,
    default: ''
  },
  errorInfo: {
    type: String,
    default: ''
  }
} as const

export const wmPasswordInputEmits = {
  focus: () => true
}

export type WmPasswordInputProps = ExtractPropTypes<typeof wmPasswordInputProps>
