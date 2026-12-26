import Badge from './src/badge.vue'
import { withInstall } from '@w-design/utils'

export const WBadge = withInstall(Badge)

export default WBadge

export { badgeProps, type BadgeProps } from './src/interface'
