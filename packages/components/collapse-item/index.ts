import CollapseItem from './src/collapse-item.vue'
import { withInstall } from '@w-design/utils'

export const WCollapseItem = withInstall(CollapseItem)

export default WCollapseItem

export { collapseItemProps, type CollapseItemProps } from './src/interface'
