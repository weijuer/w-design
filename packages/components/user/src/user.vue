<template>
  <div
    class="w-user"
    :class="{ 'is-focusable': focusable }"
    :tabindex="focusable ? 0 : undefined"
    @click="emit('click', $event)"
  >
    <w-avatar
      :src="src || avatarProps.src"
      :name="avatarProps.name || name"
      :size="avatarProps.size || 'default'"
      :bordered="avatarProps.bordered"
      :status="avatarProps.status"
    />
    <div class="w-user__info">
      <span class="w-user__name">
        <slot name="name">{{ name }}</slot>
      </span>
      <span v-if="description || $slots.description" class="w-user__description">
        <slot name="description">{{ description }}</slot>
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import WAvatar from '../../avatar'
import { userEmits, userProps } from './interface'

defineOptions({
  name: 'WUser'
})

defineProps(userProps)
const emit = defineEmits(userEmits)
</script>

<style lang="scss" src="./user.scss" />
