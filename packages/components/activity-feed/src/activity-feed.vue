<template>
  <section class="w-activity-feed" :class="{ 'is-glass': glass }">
    <header class="w-activity-feed__head">
      <h3 class="w-activity-feed__title">{{ title }}</h3>
      <slot name="extra" />
    </header>

    <ul v-if="items.length" class="w-activity-feed__list">
      <li v-for="item in items" :key="item.id" class="w-activity-feed__item">
        <span
          class="w-activity-feed__avatar"
          :class="`is-${item.type || 'default'}`"
          aria-hidden="true"
        >
          {{ item.avatar || item.user.slice(0, 1).toUpperCase() }}
        </span>
        <div class="w-activity-feed__body">
          <div class="w-activity-feed__text">
            <strong class="w-activity-feed__user">{{ item.user }}</strong>
            <span class="w-activity-feed__action">{{ item.action }}</span>
            <span v-if="item.target" class="w-activity-feed__target">{{ item.target }}</span>
          </div>
          <time class="w-activity-feed__time">{{ item.time }}</time>
        </div>
      </li>
    </ul>
    <div v-else class="w-activity-feed__empty">{{ emptyText }}</div>
  </section>
</template>

<script setup lang="ts">
import { activityFeedProps } from './interface'

defineOptions({ name: 'WActivityFeed' })
defineProps(activityFeedProps)
</script>

<style lang="scss" src="./activity-feed.scss" />
