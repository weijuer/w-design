import Checkbox from './src/checkbox.vue'
import CheckboxGroup from './src/checkbox-group.vue'
import { withInstall } from '@w-design/utils'

export const WCheckbox = withInstall(Checkbox)
export const WCheckboxGroup = withInstall(CheckboxGroup)

export default WCheckbox

export {
  checkboxProps,
  checkboxGroupProps,
  checkboxEmits,
  checkboxGroupEmits,
  CHECKBOXGROUP_KEY,
  type CheckboxProps,
  type CheckboxEmits,
  type CheckboxGroupProps,
  type CheckboxGroupEmits,
  type CheckboxGroupProvide
} from './src/interface'
