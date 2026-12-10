import { withInstall } from '@w-design/utils'
import Dropdown from './src/dropdown.vue'
import DropdownItem from './src/dropdown-item.vue'

export const WDropdown = withInstall(Dropdown)
export const WDropdownItem = withInstall(DropdownItem)

export default WDropdown
export * from './src/interface'
