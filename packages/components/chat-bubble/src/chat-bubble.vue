<template>
  <div class="w-chat-bubble" :class="[`w-chat-bubble--${role}`]">
    <w-avatar
      v-if="role !== 'system'"
      class="w-chat-bubble__avatar"
      :src="avatar || undefined"
      :name="name || (role === 'user' ? 'U' : 'AI')"
    />
    <div class="w-chat-bubble__body">
      <div v-if="name || time" class="w-chat-bubble__meta">
        <span v-if="name" class="w-chat-bubble__name">{{ name }}</span>
        <span v-if="time" class="w-chat-bubble__time">{{ time }}</span>
      </div>

      <div class="w-chat-bubble__content" :class="{ 'is-glass': glass && role !== 'user' }">
        <div v-if="loading" class="w-chat-bubble__typing" aria-label="正在输入">
          <span />
          <span />
          <span />
        </div>
        <slot v-else>{{ content }}</slot>
      </div>

      <div v-if="$slots.actions" class="w-chat-bubble__actions">
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import WAvatar from '../../avatar'
import { chatBubbleProps } from './interface'

defineOptions({ name: 'WChatBubble' })
defineProps(chatBubbleProps)
</script>

<style lang="scss" src="./chat-bubble.scss" />
