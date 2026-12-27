import { withInstall } from '@w-design/utils'
import Toast from './src/toast.vue'
import { toast } from './src/method'

export const WToast = Object.assign(withInstall(Toast), toast)
export default WToast

export { toast }
export * from './src/interface'
