import type { ExtractPropTypes } from 'vue'

export const textEllipsisProps = {
  content: {
    type: String,
    default: ''
  },
  rows: {
    type: Number,
    default: 2
  },
  expandText: {
    type: String,
    default: '展开'
  },
  collapseText: {
    type: String,
    default: '收起'
  }
} as const

export const textEllipsisEmits = {
  'click-action': (expanded: boolean) => typeof expanded === 'boolean'
}

export type TextEllipsisProps = ExtractPropTypes<typeof textEllipsisProps>
