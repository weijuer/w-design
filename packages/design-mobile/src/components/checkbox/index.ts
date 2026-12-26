import { withInstall } from '@w-design/utils'
import Checkbox from './src/checkbox.vue'
import CheckboxGroup from './src/checkbox-group.vue'

export const WmCheckbox = withInstall(Checkbox)
export const WmCheckboxGroup = withInstall(CheckboxGroup)
export default WmCheckbox
export * from './src/interface'
