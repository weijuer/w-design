<template>
  <div class="w-snippet" :class="[`w-snippet--${type}`, `w-snippet--${variant}`]">
    <pre
      class="w-snippet__pre"
    ><span v-if="!hideSymbol && symbol" class="w-snippet__symbol" aria-hidden="true">{{ symbol }}</span><code ref="codeRef" class="w-snippet__code"><slot>{{ code }}</slot></code></pre>
    <button
      v-if="!hideCopyButton"
      type="button"
      class="w-snippet__copy"
      :aria-label="copied ? '已复制' : '复制命令'"
      @click="onCopy"
    >
      <w-icon v-if="copied" name="check-outlined" size="small" />
      <svg
        v-else
        viewBox="0 0 16 16"
        width="14"
        height="14"
        fill="none"
        stroke="currentColor"
        stroke-width="1.4"
        aria-hidden="true"
      >
        <rect x="5" y="5" width="8" height="9" rx="1.5" />
        <path d="M3 11V3.5A1.5 1.5 0 0 1 4.5 2H11" />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import WIcon from '../../icon'
import { snippetEmits, snippetProps } from './interface'

defineOptions({
  name: 'WSnippet'
})

const props = defineProps(snippetProps)
const emit = defineEmits(snippetEmits)

const codeRef = ref<HTMLElement | null>(null)
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const onCopy = async () => {
  const text = props.code || codeRef.value?.textContent || ''
  if (!text) return
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
    }
  } catch {
    // Fallback ignored in restricted contexts
  }
  copied.value = true
  emit('copy', text)
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    copied.value = false
  }, 1800)
}

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<style lang="scss" src="./snippet.scss" />
