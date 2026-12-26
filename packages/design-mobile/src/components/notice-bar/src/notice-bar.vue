<template>
  <div
    v-if="show"
    class="wm-notice-bar"
    :style="{ color: color || undefined, background: background || undefined }"
    role="alert"
    @click="emit('click', $event)"
  >
    <wm-icon v-if="leftIcon" :name="leftIcon" class="wm-notice-bar__left-icon" />
    <div class="wm-notice-bar__wrap">
      <div class="wm-notice-bar__content" :class="{ 'is-scrollable': scrollable }">
        <slot>{{ text }}</slot>
      </div>
    </div>
    <button
      v-if="mode === 'closeable'"
      type="button"
      class="wm-notice-bar__right-btn"
      aria-label="关闭通知"
      @click.stop="onClose"
    >
      <wm-icon name="close-outlined" />
    </button>
    <wm-icon v-else-if="mode === 'link'" name="chevron-right" class="wm-notice-bar__right-icon" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import WmIcon from '../../icon'
import { wmNoticeBarEmits, wmNoticeBarProps } from './interface'

defineOptions({ name: 'WmNoticeBar' })
defineProps(wmNoticeBarProps)
const emit = defineEmits(wmNoticeBarEmits)
const show = ref(true)

const onClose = (evt: MouseEvent) => {
  show.value = false
  emit('close', evt)
}
</script>

<style lang="scss" src="./notice-bar.scss" />
