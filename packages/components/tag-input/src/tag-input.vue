<template>
  <div
    class="w-tag-input"
    :class="{ 'is-disabled': disabled, 'is-focused': isFocused }"
    @click="focusInput"
  >
    <w-chip
      v-for="(tag, idx) in modelValue"
      :key="`${tag}-${idx}`"
      :type="type"
      size="small"
      flat
      :closeable="!disabled"
      @close="removeTag(idx)"
    >
      {{ tag }}
    </w-chip>
    <input
      ref="inputRef"
      v-model="draft"
      type="text"
      class="w-tag-input__input"
      :placeholder="modelValue.length === 0 ? placeholder : ''"
      :disabled="disabled || isMaxReached"
      @focus="isFocused = true"
      @blur="onBlur"
      @keydown="onKeydown"
    />
    <button
      v-if="clearable && modelValue.length > 0 && !disabled"
      type="button"
      class="w-tag-input__clear"
      aria-label="清空标签"
      @click.stop="clearAll"
    >
      <w-icon name="close-outlined" size="small" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import WChip from '../../chip'
import WIcon from '../../icon'
import { tagInputEmits, tagInputProps } from './interface'

defineOptions({
  name: 'WTagInput'
})

const props = defineProps(tagInputProps)
const emit = defineEmits(tagInputEmits)

const inputRef = ref<HTMLInputElement | null>(null)
const draft = ref('')
const isFocused = ref(false)

const isMaxReached = computed(() => props.max !== undefined && props.modelValue.length >= props.max)

const focusInput = () => {
  if (!props.disabled) {
    inputRef.value?.focus()
  }
}

const commitDraft = () => {
  const val = draft.value.trim()
  if (!val || props.disabled || isMaxReached.value) {
    draft.value = ''
    return
  }
  if (!props.allowDuplicates && props.modelValue.includes(val)) {
    draft.value = ''
    return
  }
  const next = [...props.modelValue, val]
  draft.value = ''
  emit('update:modelValue', next)
  emit('change', next)
  emit('add', val)
}

const removeTag = (index: number) => {
  if (props.disabled) return
  const target = props.modelValue[index]
  const next = props.modelValue.filter((_, i) => i !== index)
  emit('update:modelValue', next)
  emit('change', next)
  emit('remove', target, index)
}

const clearAll = () => {
  if (props.disabled) return
  draft.value = ''
  emit('update:modelValue', [])
  emit('change', [])
}

const onBlur = () => {
  isFocused.value = false
  if (draft.value.trim()) {
    commitDraft()
  }
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.isComposing) return
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault()
    commitDraft()
  } else if (e.key === 'Backspace' && !draft.value && props.modelValue.length > 0) {
    removeTag(props.modelValue.length - 1)
  }
}
</script>

<style lang="scss" src="./tag-input.scss" />
