import Collapse from './src/collapse.vue'
import { withInstall } from '@w-design/utils'

export const WCollapse = withInstall(Collapse)

export default WCollapse

export {
  collapseProps,
  collapseEmits,
  COLLAPSE_KEY,
  type CollapseProps,
  type CollapseEmits,
  type CollapseProvide
} from './src/interface'
