import Alert from './src/alert.vue'
import { alert } from './src/method'
import { type SFCWithInstall, withInstall } from '@w-design/utils'

export const WAlert: SFCWithInstall<typeof Alert> = withInstall(Alert)

export { alert }
export default WAlert

export * from './src/interface'
export * from './src/method'
