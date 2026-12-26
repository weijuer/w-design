<template>
  <div class="wm-pagination">
    <button
      type="button"
      class="wm-pagination__btn"
      :disabled="modelValue <= 1"
      @click="go(modelValue - 1)"
    >
      {{ prevText }}
    </button>
    <span class="wm-pagination__desc">{{ modelValue }} / {{ pageCount }}</span>
    <button
      type="button"
      class="wm-pagination__btn"
      :disabled="modelValue >= pageCount"
      @click="go(modelValue + 1)"
    >
      {{ nextText }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { wmPaginationEmits, wmPaginationProps } from './interface'

defineOptions({ name: 'WmPagination' })
const props = defineProps(wmPaginationProps)
const emit = defineEmits(wmPaginationEmits)

const go = (page: number) => {
  const next = Math.min(props.pageCount, Math.max(1, page))
  if (next === props.modelValue) return
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<style lang="scss" src="./pagination.scss" />
