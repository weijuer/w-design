import Details from './src/details.vue'
import { withInstall } from '@w-design/utils'

export const WDetails = withInstall(Details)

export default WDetails

export { detailsProps, detailsEmits, type DetailsProps, type DetailsEmits } from './src/interface'
