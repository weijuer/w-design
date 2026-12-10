import type { CSSProperties, ExtractPropTypes, PropType } from 'vue'

export const statisticProps = {
  title: {
    type: String,
    default: ''
  },
  value: {
    type: [Number, String] as PropType<number | string>,
    default: 0
  },
  precision: {
    type: Number,
    default: undefined
  },
  prefix: {
    type: String,
    default: ''
  },
  suffix: {
    type: String,
    default: ''
  },
  groupSeparator: {
    type: String,
    default: ','
  },
  valueStyle: {
    type: Object as PropType<CSSProperties>,
    default: undefined
  }
} as const

export type StatisticProps = ExtractPropTypes<typeof statisticProps>
