<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { WIcon } from '../../icon'
import { WModal } from '../../modal'
import type { CommandItem, CommandProps } from './interface'

defineOptions({ name: 'WCommand' })

const props = withDefaults(defineProps<CommandProps>(), {
  placeholder: '输入命令、页面或关键词...',
  emptyText: '未找到匹配命令',
  width: '560px',
  glass: true
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'select', item: CommandItem): void
}>()

const query = ref('')
const activeIndex = ref(0)

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return props.items
  return props.items.filter(
    item =>
      item.title.toLowerCase().includes(q) ||
      (item.desc && item.desc.toLowerCase().includes(q)) ||
      (item.group && item.group.toLowerCase().includes(q)) ||
      (item.tag && item.tag.toLowerCase().includes(q))
  )
})

watch(
  () => props.modelValue,
  open => {
    if (open) {
      query.value = ''
      activeIndex.value = 0
    }
  }
)

watch(filteredItems, () => {
  activeIndex.value = 0
})

const close = () => {
  emit('update:modelValue', false)
}

const selectItem = (item: CommandItem) => {
  if (item.disabled) return
  emit('select', item)
  close()
}

const handleKeydown = (e: KeyboardEvent) => {
  const list = filteredItems.value
  if (!list.length) return
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % list.length
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + list.length) % list.length
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const current = list[activeIndex.value]
    if (current) selectItem(current)
  }
}
</script>

<template>
  <WModal
    :model-value="modelValue"
    :width="width"
    :closable="false"
    :glass="glass"
    placement="top"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <template #header>
      <div class="w-command__search">
        <WIcon name="search" class="w-command__search-icon" />
        <input
          v-model="query"
          class="w-command__input"
          type="text"
          :placeholder="placeholder"
          autofocus
          @keydown="handleKeydown"
        />
        <kbd class="w-command__esc" @click="close">ESC</kbd>
      </div>
    </template>

    <div class="w-command__list" role="listbox">
      <div v-if="filteredItems.length === 0" class="w-command__empty">
        {{ emptyText }}
      </div>
      <button
        v-for="(item, idx) in filteredItems"
        :key="item.id"
        type="button"
        role="option"
        class="w-command__item"
        :class="{
          'is-active': idx === activeIndex,
          'is-disabled': item.disabled
        }"
        :aria-selected="idx === activeIndex"
        @mouseenter="activeIndex = idx"
        @click="selectItem(item)"
      >
        <div class="w-command__item-left">
          <WIcon v-if="item.icon" :name="item.icon" class="w-command__item-icon" />
          <div class="w-command__item-text">
            <div class="w-command__item-title">{{ item.title }}</div>
            <div v-if="item.desc" class="w-command__item-desc">{{ item.desc }}</div>
          </div>
        </div>
        <div class="w-command__item-right">
          <span v-if="item.tag" class="w-command__tag">{{ item.tag }}</span>
          <kbd v-if="item.shortcut" class="w-command__shortcut">{{ item.shortcut }}</kbd>
        </div>
      </button>
    </div>

    <template #footer>
      <div class="w-command__footer">
        <span>↑↓ 选择</span>
        <span>↵ 确认跳转</span>
        <span>ESC 关闭</span>
      </div>
    </template>
  </WModal>
</template>

<style lang="scss" src="./command.scss" />
