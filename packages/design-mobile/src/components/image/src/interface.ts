import type { ExtractPropTypes, PropType } from 'vue'

export const wmImageProps = {
  src: {
    type: String,
    default: ''
  },
  alt: {
    type: String,
    default: ''
  },
  fit: {
    type: String as PropType<'contain' | 'cover' | 'fill' | 'none' | 'scale-down'>,
    default: 'cover'
  },
  width: {
    type: [Number, String],
    default: undefined
  },
  height: {
    type: [Number, String],
    default: undefined
  },
  round: Boolean,
  radius: {
    type: [Number, String],
    default: undefined
  },
  lazyLoad: Boolean
}

export type WmImageProps = ExtractPropTypes<typeof wmImageProps>
