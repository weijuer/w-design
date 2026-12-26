<template>
  <Teleport to="body">
    <Transition name="wm-image-preview-fade">
      <div
        v-if="show"
        class="wm-image-preview"
        role="dialog"
        aria-modal="true"
        @click="onBackdropClick"
      >
        <div v-if="showIndex && images.length" class="wm-image-preview__index">
          {{ active + 1 }} / {{ images.length }}
        </div>
        <button
          v-if="closeable"
          type="button"
          class="wm-image-preview__close"
          aria-label="关闭预览"
          @click.stop="close"
        >
          ✕
        </button>
        <div class="wm-image-preview__stage" @click.stop>
          <button
            v-if="images.length > 1"
            type="button"
            class="wm-image-preview__nav is-prev"
            aria-label="上一张"
            @click="prev"
          >
            ‹
          </button>
          <img v-if="images[active]" :src="images[active]" alt="" class="wm-image-preview__img" />
          <button
            v-if="images.length > 1"
            type="button"
            class="wm-image-preview__nav is-next"
            aria-label="下一张"
            @click="next"
          >
            ›
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { wmImagePreviewEmits, wmImagePreviewProps } from './interface'

defineOptions({ name: 'WmImagePreview' })
const props = defineProps(wmImagePreviewProps)
const emit = defineEmits(wmImagePreviewEmits)

const active = ref(props.startPosition)

watch(
  () => props.show,
  val => {
    if (val) active.value = Math.max(0, Math.min(props.images.length - 1, props.startPosition))
  }
)

const prev = () => {
  if (!props.images.length) return
  active.value = (active.value - 1 + props.images.length) % props.images.length
  emit('change', active.value)
}

const next = () => {
  if (!props.images.length) return
  active.value = (active.value + 1) % props.images.length
  emit('change', active.value)
}

const close = () => {
  emit('update:show', false)
  emit('close')
}

const onBackdropClick = () => {
  close()
}
</script>

<style lang="scss" src="./image-preview.scss" />
