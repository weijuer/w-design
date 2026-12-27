<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { codeToHtml } from 'shiki'
import { basicSetup } from 'codemirror'
import { Compartment, EditorState } from '@codemirror/state'
import { EditorView, keymap } from '@codemirror/view'
import { vue as vueLang } from '@codemirror/lang-vue'
import { oneDark } from '@codemirror/theme-one-dark'

const props = defineProps<{
  code: string
  lang?: string
  editable?: boolean
}>()

const emit = defineEmits<{
  'update:code': [value: string]
}>()

const highlighted = ref('')
const copied = ref(false)
const copyFailed = ref(false)
const editorContainer = ref<HTMLElement>()
const lang = computed(() => props.lang ?? 'vue')

let copyTimer: number | undefined
let editorView: EditorView | undefined
let themeObserver: MutationObserver | undefined
const themeCompartment = new Compartment()

const lightTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: 'transparent',
      color: 'var(--vp-c-text-1)'
    },
    '.cm-gutters': {
      backgroundColor: 'transparent',
      color: 'var(--vp-c-text-3)',
      borderRight: '1px solid color-mix(in srgb, var(--vp-c-divider) 65%, transparent)'
    },
    '.cm-activeLine': {
      backgroundColor: 'color-mix(in srgb, var(--vp-c-brand-1) 6%, transparent)'
    },
    '.cm-activeLineGutter': {
      backgroundColor: 'transparent',
      color: 'var(--vp-c-text-1)'
    }
  },
  { dark: false }
)

const darkThemeExtension = [
  oneDark,
  EditorView.theme(
    {
      '&': {
        backgroundColor: 'transparent'
      },
      '.cm-gutters': {
        backgroundColor: 'transparent',
        borderRight: '1px solid color-mix(in srgb, var(--vp-c-divider) 65%, transparent)'
      }
    },
    { dark: true }
  )
]

function isDarkMode() {
  return typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
}

function getThemeExtension() {
  return isDarkMode() ? darkThemeExtension : lightTheme
}

onMounted(() => {
  if (props.editable) {
    initCodeMirror()
  } else {
    void highlightStatic()
  }
})

watch(
  () => props.code,
  nextCode => {
    if (props.editable) {
      if (!editorView) return
      const current = editorView.state.doc.toString()
      if (nextCode !== current) {
        editorView.dispatch({
          changes: { from: 0, to: current.length, insert: nextCode }
        })
      }
    } else {
      void highlightStatic()
    }
  }
)

function initCodeMirror() {
  if (!editorContainer.value) return

  const tabIndent = keymap.of([
    {
      key: 'Tab',
      run(view) {
        const { from, to } = view.state.selection.main
        view.dispatch({
          changes: { from, to, insert: '  ' },
          selection: { anchor: from + 2 }
        })
        return true
      }
    }
  ])

  editorView = new EditorView({
    state: EditorState.create({
      doc: props.code,
      extensions: [
        basicSetup,
        tabIndent,
        vueLang(),
        EditorView.lineWrapping,
        themeCompartment.of(getThemeExtension()),
        EditorView.updateListener.of(update => {
          if (update.docChanged) {
            emit('update:code', update.state.doc.toString())
          }
        })
      ]
    }),
    parent: editorContainer.value
  })

  themeObserver = new MutationObserver(() => {
    editorView?.dispatch({
      effects: themeCompartment.reconfigure(getThemeExtension())
    })
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })
}

async function highlightStatic() {
  highlighted.value = await codeToHtml(props.code, {
    lang: lang.value,
    themes: {
      light: 'github-light',
      dark: 'github-dark'
    }
  })
}

async function copyCode() {
  try {
    await writeClipboard(props.code)
    copied.value = true
    copyFailed.value = false
  } catch {
    copied.value = false
    copyFailed.value = true
  }

  window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copied.value = false
    copyFailed.value = false
  }, 1600)
}

async function writeClipboard(value: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }

  const el = document.createElement('textarea')
  el.value = value
  el.setAttribute('readonly', '')
  el.style.position = 'fixed'
  el.style.inset = '0 auto auto 0'
  el.style.opacity = '0'
  document.body.appendChild(el)
  el.select()

  try {
    if (!document.execCommand('copy')) {
      throw new Error('copy command failed')
    }
  } finally {
    el.remove()
  }
}

onBeforeUnmount(() => {
  window.clearTimeout(copyTimer)
  themeObserver?.disconnect()
  editorView?.destroy()
})
</script>

<template>
  <div class="vp-vue-preview-code">
    <div class="vp-vue-preview-code__bar">
      <span class="vp-vue-preview-code__lang">{{ lang }}</span>
      <button type="button" class="vp-vue-preview__button" @click="copyCode">
        {{ copied ? '已复制' : copyFailed ? '复制失败' : '复制代码' }}
      </button>
    </div>

    <div v-if="editable" ref="editorContainer" class="vp-vue-preview-code__cm" />
    <div v-else class="vp-vue-preview-code__editor">
      <div v-if="highlighted" class="vp-vue-preview-code__content" v-html="highlighted" />
      <pre v-else class="vp-vue-preview-code__fallback"><code>{{ code }}</code></pre>
    </div>
  </div>
</template>
