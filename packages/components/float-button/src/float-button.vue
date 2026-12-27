<template>
  <Transition name="w-float-btn-fade">
    <button
      v-if="visible"
      type="button"
      class="w-float-button"
      :class="[
        `w-float-button--${type}`,
        `w-float-button--${shape}`,
        { 'is-glass': glass && type === 'default' }
      ]"
      :title="tooltip || undefined"
      :aria-label="tooltip || description || '浮动操作按钮'"
      @click="onClick"
    >
      <slot>
        <WIcon :name="backTop ? 'arrow-up' : icon" />
      </slot>
      <span v-if="description" class="w-float-button__desc">{{ description }}</span>
    </button>
  </Transition>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import WIcon from '../../icon'
import { floatButtonEmits, floatButtonProps } from './interface'

defineOptions({ name: 'WFloatButton' })
const props = defineProps(floatButtonProps)
const emit = defineEmits(floatButtonEmits)

const visible = ref(!props.backTop)

const onScroll = () => {
  if (!props.backTop || typeof window === 'undefined') return
  visible.value = window.scrollY >= props.visibilityHeight
}

const onClick = (evt: MouseEvent) => {
  if (props.backTop && typeof window !== 'undefined') {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }
  emit('click', evt)
}

onMounted(() => {
  if (props.backTop && typeof window !== 'undefined') {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
  }
})

onBeforeUnmount(() => {
  if (props.backTop && typeof window !== 'undefined') {
    window.removeEventListener('scroll', onScroll)
  }
})
</script>

<style lang="scss" src="./float-button.scss" />
