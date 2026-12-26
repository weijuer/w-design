import type { ExtractPropTypes, PropType } from 'vue'

export const wmLoadingProps = {
  type: {
    type: String as PropType<'circular' | 'spinner'>,
    default: 'circular'
  },
  size: {
    type: [Number, String] as PropType<number | string>,
    default: 24
  },
  color: {
    type: String,
    default: ''
  },
  vertical: Boolean
} as const

export type WmLoadingProps = ExtractPropTypes<typeof wmLoadingProps>
