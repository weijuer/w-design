<template>
  <div class="w-table-wrapper" :class="{ 'is-glass': glass }">
    <div style="display: none" aria-hidden="true">
      <slot></slot>
    </div>
    <slot name="top"></slot>
    <div
      ref="virtualContainerRef"
      class="w-table__main"
      :class="{ 'is-virtual': virtual, 'is-sticky-header': virtual || stickyHeader }"
      :style="
        virtual || stickyHeader ? { maxHeight: resolvedHeight, overflowY: 'auto' } : undefined
      "
      @scroll="virtual ? onScroll($event) : undefined"
    >
      <table ref="tableRef" class="w-table" :class="tableClass" :data-loading="isloading">
        <thead class="w-table__thead" :class="{ hidden: hideHeader }" role="rowheader">
          <tr role="row">
            <th v-if="isRowSelection">
              <w-checkbox
                ref="itemSelectAll"
                animate
                :type="type"
                :model-value="isRowSelectedAll()"
                :indeterminate="getIndeterminate"
                @change="onSelectAll"
              />
              <div v-if="rowSelection.selections" class="w-row-selection">
                <div class="w-dropdown-btn">
                  <i class="fa fa-chevron-down"></i>
                  <ul class="w-dropdown-menu">
                    <li
                      v-for="(selection, index) of rowSelection.selections"
                      :key="'selection' + index"
                    >
                      <a href="javascript:;" @click="selection.onSelect">{{ selection.text }}</a>
                    </li>
                  </ul>
                </div>
              </div>
            </th>
            <th
              v-for="column in resolvedColumns"
              :key="column.key"
              :class="getColumnClass(column)"
              :style="{
                width: column.width
                  ? typeof column.width === 'number'
                    ? `${column.width}px`
                    : column.width
                  : undefined,
                textAlign:
                  column.align === 'end'
                    ? 'right'
                    : column.align === 'center'
                      ? 'center'
                      : undefined
              }"
              @click="onSorterClick(column)"
            >
              <div class="w-table__column-sorter">
                <component v-if="column.headerSlot" :is="() => column.headerSlot!({ column })" />
                <span v-else>{{ column.label }}</span>
                <svg
                  v-if="column.sorter"
                  class="w-icon w-table__sort-icon"
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                >
                  <polygon class="arrow-up" points="6 0 10 5 2 5 6 0" />
                  <polygon class="arrow-down" points="6 12 2 7 10 7 6 12" />
                </svg>
              </div>
            </th>
          </tr>
          <tr tabindex="-1" aria-hidden="true" class="w-table__thead-empty"></tr>
        </thead>

        <tbody class="w-table__tbody" role="rowgroup">
          <tr key="empty-content" v-if="rows?.length === 0" role="row">
            <td :colspan="resolvedColspan" class="empty-content">
              <slot name="empty-content">{{ emptyContent }}</slot>
            </td>
          </tr>
          <template v-else>
            <tr v-if="virtual && offsetTop > 0" class="w-table__spacer" aria-hidden="true">
              <td
                :colspan="resolvedColspan"
                :style="{ height: `${offsetTop}px`, padding: 0, border: 0 }"
              />
            </tr>
            <tr
              :class="[
                'w-table__row',
                { 'is-row-selected': isRowSelected(row[rowKey]), 'is-row-disabled': row.disabled }
              ]"
              :aria-selected="isRowSelected(row[rowKey])"
              :data-selected="isRowSelected(row[rowKey])"
              v-for="{ data: row, index } in renderedRows"
              :key="row[rowKey]"
              :style="virtual ? { height: `${itemHeight}px` } : undefined"
              @click="onSelect(row)"
              role="row"
            >
              <td v-if="isRowSelection" role="gridcell">
                <w-checkbox
                  :type="type"
                  animate
                  :value="row[rowKey]"
                  :model-value="isRowSelected(row[rowKey])"
                  :disabled="row.disabled"
                  @click.stop="null"
                  @change="onSelect(row)"
                />
              </td>
              <td
                :key="column.key || column.name"
                v-for="column in resolvedColumns"
                :title="column.ellipsis ? row[column.name || column.key] : null"
                :class="{ sticky: column.fixed, 'w-normal-cell': column.width }"
                :style="{
                  width: column.width
                    ? typeof column.width === 'number'
                      ? `${column.width}px`
                      : column.width
                    : undefined,
                  textAlign:
                    column.align === 'end'
                      ? 'right'
                      : column.align === 'center'
                        ? 'center'
                        : undefined
                }"
                role="gridcell"
              >
                <component
                  v-if="column.renderSlot"
                  :is="
                    () => column.renderSlot!({ index, row, data: row[column.name || column.key] })
                  "
                />
                <slot
                  v-else-if="column.scopedSlot"
                  :name="column.scopedSlot"
                  :index="index"
                  :row="row"
                  :data="row[column.name]"
                ></slot>
                <template v-else>
                  <span :class="column.ellipsis ? 'w-ellipsis' : null">
                    {{ column.name === 'index' ? getRowIndex(index) : row[column.key] }}
                  </span>
                </template>
              </td>
            </tr>
            <tr v-if="virtual && paddingBottom > 0" class="w-table__spacer" aria-hidden="true">
              <td
                :colspan="resolvedColspan"
                :style="{ height: `${paddingBottom}px`, padding: 0, border: 0 }"
              />
            </tr>
          </template>
          <tr v-if="isloading" key="loading" role="row">
            <td :colspan="resolvedColspan" class="w-table__loading-content">
              <w-spinner />
            </td>
          </tr>
        </tbody>

        <tfoot class="w-table-tfoot" v-if="$slots.tfoot" role="rowgroup">
          <tr role="row">
            <td :colspan="resolvedColspan" role="gridcell">
              <slot name="tfoot"></slot>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
    <slot name="end">
      <w-pagination v-if="pagination" v-bind="{ ...pagination }" />
    </slot>
  </div>
</template>

<script lang="ts">
export default {
  name: 'WTable'
}
</script>

<script lang="ts" setup>
import { computed, provide, ref } from 'vue'
import WCheckbox from '../../checkbox'
import WPagination from '../../pagination'
import WSpinner from '../../spinner'
import { type ColumnType, TABLE_COLUMNS_KEY, tableEmits, tableProps } from './interface'
import { useTable } from './useTable'

const props = defineProps(tableProps)
const emit = defineEmits(tableEmits)

const templateColumns = ref<Array<ColumnType & { __uid: number }>>([])
provide(TABLE_COLUMNS_KEY, {
  register: col => {
    const idx = templateColumns.value.findIndex(c => c.__uid === col.__uid)
    if (idx === -1) templateColumns.value.push(col)
    else templateColumns.value[idx] = col
  },
  unregister: uid => {
    templateColumns.value = templateColumns.value.filter(c => c.__uid !== uid)
  }
})

const resolvedColumns = computed<ColumnType[]>(() =>
  props.columns && props.columns.length > 0 ? props.columns : templateColumns.value
)

const {
  tableRef,
  virtualContainerRef,
  tableClass,
  renderedRows,
  resolvedHeight,
  offsetTop,
  paddingBottom,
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
} = useTable(props, emit)

const resolvedColspan = computed(() =>
  isRowSelection.value ? resolvedColumns.value.length + 1 : resolvedColumns.value.length
)

defineExpose({
  selectAll,
  clearSelection,
  invertSelection,
  scrollToIndex,
  selectedRowKeys
})
</script>

<style src="./table.scss" lang="scss" />
