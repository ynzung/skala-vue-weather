<script setup>
import { RouterLink, RouterView } from 'vue-router'
import UnitToggler from './components/weather/UnitToggler.vue'
</script>

<template>
  <header class="app-header">
    <nav class="app-nav">
      <div class="nav-links">
        <RouterLink to="/">날씨 홈</RouterLink>
        <RouterLink to="/about">서비스 소개</RouterLink>
      </div>
      <UnitToggler />
    </nav>
  </header>

  <main class="app-content">
    <RouterView />
  </main>
</template>
