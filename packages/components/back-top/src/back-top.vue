<template>
  <Transition name="w-back-top-fade">
    <button
      v-show="visible"
      type="button"
      class="w-back-top"
      :class="{ 'is-glass': glass }"
      :style="{ right: `${right}px`, bottom: `${bottom}px` }"
      aria-label="Back to top"
      @click="scrollToTop"
    >
      <slot>
        <w-icon name="arrow-up-outlined" />
      </slot>
    </button>
  </Transition>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import WIcon from '../../icon'
import { backTopEmits, backTopProps } from './interface'

defineOptions({
  name: 'WBackTop'
})

const props = defineProps(backTopProps)
const emit = defineEmits(backTopEmits)

const visible = ref(false)
let container: HTMLElement | Window | null = null

const getScrollTop = () => {
  if (!container) return 0
  return container === window
    ? document.documentElement.scrollTop || document.body.scrollTop
    : (container as HTMLElement).scrollTop
}

const onScroll = () => {
  visible.value = getScrollTop() >= props.visibilityHeight
}

const scrollToTop = (evt: MouseEvent) => {
  emit('click', evt)
  if (!container) return
  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  container.scrollTo({
    top: 0,
    behavior: prefersReduced ? 'auto' : 'smooth'
  })
}

onMounted(() => {
  if (typeof window === 'undefined') return
  container = props.target ? document.querySelector<HTMLElement>(props.target) : window
  container?.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  container?.removeEventListener('scroll', onScroll)
})
</script>

<style lang="scss" src="./back-top.scss" />
