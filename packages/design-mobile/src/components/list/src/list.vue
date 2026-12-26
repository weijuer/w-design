<template>
  <div ref="rootRef" class="wm-list" role="feed" :aria-busy="loading">
    <slot></slot>
    <div v-if="loading" class="wm-list__loading">
      <wm-loading size="16">{{ loadingText }}</wm-loading>
    </div>
    <div v-else-if="finished" class="wm-list__finished">{{ finishedText }}</div>
    <div v-else-if="error" class="wm-list__error" @click="onRetry">{{ errorText }}</div>
    <div ref="placeholderRef" class="wm-list__placeholder" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import WmLoading from '../../loading'
import { wmListEmits, wmListProps } from './interface'

defineOptions({ name: 'WmList' })
const props = defineProps(wmListProps)
const emit = defineEmits(wmListEmits)
const placeholderRef = ref<HTMLElement>()

const check = () => {
  if (
    props.loading ||
    props.finished ||
    props.error ||
    !placeholderRef.value ||
    typeof window === 'undefined'
  ) {
    return
  }
  const rect = placeholderRef.value.getBoundingClientRect()
  if (rect.top <= window.innerHeight + props.offset) {
    emit('update:loading', true)
    emit('load')
  }
}

const onRetry = () => {
  emit('update:error', false)
  emit('update:loading', true)
  emit('load')
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', check, { passive: true })
    check()
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', check)
  }
})
</script>

<style lang="scss" src="./list.scss" />
