<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'
import UnitToggler from './components/common/UnitToggler.vue'

const route = useRoute()
</script>

<template>
  <header class="app-header">
    <nav class="app-nav">
      <div class="nav-links">
        <RouterLink to="/">날씨 홈</RouterLink>
        <RouterLink to="/about">서비스 소개</RouterLink>
      </div>
      <UnitToggler v-if="route.meta.showUnitToggle" />
    </nav>
  </header>

  <main class="app-content">
    <RouterView />
  </main>
</template>

<style scoped>
.app-header {
  position: sticky;
  z-index: 10;
  top: 0;
  background: rgb(255 255 255 / 92%);
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 4px 18px rgb(15 23 42 / 4%);
  backdrop-filter: blur(12px);
}
.app-nav,
.app-content {
  width: min(100%, 1040px);
  margin: 0 auto;
  padding-right: 24px;
  padding-left: 24px;
}
.app-nav {
  min-height: 62px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav-links {
  display: flex;
  align-self: stretch;
  gap: 24px;
}
.nav-links a {
  padding: 0 2px;
  display: flex;
  align-items: center;
  color: var(--color-muted);
  border-bottom: 2px solid transparent;
  font-size: 0.875rem;
  font-weight: 600;
}
.nav-links a:hover {
  color: var(--color-text);
}
.nav-links a.router-link-active {
  color: var(--color-text);
  border-bottom-color: var(--color-text);
}
.app-content {
  padding-top: 40px;
  padding-bottom: 56px;
}
@media (max-width: 650px) {
  .app-nav {
    padding-top: 10px;
    padding-bottom: 10px;
    flex-wrap: wrap;
    gap: 8px;
  }
  .app-nav,
  .app-content {
    padding-right: 16px;
    padding-left: 16px;
  }
  .app-content {
    padding-top: 28px;
  }
}
</style>
