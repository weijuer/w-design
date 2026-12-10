<template>
  <div
    class="w-carousel"
    :style="{ height: typeof height === 'number' ? `${height}px` : height }"
    role="region"
    aria-roledescription="carousel"
    @mouseenter="pauseAutoplay"
    @mouseleave="startAutoplay"
  >
    <div class="w-carousel__track" :style="{ transform: `translateX(-${activeIndex * 100}%)` }">
      <div v-for="(item, idx) in items" :key="idx" class="w-carousel__slide">
        <slot name="item" :item="item" :index="idx">
          <div class="w-carousel__card">
            <img
              v-if="item.image"
              :src="item.image"
              :alt="item.title || ''"
              class="w-carousel__img"
            />
            <div class="w-carousel__caption">
              <div v-if="item.title" class="w-carousel__title">{{ item.title }}</div>
              <div v-if="item.description" class="w-carousel__desc">{{ item.description }}</div>
            </div>
          </div>
        </slot>
      </div>
    </div>

    <button
      v-if="arrows && items.length > 1"
      type="button"
      class="w-carousel__arrow is-prev"
      aria-label="上一张"
      @click="prev"
    >
      ‹
    </button>
    <button
      v-if="arrows && items.length > 1"
      type="button"
      class="w-carousel__arrow is-next"
      aria-label="下一张"
      @click="next"
    >
      ›
    </button>

    <div v-if="dots && items.length > 1" class="w-carousel__dots">
      <button
        v-for="(_, idx) in items"
        :key="idx"
        type="button"
        class="w-carousel__dot"
        :class="{ 'is-active': idx === activeIndex }"
        :aria-label="`切换到第 ${idx + 1} 张`"
        @click="goTo(idx)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { carouselEmits, carouselProps } from './interface'

defineOptions({
  name: 'WCarousel'
})

const props = defineProps(carouselProps)
const emit = defineEmits(carouselEmits)

const activeIndex = ref(props.modelValue)
let timer: ReturnType<typeof setInterval> | undefined

watch(
  () => props.modelValue,
  val => {
    activeIndex.value = val
  }
)

const goTo = (index: number) => {
  const total = props.items.length
  if (total === 0) return
  const nextIdx = ((index % total) + total) % total
  activeIndex.value = nextIdx
  emit('update:modelValue', nextIdx)
  emit('change', nextIdx)
}

const prev = () => goTo(activeIndex.value - 1)
const next = () => goTo(activeIndex.value + 1)

const pauseAutoplay = () => {
  if (timer) {
    clearInterval(timer)
    timer = undefined
  }
}

const startAutoplay = () => {
  pauseAutoplay()
  if (props.autoplay && props.items.length > 1) {
    timer = setInterval(next, props.interval)
  }
}

watch(() => [props.autoplay, props.interval, props.items.length], startAutoplay)

onMounted(startAutoplay)
onBeforeUnmount(pauseAutoplay)
</script>

<style lang="scss" src="./carousel.scss" />
