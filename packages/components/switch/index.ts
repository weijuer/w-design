import Switch from './src/switch.vue'
import { withInstall } from '@w-design/utils'

export const WSwitch = withInstall(Switch)

export default WSwitch

export { switchProps, switchEmits, type SwitchProps, type SwitchEmits } from './src/interface'
