<template>
  <div class="w-filter-bar" :class="{ 'is-glass': glass }">
    <div v-for="group in groups" :key="group.key" class="w-filter-bar__group">
      <span class="w-filter-bar__label">{{ group.label }}</span>
      <div class="w-filter-bar__options" role="group" :aria-label="group.label">
        <button
          v-for="opt in group.options"
          :key="opt.value"
          type="button"
          class="w-filter-bar__chip"
          :class="{ 'is-active': isSelected(group.key, opt.value) }"
          :aria-pressed="isSelected(group.key, opt.value)"
          @click="toggleOption(group.key, opt.value)"
        >
          <span>{{ opt.label }}</span>
          <span v-if="opt.count !== undefined" class="w-filter-bar__count">{{ opt.count }}</span>
        </button>
      </div>
    </div>

    <div v-if="hasActive && showReset" class="w-filter-bar__footer">
      <div class="w-filter-bar__summary">
        已启用
        <strong>{{ activeCount }}</strong>
        项筛选
      </div>
      <button type="button" class="w-filter-bar__reset" @click="onReset">重置全部</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { filterBarEmits, filterBarProps } from './interface'

defineOptions({ name: 'WFilterBar' })
const props = defineProps(filterBarProps)
const emit = defineEmits(filterBarEmits)

const isSelected = (groupKey: string, val: string) =>
  (props.modelValue[groupKey] ?? []).includes(val)

const activeCount = computed(() =>
  Object.values(props.modelValue).reduce((sum, list) => sum + (list?.length ?? 0), 0)
)

const hasActive = computed(() => activeCount.value > 0)

const toggleOption = (groupKey: string, val: string) => {
  const current = props.modelValue[groupKey] ?? []
  const nextGroup = current.includes(val) ? current.filter(v => v !== val) : [...current, val]
  const next = { ...props.modelValue, [groupKey]: nextGroup }
  emit('update:modelValue', next)
  emit('change', next)
}

const onReset = () => {
  emit('update:modelValue', {})
  emit('change', {})
  emit('reset')
}
</script>

<style lang="scss" src="./filter-bar.scss" />
