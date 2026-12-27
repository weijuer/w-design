import type { ExtractPropTypes, PropType } from 'vue'

export interface BarChartDatum {
  label: string
  value: number
  color?: string
}

export const barChartProps = {
  title: {
    type: String,
    default: ''
  },
  data: {
    type: Array as PropType<BarChartDatum[]>,
    default: () => []
  },
  height: {
    type: Number,
    default: 240
  },
  unit: {
    type: String,
    default: ''
  },
  showGrid: {
    type: Boolean,
    default: true
  },
  showValues: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const barChartEmits = {
  select: (item: BarChartDatum, index: number) => Boolean(item) && typeof index === 'number'
}

export type BarChartProps = ExtractPropTypes<typeof barChartProps>
export type BarChartEmits = typeof barChartEmits
