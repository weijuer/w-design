<template>
  <div class="w-prompt-input-wrap">
    <div v-if="suggestions.length" class="w-prompt-input__suggestions">
      <button
        v-for="item in suggestions"
        :key="item"
        type="button"
        class="w-prompt-input__chip"
        :disabled="disabled || loading"
        @click="applySuggestion(item)"
      >
        {{ item }}
      </button>
    </div>

    <div
      class="w-prompt-input"
      :class="{
        'is-glass': glass,
        'is-disabled': disabled,
        'is-dragover': isDragOver
      }"
      @dragover.prevent="onDragOver"
      @dragleave="isDragOver = false"
      @drop.prevent="onDrop"
    >
      <div v-if="$slots.header" class="w-prompt-input__header">
        <slot name="header" />
      </div>

      <div v-if="attachments.length" class="w-prompt-input__attachments">
        <div v-for="file in attachments" :key="file.id" class="w-prompt-input__attachment">
          <img
            v-if="file.url && file.type?.startsWith('image/')"
            :src="file.url"
            :alt="file.name"
            class="w-prompt-input__attachment-thumb"
          />
          <span v-else class="w-prompt-input__attachment-badge">FILE</span>
          <span class="w-prompt-input__attachment-name">{{ file.name }}</span>
          <button
            type="button"
            class="w-prompt-input__attachment-remove"
            :aria-label="`移除 ${file.name}`"
            @click="onRemoveAttachment(file)"
          >
            <w-icon name="close-outlined" />
          </button>
        </div>
      </div>

      <textarea
        ref="textareaRef"
        class="w-prompt-input__textarea"
        :style="{ '--w-prompt-max-rows': String(maxRows) }"
        :value="modelValue"
        :rows="rows"
        :maxlength="maxlength"
        :placeholder="placeholder"
        :disabled="disabled"
        @input="onInput"
        @keydown="onKeydown"
        @paste="onPaste"
      />

      <div class="w-prompt-input__toolbar">
        <div class="w-prompt-input__tools">
          <template v-if="allowAttachments">
            <input
              ref="fileInputRef"
              type="file"
              class="w-prompt-input__file-input"
              multiple
              :accept="accept"
              @change="onFileChange"
            />
            <button
              type="button"
              class="w-prompt-input__tool-btn"
              :disabled="disabled"
              aria-label="添加附件"
              @click="fileInputRef?.click()"
            >
              <span>+</span>
              <span>附件</span>
            </button>
          </template>

          <button
            v-if="allowWebSearch"
            type="button"
            class="w-prompt-input__tool-btn"
            :class="{ 'is-active': webSearch }"
            :aria-pressed="webSearch"
            :disabled="disabled"
            @click="emit('update:webSearch', !webSearch)"
          >
            <span>联网搜索</span>
          </button>

          <button
            v-if="allowDeepThink"
            type="button"
            class="w-prompt-input__tool-btn"
            :class="{ 'is-active': deepThink }"
            :aria-pressed="deepThink"
            :disabled="disabled"
            @click="emit('update:deepThink', !deepThink)"
          >
            <span>深度思考</span>
          </button>

          <select
            v-if="models.length"
            class="w-prompt-input__model-select"
            :value="activeModel"
            :disabled="disabled"
            aria-label="选择 AI 模型"
            @change="onModelChange"
          >
            <option v-for="m in models" :key="m.value" :value="m.value">
              {{ m.label }}{{ m.badge ? ` (${m.badge})` : '' }}
            </option>
          </select>

          <slot name="toolbar" />
        </div>

        <div class="w-prompt-input__right">
          <slot name="toolbar-right" />
          <span v-if="showCount" class="w-prompt-input__count">
            {{ modelValue.length }} / {{ maxlength }}
          </span>
          <button
            type="button"
            class="w-prompt-input__send"
            :class="{ 'is-loading': loading }"
            :disabled="disabled || (!loading && !canSubmit)"
            :aria-label="loading ? '停止生成' : '发送'"
            @click="onAction"
          >
            <w-icon :name="loading ? 'pause' : 'arrow-up'" />
          </button>
        </div>
      </div>

      <div v-if="isDragOver" class="w-prompt-input__drop-mask">释放鼠标即可添加附件</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import WIcon from '../../icon'
import { type PromptAttachment, promptInputEmits, promptInputProps } from './interface'

defineOptions({ name: 'WPromptInput' })
const props = defineProps(promptInputProps)
const emit = defineEmits(promptInputEmits)

const textareaRef = ref<HTMLTextAreaElement>()
const fileInputRef = ref<HTMLInputElement>()
const isDragOver = ref(false)

const activeModel = computed(() => props.model || props.models[0]?.value || '')
const canSubmit = computed(() => Boolean(props.modelValue.trim()) || props.attachments.length > 0)

const syncHeight = () => {
  const el = textareaRef.value
  if (!el) return
  el.style.height = 'auto'
  const maxPx = props.maxRows * 22 + 8
  el.style.height = `${Math.min(el.scrollHeight, maxPx)}px`
}

watch(
  () => props.modelValue,
  () => {
    void nextTick(syncHeight)
  }
)

const onInput = (e: Event) => {
  emit('update:modelValue', (e.target as HTMLTextAreaElement).value)
  syncHeight()
}

const onAction = () => {
  if (props.disabled) return
  if (props.loading) {
    emit('stop')
    return
  }
  const text = props.modelValue.trim()
  if (!text && props.attachments.length === 0) return
  emit('submit', text, {
    model: activeModel.value,
    attachments: props.attachments,
    webSearch: props.webSearch,
    deepThink: props.deepThink
  })
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault()
    onAction()
  }
}

const applySuggestion = (item: string) => {
  if (props.disabled || props.loading) return
  emit('update:modelValue', item)
}

const appendFiles = (fileList: FileList | null | undefined) => {
  if (!fileList || !fileList.length || !props.allowAttachments) return
  const added: PromptAttachment[] = Array.from(fileList).map((f, idx) => ({
    id: `${Date.now()}-${idx}-${f.name}`,
    name: f.name,
    size: f.size,
    type: f.type,
    url:
      typeof URL !== 'undefined' && f.type.startsWith('image/') ? URL.createObjectURL(f) : undefined
  }))
  const next = [...props.attachments, ...added]
  emit('update:attachments', next)
  emit('attach', added)
}

const onFileChange = (e: Event) => {
  const input = e.target as HTMLInputElement
  appendFiles(input.files)
  input.value = ''
}

const onDragOver = () => {
  if (props.allowAttachments && !props.disabled) {
    isDragOver.value = true
  }
}

const onDrop = (e: DragEvent) => {
  isDragOver.value = false
  if (props.disabled) return
  appendFiles(e.dataTransfer?.files)
}

const onPaste = (e: ClipboardEvent) => {
  if (props.allowAttachments && e.clipboardData?.files?.length) {
    appendFiles(e.clipboardData.files)
  }
}

const onRemoveAttachment = (item: PromptAttachment) => {
  const next = props.attachments.filter(f => f.id !== item.id)
  emit('update:attachments', next)
  emit('removeAttachment', item)
}

const onModelChange = (e: Event) => {
  emit('update:model', (e.target as HTMLSelectElement).value)
}
</script>

<style lang="scss" src="./prompt-input.scss" />
