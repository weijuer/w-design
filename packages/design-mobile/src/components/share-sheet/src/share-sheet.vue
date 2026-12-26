<template>
  <wm-popup
    :show="show"
    position="bottom"
    round
    :glass="glass"
    @update:show="emit('update:show', $event)"
  >
    <div class="wm-share-sheet">
      <div class="wm-share-sheet__header">
        <h2 v-if="title" class="wm-share-sheet__title">{{ title }}</h2>
        <p v-if="description" class="wm-share-sheet__description">{{ description }}</p>
      </div>
      <div class="wm-share-sheet__options">
        <button
          v-for="(opt, idx) in options"
          :key="idx"
          type="button"
          class="wm-share-sheet__option"
          @click="onSelect(opt, idx)"
        >
          <span class="wm-share-sheet__icon-box">
            <wm-icon :name="opt.icon || 'share'" />
          </span>
          <span class="wm-share-sheet__name">{{ opt.name }}</span>
        </button>
      </div>
      <button v-if="cancelText" type="button" class="wm-share-sheet__cancel" @click="onCancel">
        {{ cancelText }}
      </button>
    </div>
  </wm-popup>
</template>

<script setup lang="ts">
import WmIcon from '../../icon'
import WmPopup from '../../popup'
import { type ShareSheetOption, wmShareSheetEmits, wmShareSheetProps } from './interface'

defineOptions({ name: 'WmShareSheet' })
defineProps(wmShareSheetProps)
const emit = defineEmits(wmShareSheetEmits)

const onSelect = (opt: ShareSheetOption, idx: number) => {
  emit('select', opt, idx)
  emit('update:show', false)
}

const onCancel = () => {
  emit('update:show', false)
  emit('cancel')
}
</script>

<style lang="scss" src="./share-sheet.scss" />
