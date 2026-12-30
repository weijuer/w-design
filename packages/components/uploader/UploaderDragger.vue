<template>
  <div
    class="w-uploader-dragger"
    :class="{ dragging, 'is-glass': glass }"
    @dragenter="onDragenter"
    @dragleave="onDragleave"
    @dragover="onDragover"
    @drop="onDrop"
    @click="onClick"
  >
    <div class="w-uploader-dragger-icon">
      <w-icon name="upload" />
    </div>
    <div class="w-uploader-dragger-describe">
      <span>{{ describe }}</span>
    </div>
    <div class="w-uploader-dragger-hint">{{ hint }}</div>
  </div>
</template>

<script>
export default {
  name: 'WUploaderDragger'
}
</script>

<script setup>
import { ref } from 'vue'
import WIcon from '../icon'

defineProps({
  describe: {
    type: String,
    default: 'Drop file here or click to upload'
  },
  hint: String,
  glass: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['handle-files', 'on-click'])

const dragging = ref(false)

function onDragenter(e) {
  dragging.value = true
  e.stopPropagation()
  e.preventDefault()
}

function onDragleave(e) {
  dragging.value = false
  e.stopPropagation()
  e.preventDefault()
}

function onDragover(e) {
  e.stopPropagation()
  e.preventDefault()
}

function onDrop(e) {
  dragging.value = false
  e.stopPropagation()
  e.preventDefault()
  const files = e.dataTransfer.files
  emit('handle-files', files)
}

function onClick() {
  emit('on-click')
}
</script>

<style lang="scss" scoped>
@use '../_common/glass' as *;

.w-uploader-dragger {
  position: relative;
  padding: 24px 12px;
  width: 100%;
  height: 100%;
  text-align: center;
  background: var(--w-fill-light, #fafafa);
  box-sizing: border-box;
  border: 1px dashed var(--w-border-color, #d9d9d9);
  border-radius: var(--w-radius-large, 14px);
  cursor: pointer;
  transition: border-color 0.3s;

  &.is-glass {
    @include liquid-glass();
    border-style: dashed;
    border-color: var(--w-border-color, #e2e8f0);
  }

  &:hover {
    border-color: var(--color-primary, #4827ec);
  }

  .w-uploader-dragger-icon {
    margin-bottom: 20px;
    font-size: 40px;
    color: #1890ff;
  }
}
</style>
