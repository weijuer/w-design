import { withInstall } from '@w-design/utils'
import Swipe from './src/swipe.vue'
import SwipeItem from './src/swipe-item.vue'

export const WmSwipe = withInstall(Swipe)
export const WmSwipeItem = withInstall(SwipeItem)
export default WmSwipe
export * from './src/interface'
