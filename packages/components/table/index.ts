import Table from './src/table.vue'
import TableColumn from './src/table-column.vue'
import { withInstall } from '@w-design/utils'

export const WTable = withInstall(Table)
export const WTableColumn = withInstall(TableColumn)

export default WTable

export {
  tableProps,
  tableColumnProps,
  tableEmits,
  type TableProps,
  type TableColumnProps,
  type TableEmits,
  type ColumnType
} from './src/interface'
