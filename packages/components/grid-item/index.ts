import GridItem from './src/grid-item.vue'
import { withInstall } from '@w-design/utils'

export const WGridItem = withInstall(GridItem)

export default WGridItem

export { gridItemProps, type GridItemProps } from './src/interface'
