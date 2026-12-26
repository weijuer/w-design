import type { ExtractPropTypes } from 'vue'

export const wmSubmitBarProps = {
  price: {
    type: Number,
    default: 0
  },
  label: {
    type: String,
    default: '合计：'
  },
  buttonText: {
    type: String,
    default: '提交订单'
  },
  currency: {
    type: String,
    default: '¥'
  },
  loading: Boolean,
  disabled: Boolean,
  tip: {
    type: String,
    default: ''
  },
  safeAreaInsetBottom: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmSubmitBarEmits = {
  submit: () => true
}

export type WmSubmitBarProps = ExtractPropTypes<typeof wmSubmitBarProps>
