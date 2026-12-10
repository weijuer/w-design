import { withInstall } from '@w-design/utils'
import Steps from './src/steps.vue'
import Step from './src/step.vue'

export const WSteps = withInstall(Steps)
export const WStep = withInstall(Step)

export default WSteps
export * from './src/interface'
