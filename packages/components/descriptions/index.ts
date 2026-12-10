import { withInstall } from '@w-design/utils'
import Descriptions from './src/descriptions.vue'
import DescriptionsItem from './src/descriptions-item.vue'

export const WDescriptions = withInstall(Descriptions)
export const WDescriptionsItem = withInstall(DescriptionsItem)

export default WDescriptions
export * from './src/interface'
