<template>
  <ul v-if="!virtual" class="w-tree" role="tree">
    <slot v-if="treeData">
      <w-tree-node
        v-for="(node, index) in treeData"
        :key="node.key ?? 'node-' + index"
        :node="node.key"
        :title="node.title"
        :disabled="disabled || Boolean(node.disabled)"
        :checkable="checkable"
        :selected="isNodeSelected(node.key)"
        :expanded="isNodeExpanded(node.key)"
        :checked="isNodeChecked(node.key)"
        :half-checked="isNodeHalfChecked(node.key)"
        :children="node.children"
      />
    </slot>
  </ul>

  <div
    v-else
    ref="virtualContainerRef"
    class="w-tree is-virtual"
    :style="{ maxHeight: resolvedHeight, overflowY: 'auto' }"
    role="tree"
    @scroll="onScroll"
  >
    <ul
      class="w-tree__virtual-list"
      :style="{ paddingTop: `${offsetTop}px`, paddingBottom: `${paddingBottom}px` }"
    >
      <li
        v-for="{ data: item } in visibleItems"
        :key="item.key"
        role="treeitem"
        :aria-expanded="item.hasChildren ? isNodeExpanded(item.key) : undefined"
        :aria-selected="isNodeSelected(item.key)"
        class="w-tree-node"
        :class="{
          'w-tree-node-selected': isNodeSelected(item.key),
          'w-tree-node-expanded': isNodeExpanded(item.key),
          'is-disabled': item.disabled
        }"
        :style="{ height: `${itemHeight}px`, paddingLeft: `${item.level * 20}px` }"
      >
        <div
          class="w-tree-node__content"
          :class="{ bold: item.hasChildren, active: isNodeExpanded(item.key) }"
        >
          <span
            class="w-tree-switcher"
            :class="{ 'is-expanded': isNodeExpanded(item.key) }"
            @click="onVirtualExpand(item)"
          >
            <w-icon v-if="item.hasChildren" name="chevron-right" />
          </span>
          <w-checkbox
            v-if="checkable"
            type="primary"
            :model-value="isNodeChecked(item.key)"
            :indeterminate="isNodeHalfChecked(item.key)"
            :disabled="item.disabled"
            @click.stop
            @update:model-value="val => onVirtualCheck(val, item)"
          />
          <span class="w-tree-title" @click="e => onVirtualSelect(e, item)">
            {{ item.title }}
          </span>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'WTree',
  inheritAttrs: false
}
</script>

<script setup>
import { computed, provide, reactive, watch } from 'vue'
import { useVirtualList } from '@w-design/hooks'
import WCheckbox from '../checkbox'
import WIcon from '../icon'
import WTreeNode from './TreeNode.vue'

const props = defineProps({
  treeData: {
    type: Array,
    required: true
  },
  defaultSelectedNodes: Array,
  selectedNodes: Array,
  defaultCheckedNodes: Array,
  checkedNodes: Array,
  defaultExpandedNodes: Array,
  expandedNodes: Array,
  checkable: Boolean,
  checkStrictly: Boolean,
  multiple: Boolean,
  disabled: Boolean,
  virtual: Boolean,
  height: {
    type: [Number, String],
    default: 360
  },
  itemHeight: {
    type: Number,
    default: 32
  },
  overscan: {
    type: Number,
    default: 6
  }
})

const emit = defineEmits(['update:checkedNodes', 'check', 'select', 'expand'])

const collectChildKeys = (children = []) => {
  const keys = []
  for (const child of children) {
    if (!child.disabled) {
      keys.push(child.key)
    }
    if (Array.isArray(child.children) && child.children.length > 0) {
      keys.push(...collectChildKeys(child.children))
    }
  }
  return keys
}

const collectAllEnabledKeys = (nodes = []) => {
  const keys = []
  for (const node of nodes) {
    if (!node.disabled && node.key !== undefined) {
      keys.push(node.key)
    }
    if (Array.isArray(node.children) && node.children.length > 0) {
      keys.push(...collectAllEnabledKeys(node.children))
    }
  }
  return keys
}

