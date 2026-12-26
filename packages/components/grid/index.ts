import Grid from './src/grid.vue'
import { withInstall } from '@w-design/utils'

export const WGrid = withInstall(Grid)

export default WGrid

export {
  gridProps,
  gridEmits,
  GIRD_KEY,
  type GridProps,
  type GridEmits,
  type GridProvide
} from './src/interface'
