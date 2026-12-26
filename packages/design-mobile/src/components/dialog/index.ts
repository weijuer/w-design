import { withInstall } from '@w-design/utils'
import Dialog from './src/dialog.vue'
import { showConfirmDialog, showDialog } from './src/method'

export const WmDialog = Object.assign(withInstall(Dialog), {
  alert: showDialog,
  confirm: showConfirmDialog
})

export { showDialog, showConfirmDialog }
export default WmDialog
export * from './src/interface'
