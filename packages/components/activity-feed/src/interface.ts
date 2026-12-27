import type { ExtractPropTypes, PropType } from 'vue'

export type ActivityType = 'default' | 'success' | 'warning' | 'danger' | 'info'

export interface ActivityItem {
  id: string
  user: string
  avatar?: string
  action: string
  target?: string
  time: string
  type?: ActivityType
}

export const activityFeedProps = {
  title: {
    type: String,
    default: '最近动态'
  },
  items: {
    type: Array as PropType<ActivityItem[]>,
    default: () => []
  },
  emptyText: {
    type: String,
    default: '暂无动态记录'
  },
  glass: {
    type: Boolean,
    default: false
  }
} as const

export type ActivityFeedProps = ExtractPropTypes<typeof activityFeedProps>
