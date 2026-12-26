import { withInstall } from '@w-design/utils'
import Tabbar from './src/tabbar.vue'
import TabbarItem from './src/tabbar-item.vue'

export const WmTabbar = withInstall(Tabbar)
export const WmTabbarItem = withInstall(TabbarItem)
export default WmTabbar
export * from './src/interface'