const collectAllFolderKeys = (nodes = []) => {
  const keys = []
  for (const node of nodes) {
    if (Array.isArray(node.children) && node.children.length > 0) {
      if (node.key !== undefined) keys.push(node.key)
      keys.push(...collectAllFolderKeys(node.children))
    }
  }
  return keys
}

const syncCascadeChecked = rawKeys => {
  if (props.checkStrictly) {
    return { checked: [...rawKeys], half: [] }
  }
  const checkedSet = new Set(rawKeys)
  const halfSet = new Set()

  const walk = (nodes = []) => {
    for (const node of nodes) {
      if (Array.isArray(node.children) && node.children.length > 0) {
        walk(node.children)
        const enabledChildren = node.children.filter(c => !c.disabled)
        if (enabledChildren.length > 0) {
          const allChecked = enabledChildren.every(c => checkedSet.has(c.key))
          const someChecked = enabledChildren.some(c => checkedSet.has(c.key) || halfSet.has(c.key))
          if (allChecked) {
            checkedSet.add(node.key)
            halfSet.delete(node.key)
          } else if (someChecked) {
            checkedSet.delete(node.key)
            halfSet.add(node.key)
          } else {
            checkedSet.delete(node.key)
            halfSet.delete(node.key)
          }
        }
      }
    }
  }

  walk(props.treeData)
  return { checked: [...checkedSet], half: [...halfSet] }
}

const initialCheck = syncCascadeChecked(props.checkedNodes ?? props.defaultCheckedNodes ?? [])

const state = reactive({
  _selectedNodes: props.selectedNodes ?? props.defaultSelectedNodes ?? [],
  _expandedNodes: props.expandedNodes ?? props.defaultExpandedNodes ?? [],
  _checkedNodes: initialCheck.checked,
  _halfCheckedNodes: initialCheck.half
})

// O(1) lookup Sets
const selectedSet = computed(() => new Set(state._selectedNodes))
const expandedSet = computed(() => new Set(state._expandedNodes))
const checkedSet = computed(() => new Set(state._checkedNodes))
const halfCheckedSet = computed(() => new Set(state._halfCheckedNodes))

const flattenedNodes = computed(() => {
  if (!props.virtual) return []
  const result = []
  const expanded = expandedSet.value

  const traverse = (nodes, level, parentDisabled) => {
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i]
      const key = node.key ?? `node-${level}-${i}`
      const hasChildren = Array.isArray(node.children) && node.children.length > 0
      const isDisabled = parentDisabled || Boolean(node.disabled)
      result.push({
        key,
        title: node.title,
        level,
        hasChildren,
        disabled: isDisabled,
        children: node.children ?? [],
        raw: node
      })
      if (hasChildren && expanded.has(key)) {
        traverse(node.children, level + 1, isDisabled)
      }
    }
  }

  traverse(props.treeData ?? [], 0, props.disabled)
  return result
})

const numericHeight = computed(() => {
  if (typeof props.height === 'number') return props.height
  const parsed = Number.parseFloat(String(props.height))
  return Number.isFinite(parsed) ? parsed : 360
})

const resolvedHeight = computed(() =>
  typeof props.height === 'number' ? `${props.height}px` : String(props.height)
)

const {
  containerRef: virtualContainerRef,
  visibleItems,
  offsetTop,
  paddingBottom,
  onScroll,
  scrollToIndex
} = useVirtualList(flattenedNodes, {
  itemHeight: () => props.itemHeight,
  containerHeight: () => numericHeight.value,
  overscan: props.overscan
})

watch(
  () => props.expandedNodes,
  val => {
    if (val !== undefined) {
      state._expandedNodes = [...val]
    }
  }
)

watch(
  () => props.selectedNodes,
  val => {
    if (val !== undefined) {
      state._selectedNodes = [...val]
    }
  }
)

watch(
  () => props.checkedNodes,
  val => {
    if (val !== undefined) {
      const synced = syncCascadeChecked(val)
      state._checkedNodes = synced.checked
      state._halfCheckedNodes = synced.half
    }
  }
)

