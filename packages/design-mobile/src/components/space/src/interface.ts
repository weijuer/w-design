import type { ExtractPropTypes, PropType } from 'vue'

export type MobileSpaceSize =
  | 'small'
  | 'normal'
  | 'large'
  | number
  | string
  | [number | string, number | string]
export type MobileSpaceAlign = 'start' | 'end' | 'center' | 'baseline'

export const wmSpaceProps = {
  direction: {
    type: String as PropType<'horizontal' | 'vertical'>,
    default: 'horizontal'
  },
  size: {
    type: [String, Number, Array] as PropType<MobileSpaceSize>,
    default: 8
  },
  align: {
    type: String as PropType<MobileSpaceAlign>,
    default: 'center'
  },
  wrap: Boolean,
  fill: Boolean
} as const

export type WmSpaceProps = ExtractPropTypes<typeof wmSpaceProps>
