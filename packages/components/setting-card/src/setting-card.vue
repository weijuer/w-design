<template>
  <div class="w-setting-card" :class="{ 'is-glass': glass, 'is-disabled': disabled }">
    <div class="w-setting-card__left">
      <div v-if="icon" class="w-setting-card__icon" aria-hidden="true">
        <w-icon :name="icon" />
      </div>
      <div class="w-setting-card__meta">
        <div class="w-setting-card__title-row">
          <span class="w-setting-card__title">{{ title }}</span>
          <span v-if="badge" class="w-setting-card__badge">{{ badge }}</span>
        </div>
        <p v-if="description" class="w-setting-card__desc">{{ description }}</p>
      </div>
    </div>

    <div class="w-setting-card__right">
      <slot name="control">
        <w-switch
          v-if="switchable"
          :model-value="modelValue"
          :disabled="disabled"
          @update:model-value="onToggle"
        />
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import WIcon from '../../icon'
import WSwitch from '../../switch'
import { settingCardEmits, settingCardProps } from './interface'

defineOptions({ name: 'WSettingCard' })
defineProps(settingCardProps)
const emit = defineEmits(settingCardEmits)

const onToggle = (val: boolean) => {
  emit('update:modelValue', val)
  emit('change', val)
}
</script>

<style lang="scss" src="./setting-card.scss" />
