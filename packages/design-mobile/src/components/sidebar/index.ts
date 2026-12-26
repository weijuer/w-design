import { withInstall } from '@w-design/utils'
import Sidebar from './src/sidebar.vue'
import SidebarItem from './src/sidebar-item.vue'

export const WmSidebar = withInstall(Sidebar)
export const WmSidebarItem = withInstall(SidebarItem)
export default WmSidebar
export * from './src/interface'
