<template>
  <router-view />
</template>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body,
#app {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'PingFang SC', 'Hiragino Sans GB',
    'Microsoft YaHei', sans-serif;
  -webkit-font-smoothing: antialiased;
}

.media-page {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.media-page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.media-page-title {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: var(--w-text-color, #111827);
  display: flex;
  align-items: center;
  gap: 10px;
}

.media-page-subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}

.media-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.media-toolbar__group {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.media-kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.media-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.media-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.media-grid-asymmetric {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
  gap: 16px;
}

@media (max-width: 1200px) {
  .media-kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .media-grid-3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .media-grid-asymmetric {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .media-kpi-grid,
  .media-grid-2,
  .media-grid-3 {
    grid-template-columns: 1fr;
  }
}

.platform-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.platform-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}
</style>
