import type { ExtractPropTypes } from 'vue'

export const wmStickyProps = {
  offsetTop: {
    type: [Number, String],
    default: 0
  },
  zIndex: {
    type: Number,
    default: 99
  }
}

export type WmStickyProps = ExtractPropTypes<typeof wmStickyProps>
