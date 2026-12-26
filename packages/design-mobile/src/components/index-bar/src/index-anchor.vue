<template>
  <div class="wm-index-anchor" :data-index="index">
    <slot>{{ index }}</slot>
  </div>
</template>

<script setup lang="ts">
import { wmIndexAnchorProps } from './interface'

defineOptions({ name: 'WmIndexAnchor' })
defineProps(wmIndexAnchorProps)
</script>
