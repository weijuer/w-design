<template>
  <div ref="rootRef" class="wm-index-bar">
    <div class="wm-index-bar__sidebar">
      <button
        v-for="item in indexList"
        :key="item"
        type="button"
        class="wm-index-bar__index"
        :class="{ 'is-active': active === item }"
        @click="scrollTo(item)"
      >
        {{ item }}
      </button>
    </div>
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { wmIndexBarEmits, wmIndexBarProps } from './interface'

defineOptions({ name: 'WmIndexBar' })
defineProps(wmIndexBarProps)
const emit = defineEmits(wmIndexBarEmits)

const rootRef = ref<HTMLElement>()
const active = ref<string | number>('')

const scrollTo = (index: string | number) => {
  active.value = index
  emit('select', index)
  const target = rootRef.value?.querySelector<HTMLElement>(`[data-index="${index}"]`)
  target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<style lang="scss" src="./index-bar.scss" />
