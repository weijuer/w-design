import type { ExtractPropTypes, PropType } from 'vue'

export interface MobileTreeSelectChild {
  id: string | number
  text: string
  disabled?: boolean
}

export interface MobileTreeSelectItem {
  text: string
  dot?: boolean
  badge?: string | number
  disabled?: boolean
  children?: MobileTreeSelectChild[]
}

export const wmTreeSelectProps = {
  items: {
    type: Array as PropType<MobileTreeSelectItem[]>,
    default: () => []
  },
  mainActiveIndex: {
    type: Number,
    default: 0
  },
  activeId: {
    type: [String, Number, Array] as PropType<string | number | Array<string | number>>,
    default: ''
  },
  height: {
    type: [Number, String],
    default: 260
  }
}

export const wmTreeSelectEmits = {
  'update:mainActiveIndex': (index: number) => typeof index === 'number',
  'update:activeId': (id: string | number | Array<string | number>) => id !== undefined,
  clickNav: (index: number) => typeof index === 'number',
  clickItem: (item: MobileTreeSelectChild) => Boolean(item)
}

export type WmTreeSelectProps = ExtractPropTypes<typeof wmTreeSelectProps>
