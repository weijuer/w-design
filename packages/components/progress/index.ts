import Progress from './src/progress.vue'
import { withInstall } from '@w-design/utils'

export const WProgress = withInstall(Progress)

export default WProgress

export {
  progressProps,
  progressEmits,
  type ProgressProps,
  type ProgressEmits
} from './src/interface'
