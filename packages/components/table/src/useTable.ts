import { type SetupContext, computed, ref, watch } from 'vue'
import { useVirtualList } from '@w-design/hooks'
import type { TableEmits, TableProps } from './interface'
import type { Numeric, RecordType } from '../../_utils'
import { useSort } from './useSort'

export const useTable = (props: TableProps, emit: SetupContext<TableEmits>['emit']) => {
  const tableRef = ref<HTMLTableElement>()
  const selectedRowKeys = ref<Numeric[]>(
    props.defaultSelectedKeys ? [...props.defaultSelectedKeys] : [...(props.selectedKeys ?? [])]
  )
  const selectedRows = ref<any[]>([])
  const isHoverable = ref(props.hoverable ? props.hoverable : props.selectionMode)

  // sort
  const { sortDescriptor, onSorterClick, compareFn } = useSort()

  const selectedKeySet = computed(() => new Set<Numeric>(selectedRowKeys.value))
  const disabledKeySet = computed(() => new Set<Numeric>(props.disabledKeys ?? []))

  const tableClass = computed(() => {
    const { className, type, selectionMode, striped, bordered } = props

    return [
      className,
      type ? 'w-table__' + type : '',
      selectionMode ? 'w-table__selection-' + selectionMode : '',
      {
        'is-striped': striped,
        'is-bordered': bordered,
        'is-hoverable': isHoverable.value
      }
    ]
  })

  const dataSource = computed(() => {
    const { field, order } = sortDescriptor
    const copiedRows = getTableDataSource()

    if (field && order !== 'none') {
      return copiedRows.sort(compareFn)
    }
    return copiedRows
  })

  const numericHeight = computed(() => {
    if (typeof props.height === 'number') return props.height
    const parsed = Number.parseFloat(String(props.height))
    return Number.isFinite(parsed) ? parsed : 400
  })

  const resolvedHeight = computed(() =>
    typeof props.height === 'number' ? `${props.height}px` : String(props.height)
  )

  const {
    containerRef: virtualContainerRef,
    visibleItems: rawVisibleItems,
    offsetTop: rawOffsetTop,
    paddingBottom: rawPaddingBottom,
    onScroll,
    scrollToIndex
  } = useVirtualList(() => dataSource.value, {
    itemHeight: () => props.itemHeight,
    containerHeight: () => numericHeight.value,
    overscan: props.overscan
  })

  const offsetTop = computed(() => rawOffsetTop.value)
  const paddingBottom = computed(() => rawPaddingBottom.value)

  const renderedRows = computed(() => {
    if (props.virtual) {
      return rawVisibleItems.value
    }
    return dataSource.value.map((data, index) => ({ data, index }))
  })

  // 是否支持选择
  const isRowSelection = computed(() => {
    const { selectionMode, rowSelection, pagination } = props
    return selectionMode === 'multiple' || Boolean(rowSelection && pagination?.totalCount > 0)
  })

  // colspan值
  const colspan = computed(() => {
    const { columns = [] } = props
    return isRowSelection.value ? columns.length + 1 : columns.length
  })

  const checkableRows = computed(() => {
    const { rows = [], rowKey } = props
    const disabledSet = disabledKeySet.value
    if (disabledSet.size === 0) return rows
    return rows.filter((row: RecordType) => !disabledSet.has(row[rowKey]))
  })

  // 全选不确定状态 (O(N))
  const getIndeterminate = computed(() => {
    const selected = selectedKeySet.value
    if (selected.size === 0) return false
    const checkable = checkableRows.value
    if (checkable.length === 0) return false
    let checkedCount = 0
    for (const row of checkable) {
      if (selected.has(row[props.rowKey])) {
        checkedCount++
      }
    }
    return checkedCount > 0 && checkedCount < checkable.length
  })

  const isloading = computed(() => props.loadingState === 'loading')

  const getColumnClass = (column: RecordType) => {
    const { key, sticky, sorter } = column
    const { field, order } = sortDescriptor

    return [
      'w-table__thead-column',
      order && field === key ? `w-table__thead-column--${order}` : '',
      {
        'w-table__thead-column-sticky': sticky,
        'w-table__thead-column-sort': sorter
      }
    ]
  }

  const getTableDataSource = () => {
    const { rowKey, rows = [] } = props
    const disabledSet = disabledKeySet.value
    if (disabledSet.size === 0) return [...rows]
    return rows.map(row => ({
      ...row,
      disabled: disabledSet.has(row[rowKey])
    }))
  }

  const syncSelectedRows = (keys: Numeric[]) => {
    const keySet = new Set(keys)
    selectedRows.value = (props.rows ?? []).filter((row: RecordType) =>
      keySet.has(row[props.rowKey])
    )
  }

  const getRowIndex = (index: number) => {
    const currentIndex = props.pagination?.currentIndex ?? 1
    const pageSize = props.pagination?.pageSize ?? 10
    const start = (currentIndex - 1) * pageSize
    return start + index + 1
  }

  // O(1) lookup via Set
  const isRowSelected = (key: Numeric) => selectedKeySet.value.has(key)

  const isRowSelectedAll = () => {
    const checkable = checkableRows.value
    if (checkable.length === 0 || selectedKeySet.value.size === 0) return false
    const selected = selectedKeySet.value
    return checkable.every((row: RecordType) => selected.has(row[props.rowKey]))
  }

  const selectAll = () => {
    const keys = checkableRows.value.map((row: RecordType) => row[props.rowKey])
    selectedRowKeys.value = keys
    selectedRows.value = [...checkableRows.value]
    emit('select', selectedRowKeys.value, selectedRows.value)
  }

  const clearSelection = () => {
    selectedRowKeys.value = []
    selectedRows.value = []
    emit('select', selectedRowKeys.value, selectedRows.value)
  }

  const invertSelection = () => {
    const current = selectedKeySet.value
    const nextKeys: Numeric[] = []
    const nextRows: any[] = []
    for (const row of checkableRows.value) {
      const k = row[props.rowKey]
      if (!current.has(k)) {
        nextKeys.push(k)
        nextRows.push(row)
      }
    }
    selectedRowKeys.value = nextKeys
    selectedRows.value = nextRows
    emit('select', selectedRowKeys.value, selectedRows.value)
  }

  const onSelectAll = (event: MouseEvent) => {
    const { checked } = event.target as HTMLInputElement
    if (checked) {
      selectAll()
    } else {
      clearSelection()
    }
  }

  const onSelect = (row: RecordType) => {
    const { rowKey, selectionMode } = props
    const key = row[rowKey]

    if (disabledKeySet.value.has(key) || !selectionMode) {
      return
    }

    if (selectionMode === 'single') {
      if (selectedKeySet.value.has(key)) {
        selectedRowKeys.value = []
        selectedRows.value = []
      } else {
        selectedRowKeys.value = [key]
        selectedRows.value = [row]
      }
    } else {
      if (selectedKeySet.value.has(key)) {
        selectedRowKeys.value = selectedRowKeys.value.filter((k: Numeric) => k !== key)
        selectedRows.value = selectedRows.value.filter((item: any) => item[rowKey] !== key)
      } else {
        selectedRowKeys.value = [...selectedRowKeys.value, key]
        selectedRows.value = [...selectedRows.value, row]
      }
    }

    emit('select', selectedRowKeys.value, selectedRows.value)
  }

  watch(
    () => props.selectedKeys,
    val => {
      if (val !== undefined) {
        selectedRowKeys.value = [...val]
        syncSelectedRows(val)
      }
    },
    { immediate: true }
  )

  return {
    tableRef,
    virtualContainerRef,
    tableClass,
    dataSource,
    renderedRows,
    resolvedHeight,
    offsetTop,
    paddingBottom,
    colspan,
    isRowSelection,
    getIndeterminate,
    isloading,
    selectedRowKeys,
    getColumnClass,
    getRowIndex,
    isRowSelected,
    isRowSelectedAll,
    onSelectAll,
    onSelect,
    selectAll,
    clearSelection,
    invertSelection,
    onScroll,
    scrollToIndex,
    onSorterClick
  }
}
