<template>
  <article class="w-kpi-card" :class="{ 'is-glass': glass }">
    <header class="w-kpi-card__head">
      <span class="w-kpi-card__title">{{ title }}</span>
      <span v-if="icon" class="w-kpi-card__icon" aria-hidden="true">
        <w-icon :name="icon" />
      </span>
    </header>

    <div class="w-kpi-card__main">
      <div class="w-kpi-card__value-wrap">
        <span v-if="prefix" class="w-kpi-card__affix">{{ prefix }}</span>
        <strong class="w-kpi-card__value">{{ value }}</strong>
        <span v-if="suffix" class="w-kpi-card__affix">{{ suffix }}</span>
      </div>

      <span v-if="delta" class="w-kpi-card__delta" :class="`is-${trend}`">
        <w-icon v-if="trend === 'up'" name="arrow-up" />
        <w-icon v-else-if="trend === 'down'" name="arrow-down" />
        <span>{{ delta }}</span>
      </span>
    </div>

    <div v-if="sparklineData.length > 1" class="w-kpi-card__chart">
      <w-sparkline :data="sparklineData" />
    </div>

    <footer v-if="description || $slots.footer" class="w-kpi-card__footer">
      <slot name="footer">{{ description }}</slot>
    </footer>
  </article>
</template>

<script setup lang="ts">
import WIcon from '../../icon'
import WSparkline from '../../sparkline'
import { kpiCardProps } from './interface'

defineOptions({ name: 'WKpiCard' })
defineProps(kpiCardProps)
</script>

<style lang="scss" src="./kpi-card.scss" />
