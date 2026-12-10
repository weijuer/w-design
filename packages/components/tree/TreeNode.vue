<template>
  <li
    role="treeitem"
    :aria-expanded="isFolder ? expanded : undefined"
    :aria-selected="selected"
    class="w-tree-node"
    :class="{
      'w-tree-node-selected': selected,
      'w-tree-node-expanded': expanded,
      'is-disabled': disabled
    }"
  >
    <div class="w-tree-node__content" :class="{ bold: isFolder, active: expanded }">
      <span class="w-tree-switcher" :class="{ 'is-expanded': expanded }" @click="onExpand">
        <slot v-if="$slots.icon" name="icon"></slot>
        <w-icon v-else-if="isFolder" name="chevron-right" />
      </span>
      <w-checkbox
        v-if="checkable"
        type="primary"
        :model-value="checked"
        :indeterminate="halfChecked"
        :disabled="disabled"
        @click.stop
        @update:model-value="onCheck"
      />
      <span class="w-tree-title" @click="onSelect">
        <slot v-if="$slots.title || title" name="title">
          {{ title }}
        </slot>
      </span>
    </div>
    <transition name="slide-down">
      <ul v-if="isFolder" v-show="expanded" class="w-tree-node__children">
        <w-tree-node
          v-for="(item, index) in children"
          :key="item.key ?? 'node-' + index"
          :node="item.key"
          :title="item.title"
          :disabled="disabled || Boolean(item.disabled)"
          :checkable="checkable"
          :selected="isNodeSelected(item.key)"
          :expanded="isNodeExpanded(item.key)"
          :checked="isNodeChecked(item.key)"
          :half-checked="isNodeHalfChecked(item.key)"
          :children="item.children"
        />
      </ul>
    </transition>
  </li>
</template>

<script>
export default {
  name: 'WTreeNode',
  inheritAttrs: false
}
</script>

<script setup>
import { computed, inject } from 'vue'
import WCheckbox from '../checkbox'
import WIcon from '../icon'

const props = defineProps({
  node: {
    type: [String, Number],
    required: true
  },
  title: {
    type: [String, Object],
    required: true
  },
  children: {
    type: Array,
    default: () => []
  },
  icon: {
    type: Object,
    default: null
  },
  expanded: Boolean,
  selected: Boolean,
  checked: Boolean,
  halfChecked: Boolean,
  checkable: Boolean,
  selectable: Boolean,
  disabled: Boolean
})

const wtree = inject('wTree', {})
const isFolder = computed(() => Array.isArray(props.children) && props.children.length > 0)
const isNodeSelected = key => wtree.isNodeSelected?.(key) ?? false
const isNodeExpanded = key => wtree.isNodeExpanded?.(key) ?? false
const isNodeChecked = key => wtree.isNodeChecked?.(key) ?? false
const isNodeHalfChecked = key => wtree.isNodeHalfChecked?.(key) ?? false

const onExpand = e => {
  if (!isFolder.value || props.disabled) return
  wtree.onNodeExpand?.(e, props)
}
const onSelect = e => {
  if (props.disabled) return
  wtree.onNodeSelect?.(e, props)
}
const onCheck = checked => {
  if (props.disabled) return
  wtree.onNodeCheck?.(checked, props)
}
</script>
