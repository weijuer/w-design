<template>
  <aside class="vp-mobile-simulator" aria-label="移动端真机实时预览">
    <div class="vp-mobile-simulator__frame">
      <div class="vp-mobile-simulator__statusbar">
        <span>9:41</span>
        <span class="vp-mobile-simulator__island" />
        <button
          type="button"
          class="vp-mobile-simulator__mode-btn"
          :title="phoneDark ? '切换浅色' : '切换深色'"
          @click="phoneDark = !phoneDark"
        >
          {{ phoneDark ? '☀️' : '🌙' }}
        </button>
      </div>

      <iframe
        ref="iframeRef"
        class="vp-mobile-simulator__iframe"
        :src="initialIframeSrc"
        title="移动端真机实时预览"
        @load="syncToIframe"
      />
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, withBase } from 'vitepress'

const route = useRoute()
const iframeRef = ref<HTMLIFrameElement | null>(null)
const phoneDark = ref(false)
const primaryColor = ref('#4827ec')

const section = computed(() => {
  const path = route.path.replace(/\.html$/, '').replace(/\/$/, '')
  const seg = path.split('/').pop() || 'mobile'
  return seg === 'mobile' ? 'index' : seg
})

const initialIframeSrc = withBase('/mobile-preview/preview.html')

const syncToIframe = () => {
  const win = iframeRef.value?.contentWindow
  if (!win) return
  win.postMessage(
    {
      type: 'w-mobile-sim-sync',
      section: section.value,
      dark: phoneDark.value,
      primaryColor: primaryColor.value
    },
    '*'
  )
}

const onThemeChange = (event: Event) => {
  const detail = (event as CustomEvent<{ primaryColor?: string }>).detail
  if (detail?.primaryColor) {
    primaryColor.value = detail.primaryColor
  }
}

watch([section, phoneDark, primaryColor], () => {
  syncToIframe()
})

onMounted(() => {
  if (typeof document !== 'undefined') {
    const cssPrimary = getComputedStyle(document.documentElement)
      .getPropertyValue('--color-primary')
      .trim()
    if (cssPrimary) {
      primaryColor.value = cssPrimary
    }
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('w-theme-change', onThemeChange)
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('w-theme-change', onThemeChange)
  }
})
</script>

<style scoped>
.vp-mobile-simulator {
  display: none;
}

@media (min-width: 1240px) {
  .vp-mobile-simulator {
    display: block;
    position: fixed;
    top: 84px;
    right: 28px;
    width: 368px;
    z-index: 30;
  }
}

.vp-mobile-simulator__frame {
  width: 368px;
  height: min(680px, calc(100vh - 112px));
  display: flex;
  flex-direction: column;
  border-radius: 36px;
  border: 9px solid #1e293b;
  background: var(--w-fill-light, #f7f8fa);
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.22);
  overflow: hidden;
}

.vp-mobile-simulator__statusbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 18px 4px;
  font-size: 12px;
  font-weight: 600;
  background: var(--w-bg-color, #ffffff);
  color: var(--w-text-color, #111827);
  flex-shrink: 0;
}

.vp-mobile-simulator__island {
  width: 84px;
  height: 20px;
  border-radius: 999px;
  background: #0f172a;
}

.vp-mobile-simulator__mode-btn {
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 13px;
}

.vp-mobile-simulator__iframe {
  flex: 1;
  width: 100%;
  height: 100%;
  border: none;
  display: block;
  background: var(--w-fill-light, #f7f8fa);
}
</style>
