<template>
  <div class="wm-card" :class="{ 'is-glass': glass }">
    <div class="wm-card__header">
      <div v-if="thumb || $slots.thumb" class="wm-card__thumb">
        <slot name="thumb">
          <img :src="thumb" alt="" class="wm-card__img" />
        </slot>
        <span v-if="tag" class="wm-card__tag">{{ tag }}</span>
      </div>
      <div class="wm-card__content">
        <div class="wm-card__title">{{ title }}</div>
        <div v-if="desc" class="wm-card__desc">{{ desc }}</div>
        <div v-if="$slots.tags" class="wm-card__tags">
          <slot name="tags"></slot>
        </div>
        <div class="wm-card__bottom">
          <div class="wm-card__price-group">
            <span v-if="price !== ''" class="wm-card__price">
              <span class="wm-card__currency">{{ currency }}</span>
              {{ price }}
            </span>
            <span v-if="originPrice !== ''" class="wm-card__origin-price">
              {{ currency }}{{ originPrice }}
            </span>
          </div>
          <span v-if="num !== ''" class="wm-card__num">x{{ num }}</span>
        </div>
      </div>
    </div>
    <div v-if="$slots.footer" class="wm-card__footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { wmCardProps } from './interface'

defineOptions({ name: 'WmCard' })
defineProps(wmCardProps)
</script>

<style lang="scss" src="./card.scss" />
