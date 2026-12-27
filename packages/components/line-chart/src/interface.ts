import type { ExtractPropTypes, PropType } from 'vue'

export interface LineChartSeries {
  name: string
  data: number[]
  color?: string
}

export const lineChartProps = {
  title: {
    type: String,
    default: ''
  },
  categories: {
    type: Array as PropType<string[]>,
    default: () => []
  },
  series: {
    type: Array as PropType<LineChartSeries[]>,
    default: () => []
  },
  height: {
    type: Number,
    default: 240
  },
  smooth: {
    type: Boolean,
    default: true
  },
  area: {
    type: Boolean,
    default: true
  },
  showDots: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export type LineChartProps = ExtractPropTypes<typeof lineChartProps>
