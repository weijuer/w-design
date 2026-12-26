<template>
  <ul class="w-tree" role="tree">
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
</template>

<script>
export default {
  name: 'WTree',
  inheritAttrs: false
}
</script>

<script setup>
import { provide, reactive, watch } from 'vue'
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
  disabled: Boolean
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
    expandedNodes = expandedNodes.includes(node) ? expandedNodes : [...expandedNodes, node]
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
  let checkedNodes = [...state._checkedNodes]

  if (checked) {
    for (const k of affectedKeys) {
      if (!checkedNodes.includes(k)) {
        checkedNodes.push(k)
      }
    }
  } else {
    checkedNodes = checkedNodes.filter(k => !affectedKeys.includes(k))
  }

  const synced = syncCascadeChecked(checkedNodes)
  state._checkedNodes = synced.checked
  state._halfCheckedNodes = synced.half
  emit('update:checkedNodes', synced.checked)
  emit('check', synced.checked, { checked, node: treeNode })
}

function isNodeSelected(node) {
  return state._selectedNodes.includes(node)
}

function isNodeExpanded(node) {
  return state._expandedNodes.includes(node)
}

function isNodeChecked(node) {
  return state._checkedNodes.includes(node)
}

function isNodeHalfChecked(node) {
  return state._halfCheckedNodes.includes(node)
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
</script>

<style lang="scss">
.w-tree {
  interpolate-size: allow-keywords;
  box-sizing: border-box;
  width: 100%;
  color: var(--w-text-color, #374151);
  font-size: 14px;
  font-variant: tabular-nums;
  line-height: 1.5;
  list-style: none;
  font-feature-settings: 'tnum';
  margin: 0;
  padding: 0;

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
      color: var(--w-text-secondary, #6b7280);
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
