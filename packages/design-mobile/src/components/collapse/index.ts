import { withInstall } from '@w-design/utils'
import Collapse from './src/collapse.vue'
import CollapseItem from './src/collapse-item.vue'

export const WmCollapse = withInstall(Collapse)
export const WmCollapseItem = withInstall(CollapseItem)
export default WmCollapse
export * from './src/interface'
