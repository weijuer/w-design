<template>
  <span class="wm-highlight">
    <template v-for="(chunk, idx) in chunks" :key="idx">
      <mark v-if="chunk.highlight" class="wm-highlight__mark">{{ chunk.text }}</mark>
      <template v-else>{{ chunk.text }}</template>
    </template>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { wmHighlightProps } from './interface'

defineOptions({ name: 'WmHighlight' })
const props = defineProps(wmHighlightProps)

const chunks = computed(() => {
  const keys = (Array.isArray(props.keywords) ? props.keywords : [props.keywords]).filter(Boolean)
  if (!keys.length || !props.sourceString) {
    return [{ text: props.sourceString, highlight: false }]
  }
  const escaped = keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
  const regex = new RegExp(`(${escaped})`, props.caseSensitive ? 'g' : 'gi')
  return props.sourceString
    .split(regex)
    .filter(Boolean)
    .map(part => ({
      text: part,
      highlight: new RegExp(`^(${escaped})$`, props.caseSensitive ? '' : 'i').test(part)
    }))
})
</script>

<style lang="scss" src="./highlight.scss" />
