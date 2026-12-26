import { withInstall } from '@w-design/utils'
import DropdownMenu from './src/dropdown-menu.vue'
import DropdownItem from './src/dropdown-item.vue'

export const WmDropdownMenu = withInstall(DropdownMenu)
export const WmDropdownItem = withInstall(DropdownItem)
export default WmDropdownMenu
export * from './src/interface'
