<template>
  <section class="w-pricing-card" :class="{ 'is-featured': featured, 'is-glass': glass }">
    <div class="w-pricing-card__head">
      <div class="w-pricing-card__title-row">
        <h3 class="w-pricing-card__title">{{ title }}</h3>
        <span v-if="badge" class="w-pricing-card__badge">{{ badge }}</span>
      </div>
      <p v-if="description" class="w-pricing-card__desc">{{ description }}</p>
    </div>

    <div class="w-pricing-card__price-row">
      <span class="w-pricing-card__currency">{{ currency }}</span>
      <strong class="w-pricing-card__price">{{ price }}</strong>
      <span v-if="period" class="w-pricing-card__period">{{ period }}</span>
    </div>

    <ul v-if="normalizedFeatures.length" class="w-pricing-card__features">
      <li
        v-for="(item, idx) in normalizedFeatures"
        :key="idx"
        class="w-pricing-card__feature"
        :class="{ 'is-excluded': item.included === false }"
      >
        <w-icon :name="item.included === false ? 'close-outlined' : 'check-outlined'" />
        <span>{{ item.text }}</span>
      </li>
    </ul>

    <div class="w-pricing-card__action">
      <slot name="action">
        <w-button :type="featured ? 'primary' : 'default'" block round @click="emit('select')">
          {{ buttonText }}
        </w-button>
      </slot>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import WButton from '../../button'
import WIcon from '../../icon'
import { type PricingFeature, pricingCardEmits, pricingCardProps } from './interface'

defineOptions({ name: 'WPricingCard' })
const props = defineProps(pricingCardProps)
const emit = defineEmits(pricingCardEmits)

const normalizedFeatures = computed<PricingFeature[]>(() =>
  props.features.map(f => (typeof f === 'string' ? { text: f, included: true } : f))
)
</script>

<style lang="scss" src="./pricing-card.scss" />
