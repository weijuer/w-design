import type { ExtractPropTypes, PropType } from 'vue'

export type TimelineItemType = 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type TimelinePlacement = 'top' | 'bottom'

export const timelineProps = {
  reverse: {
    type: Boolean,
    default: false
  }
} as const

export const timelineItemProps = {
  timestamp: {
    type: String,
    default: ''
  },
  hideTimestamp: {
    type: Boolean,
    default: false
  },
  placement: {
    type: String as PropType<TimelinePlacement>,
    default: 'bottom'
  },
  type: {
    type: String as PropType<TimelineItemType>,
    default: 'primary'
  },
  color: {
    type: String,
    default: ''
  }
} as const

export type TimelineProps = ExtractPropTypes<typeof timelineProps>
export type TimelineItemProps = ExtractPropTypes<typeof timelineItemProps>
