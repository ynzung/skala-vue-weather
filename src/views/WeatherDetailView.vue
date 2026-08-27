<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useConfigStore } from '../stores/configStore'

const route = useRoute()
const configStore = useConfigStore()

const weatherList = [
  {
    id: 'city_01',
    name: '서울',
    temp: 28,
    status: '맑음',
    humidity: 45,
  },
  { id: 'city_02', name: '수원', temp: 24, status: '비', humidity: 82 },
  {
    id: 'city_03',
    name: '부산',
    temp: 26,
    status: '구름',
    humidity: 68,
  },
]

const cityWeather = computed(() =>
  weatherList.find((weather) => weather.id === route.params.cityId),
)

const displayTemp = computed(() => {
  if (!cityWeather.value) return null
  if (configStore.unit === 'fahrenheit') {
    return Math.round((cityWeather.value.temp * 9) / 5 + 32)
  }

  return cityWeather.value.temp
})
</script>

<template>
  <div class="page simple-page">
    <template v-if="cityWeather">
      <h1>{{ cityWeather.name }} 상세 날씨</h1>
      <p>날씨: {{ cityWeather.status }}</p>
      <p>현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>
      <p>습도: {{ cityWeather.humidity }}%</p>
    </template>
    <template v-else>
      <h1>[{{ route.params.cityId }}] 도시 정보를 찾을 수 없습니다.</h1>
    </template>

    <RouterLink class="back-link" to="/">← 메인 대시보드로 돌아가기</RouterLink>
  </div>
</template>
