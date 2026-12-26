<template>
  <div ref="rootRef" class="w-affix" :style="rootStyle">
    <div :class="{ 'is-fixed': fixed }" :style="affixStyle">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { affixEmits, affixProps } from './interface'

defineOptions({ name: 'WAffix' })
const props = defineProps(affixProps)
const emit = defineEmits(affixEmits)

const rootRef = ref<HTMLElement>()
const fixed = ref(false)
const width = ref(0)
const height = ref(0)

const rootStyle = computed(() =>
  fixed.value ? { width: `${width.value}px`, height: `${height.value}px` } : undefined
)

const affixStyle = computed(() => {
  if (!fixed.value) return undefined
  return {
    position: 'fixed' as const,
    zIndex: props.zIndex,
    width: `${width.value}px`,
    ...(props.position === 'bottom'
      ? { bottom: `${props.offsetBottom ?? 0}px` }
      : { top: `${props.offsetTop}px` })
  }
})

const update = () => {
  if (typeof window === 'undefined' || !rootRef.value) return
  const rect = rootRef.value.getBoundingClientRect()
  width.value = rect.width
  height.value = rect.height
  const nextFixed =
    props.position === 'bottom'
      ? rect.bottom > window.innerHeight - (props.offsetBottom ?? 0)
      : rect.top < props.offsetTop
  if (nextFixed !== fixed.value) {
    fixed.value = nextFixed
    emit('change', nextFixed)
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    update()
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
  }
})
</script>

<style lang="scss" src="./affix.scss" />
