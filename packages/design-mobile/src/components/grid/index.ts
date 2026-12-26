import { withInstall } from '@w-design/utils'
import Grid from './src/grid.vue'
import GridItem from './src/grid-item.vue'

export const WmGrid = withInstall(Grid)
export const WmGridItem = withInstall(GridItem)
export default WmGrid
export * from './src/interface'
