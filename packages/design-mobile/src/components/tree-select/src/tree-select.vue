<template>
  <div
    class="wm-tree-select"
    :style="{ height: typeof height === 'number' ? `${height}px` : height }"
  >
    <div class="wm-tree-select__nav">
      <button
        v-for="(item, idx) in items"
        :key="item.text"
        type="button"
        class="wm-tree-select__nav-item"
        :class="{
          'is-active': idx === mainActiveIndex,
          'is-disabled': item.disabled
        }"
        :disabled="item.disabled"
        @click="onClickNav(idx, item)"
      >
        <span>{{ item.text }}</span>
      </button>
    </div>
    <div class="wm-tree-select__content">
      <button
        v-for="child in currentChildren"
        :key="child.id"
        type="button"
        class="wm-tree-select__item"
        :class="{
          'is-active': isSelected(child.id),
          'is-disabled': child.disabled
        }"
        :disabled="child.disabled"
        @click="onClickItem(child)"
      >
        <span>{{ child.text }}</span>
        <span v-if="isSelected(child.id)" class="wm-tree-select__check">✓</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  type MobileTreeSelectChild,
  type MobileTreeSelectItem,
  wmTreeSelectEmits,
  wmTreeSelectProps
} from './interface'

defineOptions({ name: 'WmTreeSelect' })
const props = defineProps(wmTreeSelectProps)
const emit = defineEmits(wmTreeSelectEmits)

const currentChildren = computed(() => props.items[props.mainActiveIndex]?.children ?? [])

const isSelected = (id: string | number) =>
  Array.isArray(props.activeId) ? props.activeId.includes(id) : props.activeId === id

const onClickNav = (idx: number, item: MobileTreeSelectItem) => {
  if (item.disabled) return
  emit('update:mainActiveIndex', idx)
  emit('clickNav', idx)
}

const onClickItem = (child: MobileTreeSelectChild) => {
  if (child.disabled) return
  if (Array.isArray(props.activeId)) {
    const exists = props.activeId.includes(child.id)
    const next = exists
      ? props.activeId.filter(id => id !== child.id)
      : [...props.activeId, child.id]
    emit('update:activeId', next)
  } else {
    emit('update:activeId', child.id)
  }
  emit('clickItem', child)
}
</script>

<style lang="scss" src="./tree-select.scss" />
