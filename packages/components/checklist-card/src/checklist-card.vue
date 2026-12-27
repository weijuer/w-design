<template>
  <section class="w-checklist-card" :class="{ 'is-glass': glass }">
    <header class="w-checklist-card__head">
      <div>
        <h3 class="w-checklist-card__title">{{ title }}</h3>
        <p v-if="description" class="w-checklist-card__desc">{{ description }}</p>
      </div>
      <span class="w-checklist-card__stat">{{ doneCount }} / {{ items.length }}</span>
    </header>

    <w-progress :percentage="percent" />

    <ul class="w-checklist-card__list">
      <li
        v-for="item in items"
        :key="item.key"
        class="w-checklist-card__item"
        :class="{ 'is-done': item.done }"
        @click="onToggle(item)"
      >
        <span class="w-checklist-card__check" aria-hidden="true">
          <w-icon v-if="item.done" name="check-outlined" />
        </span>
        <div class="w-checklist-card__item-body">
          <div class="w-checklist-card__item-title">{{ item.title }}</div>
          <div v-if="item.description" class="w-checklist-card__item-desc">
            {{ item.description }}
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import WIcon from '../../icon'
import WProgress from '../../progress'
import { type ChecklistItem, checklistCardEmits, checklistCardProps } from './interface'

defineOptions({ name: 'WChecklistCard' })
const props = defineProps(checklistCardProps)
const emit = defineEmits(checklistCardEmits)

const doneCount = computed(() => props.items.filter(i => i.done).length)
const percent = computed(() =>
  props.items.length ? Math.round((doneCount.value / props.items.length) * 100) : 0
)

const onToggle = (item: ChecklistItem) => {
  const next = props.items.map(it => (it.key === item.key ? { ...it, done: !it.done } : it))
  emit('update:items', next)
  emit('toggle', { ...item, done: !item.done })
}
</script>

<style lang="scss" src="./checklist-card.scss" />
