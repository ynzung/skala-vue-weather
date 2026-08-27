<script setup>
import { RouterLink, RouterView } from 'vue-router'
import UnitToggler from './components/weather/UnitToggler.vue'
</script>

<template>
  <header>
    <nav>
      <RouterLink to="/">날씨 홈</RouterLink>
      <RouterLink to="/about">서비스 소개</RouterLink>
      <UnitToggler />
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>
