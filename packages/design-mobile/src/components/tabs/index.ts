import { withInstall } from '@w-design/utils'
import Tabs from './src/tabs.vue'
import Tab from './src/tab.vue'

export const WmTabs = withInstall(Tabs)
export const WmTab = withInstall(Tab)
export default WmTabs
export * from './src/interface'
