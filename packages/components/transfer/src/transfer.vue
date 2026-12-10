<template>
  <div class="w-transfer">
    <div class="w-transfer__panel">
      <header class="w-transfer__header">
        <w-checkbox
          type="primary"
          :model-value="leftAllChecked"
          :indeterminate="leftIndeterminate"
          :disabled="leftEnabledKeys.length === 0"
          @update:model-value="toggleAll('left', $event)"
        >
          {{ titles[0] }}
        </w-checkbox>
        <span class="w-transfer__count">{{ leftChecked.length }} / {{ leftItems.length }}</span>
      </header>
      <div v-if="filterable" class="w-transfer__search">
        <input
          v-model="leftQuery"
          type="text"
          class="w-transfer__search-input"
          :placeholder="filterPlaceholder"
        />
      </div>
      <ul class="w-transfer__list">
        <li v-for="item in filteredLeftItems" :key="item.key" class="w-transfer__item">
          <w-checkbox
            type="primary"
            :model-value="leftChecked.includes(item.key)"
            :disabled="Boolean(item.disabled)"
            @update:model-value="toggleItem('left', item.key, $event)"
          >
            {{ item.label }}
          </w-checkbox>
        </li>
        <li v-if="filteredLeftItems.length === 0" class="w-transfer__empty">暂无数据</li>
      </ul>
    </div>

    <div class="w-transfer__actions">
      <w-button
        type="primary"
        size="small"
        :disabled="leftChecked.length === 0"
        aria-label="Move to right"
        @click="moveToRight"
      >
        &gt;
      </w-button>
      <w-button
        type="primary"
        size="small"
        :disabled="rightChecked.length === 0"
        aria-label="Move to left"
        @click="moveToLeft"
      >
        &lt;
      </w-button>
    </div>

    <div class="w-transfer__panel">
      <header class="w-transfer__header">
        <w-checkbox
          type="primary"
          :model-value="rightAllChecked"
          :indeterminate="rightIndeterminate"
          :disabled="rightEnabledKeys.length === 0"
          @update:model-value="toggleAll('right', $event)"
        >
          {{ titles[1] }}
        </w-checkbox>
        <span class="w-transfer__count">{{ rightChecked.length }} / {{ rightItems.length }}</span>
      </header>
      <div v-if="filterable" class="w-transfer__search">
        <input
          v-model="rightQuery"
          type="text"
          class="w-transfer__search-input"
          :placeholder="filterPlaceholder"
        />
      </div>
      <ul class="w-transfer__list">
        <li v-for="item in filteredRightItems" :key="item.key" class="w-transfer__item">
          <w-checkbox
            type="primary"
            :model-value="rightChecked.includes(item.key)"
            :disabled="Boolean(item.disabled)"
            @update:model-value="toggleItem('right', item.key, $event)"
          >
            {{ item.label }}
          </w-checkbox>
        </li>
        <li v-if="filteredRightItems.length === 0" class="w-transfer__empty">暂无数据</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import WButton from '../../button'
import WCheckbox from '../../checkbox'
import { transferEmits, transferProps } from './interface'

defineOptions({
  name: 'WTransfer'
})

const props = defineProps(transferProps)
const emit = defineEmits(transferEmits)

const leftChecked = ref<Array<string | number>>([])
const rightChecked = ref<Array<string | number>>([])
const leftQuery = ref('')
const rightQuery = ref('')

const leftItems = computed(() => props.data.filter(item => !props.modelValue.includes(item.key)))
const rightItems = computed(() => props.data.filter(item => props.modelValue.includes(item.key)))

const filteredLeftItems = computed(() => {
  const q = leftQuery.value.trim().toLowerCase()
  return q ? leftItems.value.filter(i => i.label.toLowerCase().includes(q)) : leftItems.value
})
const filteredRightItems = computed(() => {
  const q = rightQuery.value.trim().toLowerCase()
  return q ? rightItems.value.filter(i => i.label.toLowerCase().includes(q)) : rightItems.value
})

const leftEnabledKeys = computed(() =>
  filteredLeftItems.value.filter(i => !i.disabled).map(i => i.key)
)
const rightEnabledKeys = computed(() =>
  filteredRightItems.value.filter(i => !i.disabled).map(i => i.key)
)

const leftAllChecked = computed(
  () =>
    leftEnabledKeys.value.length > 0 &&
    leftEnabledKeys.value.every(k => leftChecked.value.includes(k))
)
const leftIndeterminate = computed(() => leftChecked.value.length > 0 && !leftAllChecked.value)

const rightAllChecked = computed(
  () =>
    rightEnabledKeys.value.length > 0 &&
    rightEnabledKeys.value.every(k => rightChecked.value.includes(k))
)
const rightIndeterminate = computed(() => rightChecked.value.length > 0 && !rightAllChecked.value)

const toggleAll = (side: 'left' | 'right', checked: boolean) => {
  const keys = side === 'left' ? leftEnabledKeys.value : rightEnabledKeys.value
  if (side === 'left') {
    leftChecked.value = checked ? [...keys] : []
  } else {
    rightChecked.value = checked ? [...keys] : []
  }
}

const toggleItem = (side: 'left' | 'right', key: string | number, checked: boolean) => {
  const target = side === 'left' ? leftChecked : rightChecked
  if (checked) {
    if (!target.value.includes(key)) target.value = [...target.value, key]
  } else {
    target.value = target.value.filter(k => k !== key)
  }
}

const moveToRight = () => {
  if (leftChecked.value.length === 0) return
  const moved = [...leftChecked.value]
  const next = [...props.modelValue, ...moved]
  leftChecked.value = []
  emit('update:modelValue', next)
  emit('change', next, 'right', moved)
}

const moveToLeft = () => {
  if (rightChecked.value.length === 0) return
  const moved = [...rightChecked.value]
  const next = props.modelValue.filter(k => !moved.includes(k))
  rightChecked.value = []
  emit('update:modelValue', next)
  emit('change', next, 'left', moved)
}
</script>

<style lang="scss" src="./transfer.scss" />
