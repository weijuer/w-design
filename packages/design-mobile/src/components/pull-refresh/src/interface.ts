import type { ExtractPropTypes } from 'vue'

export const wmPullRefreshProps = {
  modelValue: Boolean,
  pullingText: {
    type: String,
    default: '下拉即可刷新...'
  },
  loosingText: {
    type: String,
    default: '释放即可刷新...'
  },
  loadingText: {
    type: String,
    default: '加载中...'
  },
  headHeight: {
    type: Number,
    default: 50
  },
  disabled: Boolean
} as const

export const wmPullRefreshEmits = {
  'update:modelValue': (val: boolean) => typeof val === 'boolean',
  refresh: () => true
}

export type WmPullRefreshProps = ExtractPropTypes<typeof wmPullRefreshProps>
