import type { ExtractPropTypes, PropType } from 'vue'

export const wmDividerProps = {
  dashed: Boolean,
  hairline: {
    type: Boolean,
    default: true
  },
  contentPosition: {
    type: String as PropType<'left' | 'center' | 'right'>,
    default: 'center'
  }
} as const

export type WmDividerProps = ExtractPropTypes<typeof wmDividerProps>
