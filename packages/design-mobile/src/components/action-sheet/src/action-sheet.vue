<template>
  <wm-popup
    :show="show"
    position="bottom"
    round
    :glass="glass"
    @update:show="emit('update:show', $event)"
  >
    <div class="wm-action-sheet">
      <div v-if="description" class="wm-action-sheet__description">{{ description }}</div>
      <div class="wm-action-sheet__content">
        <button
          v-for="(item, idx) in actions"
          :key="idx"
          type="button"
          class="wm-action-sheet__item"
          :class="{ 'is-disabled': item.disabled }"
          :style="item.color ? { color: item.color } : undefined"
          :disabled="item.disabled"
          @click="onSelect(item, idx)"
        >
          <span class="wm-action-sheet__name">{{ item.name }}</span>
          <span v-if="item.subname" class="wm-action-sheet__subname">{{ item.subname }}</span>
        </button>
      </div>
      <template v-if="cancelText">
        <div class="wm-action-sheet__gap" />
        <button type="button" class="wm-action-sheet__cancel" @click="onCancel">
          {{ cancelText }}
        </button>
      </template>
    </div>
  </wm-popup>
</template>

<script setup lang="ts">
import WmPopup from '../../popup'
import { type ActionSheetAction, wmActionSheetEmits, wmActionSheetProps } from './interface'

defineOptions({ name: 'WmActionSheet' })
const props = defineProps(wmActionSheetProps)
const emit = defineEmits(wmActionSheetEmits)

const onSelect = (item: ActionSheetAction, idx: number) => {
  if (item.disabled) return
  emit('select', item, idx)
  if (props.closeOnClickAction) {
    emit('update:show', false)
  }
}

const onCancel = () => {
  emit('update:show', false)
  emit('cancel')
}
</script>

<style lang="scss" src="./action-sheet.scss" />
