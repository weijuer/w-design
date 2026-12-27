import type { ExtractPropTypes, PropType } from 'vue'

export interface UsageMeter {
  key: string
  label: string
  used: number
  limit: number
  unit?: string
}

export const planUsageProps = {
  planName: {
    type: String,
    default: 'Pro 团队版'
  },
  badge: {
    type: String,
    default: '使用中'
  },
  cycleText: {
    type: String,
    default: ''
  },
  meters: {
    type: Array as PropType<UsageMeter[]>,
    default: () => []
  },
  upgradeText: {
    type: String,
    default: '升级套餐'
  },
  showUpgrade: {
    type: Boolean,
    default: true
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export const planUsageEmits = {
  upgrade: () => true
}

export type PlanUsageProps = ExtractPropTypes<typeof planUsageProps>
export type PlanUsageEmits = typeof planUsageEmits
