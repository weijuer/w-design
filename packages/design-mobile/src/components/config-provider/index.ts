import { withInstall } from '@w-design/utils'
import ConfigProvider from './src/config-provider.vue'

export const WmConfigProvider = withInstall(ConfigProvider)
export default WmConfigProvider
export * from './src/interface'
