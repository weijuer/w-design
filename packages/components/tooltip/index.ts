import Tooltip from './src/tooltip.vue'
import { withInstall } from '@w-design/utils'

export const WTooltip = withInstall(Tooltip)

export default WTooltip

export { tooltipProps, tooltipEmits, type TooltipProps, type TooltipEmits } from './src/interface'
