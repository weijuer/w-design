<template>
  <li class="w-timeline-item">
    <div class="w-timeline-item__tail"></div>
    <div
      class="w-timeline-item__node"
      :class="[`w-timeline-item__node--${type}`]"
      :style="color ? { backgroundColor: color, borderColor: color } : undefined"
    >
      <slot name="dot"></slot>
    </div>
    <div class="w-timeline-item__wrapper">
      <div
        v-if="!hideTimestamp && timestamp && placement === 'top'"
        class="w-timeline-item__timestamp is-top"
      >
        {{ timestamp }}
      </div>
      <div class="w-timeline-item__content">
        <slot></slot>
      </div>
      <div
        v-if="!hideTimestamp && timestamp && placement === 'bottom'"
        class="w-timeline-item__timestamp is-bottom"
      >
        {{ timestamp }}
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">
import { timelineItemProps } from './interface'

defineOptions({
  name: 'WTimelineItem'
})

defineProps(timelineItemProps)
</script>
