import type { ExtractPropTypes, PropType } from 'vue'

export const wmIconProps = {
  name: {
    type: String,
    required: true
  },
  size: {
    type: [Number, String] as PropType<number | string>,
    default: undefined
  },
  color: {
    type: String,
    default: undefined
  }
} as const

export type WmIconProps = ExtractPropTypes<typeof wmIconProps>
