import { withInstall } from '@w-design/utils'
import Steps from './src/steps.vue'
import Step from './src/step.vue'

export const WmSteps = withInstall(Steps)
export const WmStep = withInstall(Step)
export default WmSteps
export * from './src/interface'
