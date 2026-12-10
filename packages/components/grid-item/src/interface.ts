import type { ExtractPropTypes, PropType } from 'vue'

export type Numeric = string | number

export const gridItemProps = {
  offset: {
    type: [String, Number] as PropType<Numeric>,
    default: ''
  },
  span: {
    type: [String, Number] as PropType<Numeric>,
    default: ''
  }
}

export type GridItemProps = ExtractPropTypes<typeof gridItemProps>
