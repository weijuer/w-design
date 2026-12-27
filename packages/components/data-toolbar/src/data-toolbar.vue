<template>
  <div class="w-data-toolbar" :class="{ 'is-glass': glass }">
    <div class="w-data-toolbar__left">
      <div class="w-data-toolbar__search">
        <w-icon name="search" class="w-data-toolbar__search-icon" />
        <input
          type="text"
          class="w-data-toolbar__input"
          :value="search"
          :placeholder="searchPlaceholder"
          @input="onInput"
          @keydown.enter="emit('search', search)"
        />
      </div>
      <slot name="filters" />
      <div v-if="selectedCount > 0" class="w-data-toolbar__selection">
        <span>
          已选
          <strong>{{ selectedCount }}</strong>
          项
        </span>
        <button type="button" class="w-data-toolbar__clear" @click="emit('clearSelection')">
          清空
        </button>
        <slot name="batch-actions" />
      </div>
    </div>

    <div class="w-data-toolbar__right">
      <slot name="actions" />
      <button
        v-if="showRefresh"
        type="button"
        class="w-data-toolbar__icon-btn"
        aria-label="刷新数据"
        @click="emit('refresh')"
      >
        <w-icon name="refresh" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import WIcon from '../../icon'
import { dataToolbarEmits, dataToolbarProps } from './interface'

defineOptions({ name: 'WDataToolbar' })
defineProps(dataToolbarProps)
const emit = defineEmits(dataToolbarEmits)

const onInput = (e: Event) => {
  const val = (e.target as HTMLInputElement).value
  emit('update:search', val)
}
</script>

<style lang="scss" src="./data-toolbar.scss" />
