import type { ExtractPropTypes, PropType } from 'vue'

export interface DonutChartDatum {
  label: string
  value: number
  color?: string
}

export const donutChartProps = {
  title: {
    type: String,
    default: ''
  },
  data: {
    type: Array as PropType<DonutChartDatum[]>,
    default: () => []
  },
  size: {
    type: Number,
    default: 180
  },
  thickness: {
    type: Number,
    default: 22
  },
  centerLabel: {
    type: String,
    default: '总计'
  },
  centerValue: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const donutChartEmits = {
  select: (item: DonutChartDatum, index: number) => Boolean(item) && typeof index === 'number'
}

export type DonutChartProps = ExtractPropTypes<typeof donutChartProps>
export type DonutChartEmits = typeof donutChartEmits
