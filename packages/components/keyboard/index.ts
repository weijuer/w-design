import Keyboard from './src/keyboard.vue'
import { withInstall } from '@w-design/utils'

export const WKbd = withInstall(Keyboard)
export const WKeyboard = WKbd

export default WKbd

export * from './src/interface'
