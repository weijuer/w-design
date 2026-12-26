<template>
  <div class="wm-text-ellipsis">
    <div
      class="wm-text-ellipsis__content"
      :class="{ 'is-collapsed': !expanded }"
      :style="!expanded ? { WebkitLineClamp: rows } : undefined"
    >
      <slot>{{ content }}</slot>
    </div>
    <button type="button" class="wm-text-ellipsis__action" @click="expanded = !expanded">
      {{ expanded ? collapseText : expandText }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { wmTextEllipsisProps } from './interface'

defineOptions({ name: 'WmTextEllipsis' })
defineProps(wmTextEllipsisProps)
const expanded = ref(false)
</script>

<style lang="scss" src="./text-ellipsis.scss" />
