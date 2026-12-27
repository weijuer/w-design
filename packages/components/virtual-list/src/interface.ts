import type { ExtractPropTypes, PropType } from 'vue'

export const virtualListProps = {
  items: {
    type: Array as PropType<any[]>,
    default: () => []
  },
  itemHeight: {
    type: Number,
    default: 44
  },
  height: {
    type: [Number, String] as PropType<number | string>,
    default: 360
  },
  overscan: {
    type: Number,
    default: 6
  },
  itemKey: {
    type: String,
    default: 'id'
  }
}

export type VirtualListProps = ExtractPropTypes<typeof virtualListProps>
