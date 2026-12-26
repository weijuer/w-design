import { withInstall } from '@w-design/utils'
import Toast from './src/toast.vue'
import {
  closeToast,
  showFailToast,
  showLoadingToast,
  showSuccessToast,
  showToast
} from './src/method'

export const WmToast = Object.assign(withInstall(Toast), {
  show: showToast,
  success: showSuccessToast,
  fail: showFailToast,
  loading: showLoadingToast,
  close: closeToast
})

export { showToast, showSuccessToast, showFailToast, showLoadingToast, closeToast }
export default WmToast
export * from './src/interface'
