import type { ExtractPropTypes } from 'vue'

export const dataToolbarProps = {
  search: {
    type: String,
    default: ''
  },
  searchPlaceholder: {
    type: String,
    default: '搜索关键词...'
  },
  selectedCount: {
    type: Number,
    default: 0
  },
  showRefresh: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: true
  }
}

export const dataToolbarEmits = {
  'update:search': (val: string) => typeof val === 'string',
  search: (val: string) => typeof val === 'string',
  refresh: () => true,
  clearSelection: () => true
}

export type DataToolbarProps = ExtractPropTypes<typeof dataToolbarProps>
