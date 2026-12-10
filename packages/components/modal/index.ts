import { withInstall } from '@w-design/utils'
import Modal from './src/modal.vue'
import { modal } from './src/method'

export const WModal = withInstall(Modal)

export { modal }
export default WModal

export * from './src/interface'
export * from './src/method'
