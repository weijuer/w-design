import Table from './src/table.vue'
import { withInstall } from '@w-design/utils'

export const WTable = withInstall(Table)

export default WTable

export { tableProps, tableEmits, type TableProps, type TableEmits } from './src/interface'
