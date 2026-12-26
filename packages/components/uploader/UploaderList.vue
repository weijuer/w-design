<template>
  <transition-group tag="ul" class="w-uploader-list" name="w-list">
    <li :class="['w-uploader-item', file.status]" v-for="file in files" :key="file.uid">
      <div class="w-uploader-status">
        <w-icon v-if="file.status === 'pending'" class="w-icon-loading" name="loading" />
        <w-icon v-else-if="file.status === 'success'" name="file" />
        <w-icon v-else name="file" />
      </div>
      <div class="w-uploader-main">
        <a
          :href="file.url"
          :download="file.name"
          target="_blank"
          class="w-uploader-file"
          @click="onFileClick(file)"
        >
          <span class="w-uploader-file-name" :title="file.name">{{ file.name }}</span>
          <span class="w-uploader-file-size">({{ getFileSize(file.size) }})</span>
        </a>
        <w-progress v-if="file.status === 'pending'" :percent="file.percent" />
      </div>

      <w-button class="w-uploader-delete" circle plain icon="delete" @click="onDelete(file)" />
    </li>
  </transition-group>
</template>

<script>
export default {
  name: 'WUploaderList'
}
</script>

<script setup>
import WButton from '../button'
import WIcon from '../icon'
import WProgress from '../progress'

defineProps({
  files: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['file-click', 'on-delete'])

function onFileClick(file) {
  emit('file-click', file)
}

function onDelete(file) {
  emit('on-delete', file)
}

function getFileSize(size) {
  if (typeof size === 'string') {
    return size
  }

  const unit = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
  let i = 0
  while (size >= 1024) {
    size /= 1024
    i++
  }
  return size.toFixed(2) + unit[i]
}
</script>

<style lang="scss" scoped>
.w-uploader-list {
  margin: 0;
  padding: 0;
  display: block;
  overflow: hidden;
  list-style: none;

  .w-uploader-item {
    margin-top: 8px;
    display: flex;
    align-items: center;
    color: #7f7f7f;
    border-radius: 2px;

    .w-uploader-status {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
    }

    .w-uploader-main {
      flex: 1;

      .w-uploader-file {
        display: block;
        font-size: 12px;
        cursor: pointer;
        text-decoration: none;
        color: #7f7f7f;

        &:hover {
          color: #1890ff;
        }
      }

      .w-progress {
        margin-top: 4px;
      }
    }

    .w-uploader-delete {
      &:hover {
        color: #f00;
      }
    }

    &.failure {
      color: #f00;

      .w-uploader-file,
      .w-uploader-status,
      .w-uploader-delete {
        color: #f00;

        &:hover {
          color: #f00;
        }
      }
    }
  }
}

.w-icon-loading {
  animation: w-uploader-spin 2.5s linear infinite;
}

@keyframes w-uploader-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
