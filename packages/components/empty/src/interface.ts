import type { ExtractPropTypes, PropType } from 'vue'

export const emptyProps = {
  description: {
    type: String,
    default: '暂无数据'
  },
  image: {
    type: String,
    default: ''
  },
  imageSize: {
    type: [Number, String] as PropType<number | string>,
    default: 88
  }
} as const

export type EmptyProps = ExtractPropTypes<typeof emptyProps>