watch(
  () => props.checkStrictly,
  () => {
    const synced = syncCascadeChecked(state._checkedNodes)
    state._checkedNodes = synced.checked
    state._halfCheckedNodes = synced.half
    emit('update:checkedNodes', synced.checked)
  }
)

function onNodeSelect(e, treeNode) {
  let selectedNodes = state._selectedNodes
  const { multiple } = props
  const { node, selected } = treeNode
  const targetSelected = !selected

  if (targetSelected) {
    selectedNodes = multiple ? [...selectedNodes, node] : [node]
  } else if (!multiple) {
    selectedNodes = [node]
  } else {
    selectedNodes = selectedNodes.filter(item => item !== node)
  }
  state._selectedNodes = selectedNodes

  emit('select', selectedNodes, {
    event: 'select',
    selected: targetSelected,
    node: treeNode,
    nativeEvent: e
  })
}

function onNodeExpand(e, treeNode) {
  let expandedNodes = state._expandedNodes
  const { node, expanded } = treeNode
  const targetExpanded = !expanded

  if (targetExpanded) {
    expandedNodes = expandedSet.value.has(node) ? expandedNodes : [...expandedNodes, node]
  } else {
    expandedNodes = expandedNodes.filter(item => item !== node)
  }
  state._expandedNodes = expandedNodes

  emit('expand', expandedNodes, {
    event: 'expand',
    expanded: targetExpanded,
    node: treeNode,
    nativeEvent: e
  })
}

function onNodeCheck(checked, treeNode) {
  const { node, children = [] } = treeNode
  const affectedKeys = props.checkStrictly ? [node] : [node, ...collectChildKeys(children)]
  const nextSet = new Set(state._checkedNodes)

  if (checked) {
    for (const k of affectedKeys) nextSet.add(k)
  } else {
    for (const k of affectedKeys) nextSet.delete(k)
  }

  const synced = syncCascadeChecked([...nextSet])
  state._checkedNodes = synced.checked
  state._halfCheckedNodes = synced.half
  emit('update:checkedNodes', synced.checked)
  emit('check', synced.checked, { checked, node: treeNode })
}

const onVirtualExpand = item => {
  if (!item.hasChildren || item.disabled) return
  onNodeExpand(null, { node: item.key, expanded: isNodeExpanded(item.key) })
}

const onVirtualSelect = (e, item) => {
  if (item.disabled) return
  onNodeSelect(e, { node: item.key, selected: isNodeSelected(item.key) })
}

const onVirtualCheck = (val, item) => {
  if (item.disabled) return
  onNodeCheck(val, { node: item.key, children: item.children })
}

const checkAll = () => {
  if (props.disabled) return
  const allKeys = collectAllEnabledKeys(props.treeData)
  const synced = syncCascadeChecked(allKeys)
  state._checkedNodes = synced.checked
  state._halfCheckedNodes = synced.half
  emit('update:checkedNodes', synced.checked)
  emit('check', synced.checked, { checked: true })
}

const uncheckAll = () => {
  if (props.disabled) return
  state._checkedNodes = []
  state._halfCheckedNodes = []
  emit('update:checkedNodes', [])
  emit('check', [], { checked: false })
}

const invertCheck = () => {
  if (props.disabled) return
  const current = checkedSet.value
  const leafOrEnabled = []
  const walk = nodes => {
    for (const node of nodes) {
      if (node.disabled) continue
      const hasChildren = Array.isArray(node.children) && node.children.length > 0
      if (props.checkStrictly || !hasChildren) {
        if (node.key !== undefined) leafOrEnabled.push(node.key)
      }
      if (hasChildren) walk(node.children)
    }
  }
  walk(props.treeData ?? [])
  const nextKeys = leafOrEnabled.filter(k => !current.has(k))
  const synced = syncCascadeChecked(nextKeys)
  state._checkedNodes = synced.checked
  state._halfCheckedNodes = synced.half
  emit('update:checkedNodes', synced.checked)
  emit('check', synced.checked, { inverted: true })
}

