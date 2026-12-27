<template>
  <section class="w-plan-usage" :class="{ 'is-glass': glass }">
    <header class="w-plan-usage__head">
      <div>
        <div class="w-plan-usage__title-row">
          <h3 class="w-plan-usage__title">{{ planName }}</h3>
          <span v-if="badge" class="w-plan-usage__badge">{{ badge }}</span>
        </div>
        <p v-if="cycleText" class="w-plan-usage__cycle">{{ cycleText }}</p>
      </div>
      <w-button v-if="showUpgrade" size="small" color="primary" @click="emit('upgrade')">
        {{ upgradeText }}
      </w-button>
    </header>

    <div class="w-plan-usage__meters">
      <div v-for="meter in meters" :key="meter.key" class="w-plan-usage__meter">
        <div class="w-plan-usage__meter-head">
          <span class="w-plan-usage__meter-label">{{ meter.label }}</span>
          <span class="w-plan-usage__meter-val">
            {{ meter.used }}{{ meter.unit || '' }} / {{ meter.limit }}{{ meter.unit || '' }}
          </span>
        </div>
        <w-progress
          :percentage="calcPercent(meter.used, meter.limit)"
          :status="calcStatus(meter.used, meter.limit)"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import WButton from '../../button'
import WProgress from '../../progress'
import { planUsageEmits, planUsageProps } from './interface'

defineOptions({ name: 'WPlanUsage' })
defineProps(planUsageProps)
const emit = defineEmits(planUsageEmits)

const calcPercent = (used: number, limit: number) => {
  if (!limit || limit <= 0) return 0
  return Math.min(100, Math.round((used / limit) * 100))
}

const calcStatus = (used: number, limit: number) => {
  const pct = calcPercent(used, limit)
  if (pct >= 95) return 'exception'
  if (pct >= 80) return 'warning'
  return ''
}
</script>

<style lang="scss" src="./plan-usage.scss" />
