<template>
  <div class="wm-uploader">
    <div v-for="(item, idx) in modelValue" :key="idx" class="wm-uploader__preview">
      <img v-if="item.url" :src="item.url" :alt="item.name || 'preview'" class="wm-uploader__img" />
      <span v-else class="wm-uploader__name">{{ item.name || '文件' }}</span>
      <button
        v-if="!disabled"
        type="button"
        class="wm-uploader__delete"
        aria-label="删除文件"
        @click="onRemove(idx)"
      >
        ×
      </button>
    </div>
    <label
      v-if="modelValue.length < maxCount"
      class="wm-uploader__upload"
      :class="{ 'is-disabled': disabled }"
    >
      <input
        type="file"
        class="wm-uploader__input"
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        @change="onFileChange"
      />
      <wm-icon name="plus" class="wm-uploader__icon" />
    </label>
  </div>
</template>

<script setup lang="ts">
import WmIcon from '../../icon'
import { type MobileUploaderFile, wmUploaderEmits, wmUploaderProps } from './interface'

defineOptions({ name: 'WmUploader' })
const props = defineProps(wmUploaderProps)
const emit = defineEmits(wmUploaderEmits)

const onFileChange = (e: Event) => {
  const input = e.target as HTMLInputElement
  const files = Array.from(input.files ?? [])
  if (!files.length) return
  const added: MobileUploaderFile[] = files
    .slice(0, props.maxCount - props.modelValue.length)
    .map(file => ({
      file,
      name: file.name,
      url: typeof URL !== 'undefined' ? URL.createObjectURL(file) : undefined
    }))
  emit('update:modelValue', [...props.modelValue, ...added])
  input.value = ''
}

const onRemove = (idx: number) => {
  const next = [...props.modelValue]
  const [removed] = next.splice(idx, 1)
  emit('update:modelValue', next)
  if (removed) emit('delete', removed, idx)
}
</script>

<style lang="scss" src="./uploader.scss" />
