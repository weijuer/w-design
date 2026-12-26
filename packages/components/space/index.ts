import Space from './src/space.vue'
import { withInstall } from '@w-design/utils'

export const WSpace = withInstall(Space)

export default WSpace

export { spaceProps, type SpaceProps } from './src/interface'
