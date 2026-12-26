<template>
  <main class="w-main">
    <slot></slot>
  </main>
</template>

<script>
export default {
  name: 'WMain'
}
</script>

<style lang="scss">
.w-main {
  flex: auto;
  min-width: 0;
  min-height: 0;
}
</style>
