<template>
  <div class="w-mentions" :class="{ 'is-disabled': disabled }">
    <textarea
      ref="textareaRef"
      class="w-mentions__input"
      :value="modelValue"
      :rows="rows"
      :placeholder="placeholder"
      :disabled="disabled"
      @input="onInput"
      @keydown="onKeydown"
    />
    <ul
      v-if="open && filteredOptions.length"
      class="w-mentions__dropdown"
      :class="{ 'is-glass': glass }"
      role="listbox"
    >
      <li
        v-for="(opt, idx) in filteredOptions"
        :key="opt.value"
        class="w-mentions__option"
        :class="{ 'is-active': idx === activeIdx, 'is-disabled': opt.disabled }"
        role="option"
        :aria-selected="idx === activeIdx"
        @mousedown.prevent="selectOption(opt)"
      >
        {{ opt.label }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { type MentionOption, mentionsEmits, mentionsProps } from './interface'

defineOptions({ name: 'WMentions' })
const props = defineProps(mentionsProps)
const emit = defineEmits(mentionsEmits)

const textareaRef = ref<HTMLTextAreaElement>()
const open = ref(false)
const query = ref('')
const activeIdx = ref(0)

const filteredOptions = computed(() => {
  const q = query.value.toLowerCase()
  return q ? props.options.filter(o => o.label.toLowerCase().includes(q)) : props.options
})

const onInput = (e: Event) => {
  const el = e.target as HTMLTextAreaElement
  const val = el.value
  emit('update:modelValue', val)

  const cursor = el.selectionStart ?? val.length
  const before = val.slice(0, cursor)
  const triggerIdx = before.lastIndexOf(props.prefix)
  if (triggerIdx !== -1 && !before.slice(triggerIdx).includes(' ')) {
    query.value = before.slice(triggerIdx + props.prefix.length)
    open.value = true
    activeIdx.value = 0
  } else {
    open.value = false
  }
}

const selectOption = (opt: MentionOption) => {
  if (opt.disabled) return
  const val = props.modelValue
  const cursor = textareaRef.value?.selectionStart ?? val.length
  const before = val.slice(0, cursor)
  const after = val.slice(cursor)
  const triggerIdx = before.lastIndexOf(props.prefix)
  const nextVal =
    triggerIdx !== -1
      ? `${before.slice(0, triggerIdx)}${props.prefix}${opt.value} ${after}`
      : `${val}${props.prefix}${opt.value} `

  emit('update:modelValue', nextVal)
  emit('select', opt)
  open.value = false
}

const onKeydown = (e: KeyboardEvent) => {
  if (!open.value || !filteredOptions.value.length) return
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIdx.value = (activeIdx.value + 1) % filteredOptions.value.length
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIdx.value =
      (activeIdx.value - 1 + filteredOptions.value.length) % filteredOptions.value.length
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const current = filteredOptions.value[activeIdx.value]
    if (current) selectOption(current)
  } else if (e.key === 'Escape') {
    open.value = false
  }
}
</script>

<style lang="scss" src="./mentions.scss" />
