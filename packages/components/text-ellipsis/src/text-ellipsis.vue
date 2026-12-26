<template>
  <div class="w-text-ellipsis">
    <div
      class="w-text-ellipsis__content"
      :class="{ 'is-collapsed': !expanded }"
      :style="!expanded ? { WebkitLineClamp: rows } : undefined"
    >
      <slot>{{ content }}</slot>
    </div>
    <button
      v-if="expandText || collapseText"
      type="button"
      class="w-text-ellipsis__action"
      @click="toggle"
    >
      {{ expanded ? collapseText : expandText }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { textEllipsisEmits, textEllipsisProps } from './interface'

defineOptions({ name: 'WTextEllipsis' })
defineProps(textEllipsisProps)
const emit = defineEmits(textEllipsisEmits)

const expanded = ref(false)
const toggle = () => {
  expanded.value = !expanded.value
  emit('click-action', expanded.value)
}
</script>

<style lang="scss" src="./text-ellipsis.scss" />
