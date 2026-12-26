import { computed, ref } from 'vue'

const zIndexCounter = ref(0)

export function useZIndex(base = 2000) {
  const currentZIndex = computed(() => base + zIndexCounter.value)

  const nextZIndex = () => {
    zIndexCounter.value += 1
    return base + zIndexCounter.value
  }

  return {
    currentZIndex,
    nextZIndex
  }
}
