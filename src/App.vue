<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useRoute } from 'vue-router'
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
  background: rgb(255 255 255 / 82%);
  border-bottom: 1px solid rgb(226 232 240 / 75%);
  backdrop-filter: blur(14px);
}
.app-nav,
.app-content {
  width: min(100%, 1040px);
  margin: 0 auto;
  padding-right: 24px;
  padding-left: 24px;
}
.app-nav {
  min-height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav-links {
  display: flex;
  gap: 8px;
}
.nav-links a {
  padding: 8px 12px;
  color: var(--color-muted);
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 700;
}
.nav-links a:hover,
.nav-links a.router-link-active {
  color: var(--color-primary);
  background: var(--color-primary-soft);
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
