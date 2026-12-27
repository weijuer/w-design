import type { ExtractPropTypes, PropType } from 'vue'

export type KpiTrend = 'up' | 'down' | 'neutral'

export const kpiCardProps = {
  title: {
    type: String,
    default: ''
  },
  value: {
    type: [String, Number] as PropType<string | number>,
    default: ''
  },
  prefix: {
    type: String,
    default: ''
  },
  suffix: {
    type: String,
    default: ''
  },
  delta: {
    type: String,
    default: ''
  },
  trend: {
    type: String as PropType<KpiTrend>,
    default: 'neutral'
  },
  description: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  },
  sparklineData: {
    type: Array as PropType<number[]>,
    default: () => []
  },
  glass: {
    type: Boolean,
    default: true
  }
}

export type KpiCardProps = ExtractPropTypes<typeof kpiCardProps>
