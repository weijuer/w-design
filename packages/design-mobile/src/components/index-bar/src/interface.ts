import type { ExtractPropTypes, PropType } from 'vue'

const DEFAULT_INDEX_LIST = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export const wmIndexBarProps = {
  indexList: {
    type: Array as PropType<Array<string | number>>,
    default: () => DEFAULT_INDEX_LIST
  }
}

export const wmIndexAnchorProps = {
  index: {
    type: [String, Number],
    required: true
  }
}

export const wmIndexBarEmits = {
  select: (index: string | number) => typeof index === 'string' || typeof index === 'number'
}

export type WmIndexBarProps = ExtractPropTypes<typeof wmIndexBarProps>
export type WmIndexAnchorProps = ExtractPropTypes<typeof wmIndexAnchorProps>
