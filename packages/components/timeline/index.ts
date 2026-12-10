import { withInstall } from '@w-design/utils'
import Timeline from './src/timeline.vue'
import TimelineItem from './src/timeline-item.vue'

export const WTimeline = withInstall(Timeline)
export const WTimelineItem = withInstall(TimelineItem)

export default WTimeline
export * from './src/interface'
