import type { ExtractPropTypes } from 'vue'

export const wmTextEllipsisProps = {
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

export type WmTextEllipsisProps = ExtractPropTypes<typeof wmTextEllipsisProps>
