<template>
  <Transition name="wm-fade">
    <button
      v-show="visible"
      type="button"
      class="wm-back-top"
      :class="{ 'is-glass': glass }"
      :style="{ right: `${right}px`, bottom: `calc(${bottom}px + var(--wm-safe-bottom, 0px))` }"
      aria-label="返回顶部"
      @click="onClick"
    >
      <slot>
        <wm-icon name="arrow-up-outlined" />
      </slot>
    </button>
  </Transition>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import WmIcon from '../../icon'
import { wmBackTopEmits, wmBackTopProps } from './interface'

defineOptions({ name: 'WmBackTop' })
const props = defineProps(wmBackTopProps)
const emit = defineEmits(wmBackTopEmits)
const visible = ref(false)

const onScroll = () => {
  if (typeof window === 'undefined') return
  visible.value = window.scrollY >= props.visibilityHeight
}

const onClick = (evt: MouseEvent) => {
  emit('click', evt)
  if (typeof window === 'undefined') return
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', onScroll)
  }
})
</script>

<style lang="scss" src="./back-top.scss" />
