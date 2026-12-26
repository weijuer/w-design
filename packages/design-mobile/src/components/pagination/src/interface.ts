import type { ExtractPropTypes } from 'vue'

export const wmPaginationProps = {
  modelValue: {
    type: Number,
    default: 1
  },
  pageCount: {
    type: Number,
    default: 1
  },
  prevText: {
    type: String,
    default: '上一页'
  },
  nextText: {
    type: String,
    default: '下一页'
  }
} as const

export const wmPaginationEmits = {
  'update:modelValue': (page: number) => typeof page === 'number',
  change: (page: number) => typeof page === 'number'
}

export type WmPaginationProps = ExtractPropTypes<typeof wmPaginationProps>
