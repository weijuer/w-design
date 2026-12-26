import { withInstall } from '@w-design/utils'
import ActionBar from './src/action-bar.vue'
import ActionBarIcon from './src/action-bar-icon.vue'
import ActionBarButton from './src/action-bar-button.vue'

export const WmActionBar = withInstall(ActionBar)
export const WmActionBarIcon = withInstall(ActionBarIcon)
export const WmActionBarButton = withInstall(ActionBarButton)
export default WmActionBar
export * from './src/interface'
