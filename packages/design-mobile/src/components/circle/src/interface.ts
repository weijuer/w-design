import type { ExtractPropTypes } from 'vue'

export const wmCircleProps = {
  currentRate: {
    type: Number,
    default: 0
  },
  rate: {
    type: Number,
    default: 100
  },
  size: {
    type: [Number, String],
    default: 100
  },
  color: {
    type: String,
    default: 'var(--color-primary, #4827ec)'
  },
  layerColor: {
    type: String,
    default: 'var(--w-fill-light, #ebedf0)'
  },
  strokeWidth: {
    type: Number,
    default: 60
  },
  text: {
    type: String,
    default: ''
  },
  clockwise: {
    type: Boolean,
    default: true
  }
}

export type WmCircleProps = ExtractPropTypes<typeof wmCircleProps>
