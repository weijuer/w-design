<template>
  <div class="w-statistic">
    <div v-if="title || $slots.title" class="w-statistic__title">
      <slot name="title">{{ title }}</slot>
    </div>
    <div class="w-statistic__content" :style="valueStyle">
      <span v-if="prefix || $slots.prefix" class="w-statistic__prefix">
        <slot name="prefix">{{ prefix }}</slot>
      </span>
      <span class="w-statistic__value">{{ formattedValue }}</span>
      <span v-if="suffix || $slots.suffix" class="w-statistic__suffix">
        <slot name="suffix">{{ suffix }}</slot>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { statisticProps } from './interface'

defineOptions({
  name: 'WStatistic'
})

const props = defineProps(statisticProps)

const formattedValue = computed(() => {
  const raw = props.value
  if (typeof raw === 'string' && Number.isNaN(Number(raw))) {
    return raw
  }

  const num = Number(raw)
  if (Number.isNaN(num)) return String(raw)

  const fixed = props.precision !== undefined ? num.toFixed(props.precision) : String(num)
  const [intPart, decPart] = fixed.split('.')
  const grouped = props.groupSeparator
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, props.groupSeparator)
    : intPart

  return decPart !== undefined ? `${grouped}.${decPart}` : grouped
})
</script>

<style lang="scss" src="./statistic.scss" />
