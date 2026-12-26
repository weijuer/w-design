import type { ExtractPropTypes } from 'vue'

export const wmEmptyProps = {
  description: {
    type: String,
    default: '暂无数据'
  },
  imageSize: {
    type: [Number, String],
    default: 88
  }
}

export type WmEmptyProps = ExtractPropTypes<typeof wmEmptyProps>
