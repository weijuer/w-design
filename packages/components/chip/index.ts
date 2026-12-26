import Chip from './src/chip.vue'
import { withInstall } from '@w-design/utils'

export const WChip = withInstall(Chip)

export default WChip

export { chipProps, chipEmits, type ChipProps, type ChipEmits } from './src/interface'
