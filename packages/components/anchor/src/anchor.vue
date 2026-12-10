<template>
  <nav ref="anchorRef" class="w-anchor" :class="{ 'is-affix': affix }" aria-label="锚点导航">
    <ul class="w-anchor__list">
      <li v-for="item in items" :key="item.key" class="w-anchor__item">
        <a
          :href="item.href"
          class="w-anchor__link"
          :class="{ 'is-active': activeKey === item.key }"
          @click.prevent="onSelect(item)"
        >
          {{ item.title }}
        </a>
        <ul v-if="item.children?.length" class="w-anchor__sublist">
          <li v-for="sub in item.children" :key="sub.key" class="w-anchor__item">
            <a
              :href="sub.href"
              class="w-anchor__link"
              :class="{ 'is-active': activeKey === sub.key }"
              @click.prevent="onSelect(sub)"
            >
              {{ sub.title }}
            </a>
          </li>
        </ul>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { type AnchorItem, anchorEmits, anchorProps } from './interface'

defineOptions({
  name: 'WAnchor'
})

const props = defineProps(anchorProps)
const emit = defineEmits(anchorEmits)

const anchorRef = ref<HTMLElement | null>(null)
const activeKey = ref(props.modelValue || props.items[0]?.key || '')

watch(
  () => props.modelValue,
  val => {
    if (val) activeKey.value = val
  }
)

const findTarget = (href: string): Element | null => {
  if (typeof document === 'undefined' || !href) return null
  const root = anchorRef.value?.getRootNode?.() as ParentNode | undefined
  try {
    return root?.querySelector?.(href) ?? document.querySelector(href)
  } catch {
    return null
  }
}

const onSelect = (item: AnchorItem) => {
  activeKey.value = item.key
  emit('update:modelValue', item.key)
  emit('change', item.key)

  const targetEl = findTarget(item.href)
  if (targetEl && typeof window !== 'undefined') {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    targetEl.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start'
    })
  }
}

const flatItems = (list: AnchorItem[]): AnchorItem[] => {
  const res: AnchorItem[] = []
  for (const item of list) {
    res.push(item)
    if (item.children?.length) {
      res.push(...flatItems(item.children))
    }
  }
  return res
}

const onScroll = () => {
  if (typeof window === 'undefined') return
  const all = flatItems(props.items)
  let current = ''
  for (const item of all) {
    const el = findTarget(item.href)
    if (el) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= props.offsetTop + 20) {
        current = item.key
      }
    }
  }
  if (current && current !== activeKey.value) {
    activeKey.value = current
    emit('update:modelValue', current)
    emit('change', current)
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', onScroll, { passive: true })
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', onScroll)
  }
})
</script>

<style lang="scss" src="./anchor.scss" />
