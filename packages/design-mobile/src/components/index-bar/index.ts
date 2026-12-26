import { withInstall } from '@w-design/utils'
import IndexBar from './src/index-bar.vue'
import IndexAnchor from './src/index-anchor.vue'

export const WmIndexBar = withInstall(IndexBar)
export const WmIndexAnchor = withInstall(IndexAnchor)
export default WmIndexBar
export * from './src/interface'
