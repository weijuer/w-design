import type { ExtractPropTypes, InjectionKey, PropType } from 'vue'

export type Numeric = string | number

export type GridProvide = {
  auto: boolean
  toggle: (name: Numeric, expanded: boolean) => void
}

export const GIRD_KEY: InjectionKey<GridProvide> = Symbol('grid')

export const gridProps = {
  activeKey: {
    type: [String, Number, Array] as PropType<Numeric | Numeric[]>,
    default: ''
  },
  auto: Boolean,
  columns: {
    type: [Number, String] as PropType<Numeric>,
    default: undefined
  },
  gap: {
    type: [Number, String] as PropType<Numeric>,
    default: undefined
  }
}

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

export const gridEmits = ['change', 'update:activeKey']

export type GridProps = ExtractPropTypes<typeof gridProps>
export type GridItemProps = ExtractPropTypes<typeof gridItemProps>
export type GridEmits = typeof gridEmits
