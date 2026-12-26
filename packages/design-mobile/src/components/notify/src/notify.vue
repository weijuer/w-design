<template>
  <Transition name="wm-notify-slide">
    <div
      v-if="show"
      class="wm-notify"
      :class="`wm-notify--${type}`"
      :style="notifyStyle"
      role="alert"
    >
      <slot>{{ message }}</slot>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { wmNotifyProps } from './interface'

defineOptions({ name: 'WmNotify' })
const props = defineProps(wmNotifyProps)

const notifyStyle = computed(() => ({
  color: props.color || undefined,
  background: props.background || undefined
}))
</script>

<style lang="scss" src="./notify.scss" />
