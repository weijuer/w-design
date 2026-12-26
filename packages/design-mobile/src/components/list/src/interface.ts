import type { ExtractPropTypes } from 'vue'

export const wmListProps = {
  loading: Boolean,
  finished: Boolean,
  error: Boolean,
  loadingText: {
    type: String,
    default: '加载中...'
  },
  finishedText: {
    type: String,
    default: '没有更多了'
  },
  errorText: {
    type: String,
    default: '请求失败，点击重新加载'
  },
  offset: {
    type: Number,
    default: 120
  }
} as const

export const wmListEmits = {
  'update:loading': (val: boolean) => typeof val === 'boolean',
  'update:error': (val: boolean) => typeof val === 'boolean',
  load: () => true
}

export type WmListProps = ExtractPropTypes<typeof wmListProps>
