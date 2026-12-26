import type { ExtractPropTypes } from 'vue'

export const wmCardProps = {
  thumb: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  },
  desc: {
    type: String,
    default: ''
  },
  tag: {
    type: String,
    default: ''
  },
  price: {
    type: [Number, String],
    default: ''
  },
  originPrice: {
    type: [Number, String],
    default: ''
  },
  num: {
    type: [Number, String],
    default: ''
  },
  currency: {
    type: String,
    default: '¥'
  },
  glass: Boolean
}

export type WmCardProps = ExtractPropTypes<typeof wmCardProps>