const expandAll = () => {
  state._expandedNodes = collectAllFolderKeys(props.treeData)
  emit('expand', state._expandedNodes, { expanded: true })
}

const collapseAll = () => {
  state._expandedNodes = []
  emit('expand', [], { expanded: false })
}

const scrollToKey = key => {
  const idx = flattenedNodes.value.findIndex(item => item.key === key)
  if (idx !== -1) scrollToIndex(idx)
}

function isNodeSelected(node) {
  return selectedSet.value.has(node)
}

function isNodeExpanded(node) {
  return expandedSet.value.has(node)
}

function isNodeChecked(node) {
  return checkedSet.value.has(node)
}

function isNodeHalfChecked(node) {
  return halfCheckedSet.value.has(node)
}

provide('wTree', {
  onNodeSelect,
  onNodeExpand,
  onNodeCheck,
  isNodeSelected,
  isNodeExpanded,
  isNodeChecked,
  isNodeHalfChecked
})

defineExpose({
  checkAll,
  uncheckAll,
  invertCheck,
  expandAll,
  collapseAll,
  scrollToKey,
  scrollToIndex
})
</script>

<style lang="scss">
.w-tree {
  interpolate-size: allow-keywords;
  box-sizing: border-box;
  width: 100%;
  color: var(--w-text-color, #0f172a);
  font-size: var(--w-font-size-base, 0.875rem);
  font-variant: tabular-nums;
  line-height: 1.5;
  list-style: none;
  font-feature-settings: 'tnum';
  margin: 0;
  padding: 0;

  &.is-virtual {
    overscroll-behavior: contain;
  }

  &__virtual-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .w-tree-node {
    position: relative;

    &.is-disabled > .w-tree-node__content {
      opacity: 0.5;
      cursor: not-allowed;

      .w-tree-title,
      .w-tree-switcher {
        cursor: not-allowed;
      }
    }

    .w-tree-switcher {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 22px;
      height: 24px;
      flex-shrink: 0;
      margin: 0;
      color: var(--w-text-secondary, #64748b);
      cursor: pointer;
      transition:
        transform 0.2s ease,
        color 0.2s ease;

      &.is-expanded {
        transform: rotate(90deg);
        color: var(--color-primary, #4827ec);
      }
    }

    .w-tree-node__content {
      display: flex;
      align-items: center;
      gap: 4px;
      min-height: 28px;
      padding: 2px 4px;
      border-radius: 6px;

      &.bold > .w-tree-title {
        font-weight: 500;
      }

      .w-tree-title {
        flex: 1;
        padding: 2px 6px;
        border-radius: 6px;
        cursor: pointer;
        user-select: none;
        transition:
          background-color 0.2s ease,
          color 0.2s ease;

        &:hover {
          background-color: var(--w-fill-light, rgba(0, 0, 0, 0.04));
        }
      }
    }

    .w-tree-node__children {
      padding-left: 20px;
      margin: 0;
      list-style: none;
    }

    &.w-tree-node-selected > .w-tree-node__content .w-tree-title {
      color: var(--color-primary, #4827ec);
      background-color: var(
        --w-primary-soft,
        color-mix(in oklab, var(--color-primary, #4827ec) 10%, transparent)
      );
    }
  }
}

.slide-down-enter-active,
.slide-down-leave-active {
  overflow: hidden;
  transition: block-size 0.25s ease-in-out;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
}

.slide-down-enter-to,
.slide-down-leave-from {
  overflow: hidden;
  block-size: auto;
}

.slide-down-enter-from,
.slide-down-leave-to {
  overflow: hidden;
  block-size: 0;
}

@supports not (interpolate-size: allow-keywords) {
  .slide-down-enter-active,
  .slide-down-leave-active {
    transition: max-height 0.25s ease-in-out;
  }

  .slide-down-enter-to,
  .slide-down-leave-from {
    max-height: 500px;
  }

  .slide-down-enter-from,
  .slide-down-leave-to {
    max-height: 0;
  }
}
</style>
