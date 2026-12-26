import { withInstall } from '@w-design/utils'
import Row from './src/row.vue'
import Col from './src/col.vue'

export const WmRow = withInstall(Row)
export const WmCol = withInstall(Col)
export default WmRow
export * from './src/interface'
