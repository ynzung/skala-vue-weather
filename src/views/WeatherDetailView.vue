<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useConfigStore } from '../stores/configStore'
import { getWeatherById, getWeatherErrorMessage } from '../apis/weatherApi'

const route = useRoute()
const configStore = useConfigStore()

const cityWeather = ref(null)
const loading = ref(true)
const errorMessage = ref('')

const displayCityName = computed(() => route.query.cityName || cityWeather.value?.name || '')

const iconUrl = computed(() =>
  cityWeather.value?.icon
    ? `https://openweathermap.org/img/wn/${cityWeather.value.icon}@4x.png`
    : '',
)

const displayTemp = computed(() => {
  if (!cityWeather.value) return null
  if (configStore.unit === 'fahrenheit') {
    return Math.round((cityWeather.value.temp * 9) / 5 + 32)
  }

  return cityWeather.value.temp
})

const loadCityWeather = async (cityId) => {
  loading.value = true
  cityWeather.value = null
  errorMessage.value = ''

  try {
    cityWeather.value = await getWeatherById(cityId)
  } catch (error) {
    errorMessage.value = getWeatherErrorMessage(error)
  } finally {
    loading.value = false
  }
}

watch(() => route.params.cityId, loadCityWeather, { immediate: true })
</script>

<template>
  <div class="page simple-page">
    <p v-if="loading">상세 날씨를 불러오는 중입니다.</p>
    <template v-else-if="cityWeather">
      <div class="weather-detail-heading">
        <img
          v-if="iconUrl"
          class="weather-icon weather-icon--large"
          :src="iconUrl"
          :alt="`${cityWeather.status} 아이콘`"
        />
        <h1>{{ displayCityName }} 상세 날씨</h1>
      </div>
      <p>날씨: {{ cityWeather.status }}</p>
      <p>현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>
      <p>습도: {{ cityWeather.humidity }}%</p>
      <p>체감 온도: {{ cityWeather.feelsLike }}°C</p>
      <p>풍속: {{ cityWeather.windSpeed }}m/s</p>
    </template>
    <template v-else>
      <h1>도시 정보를 불러올 수 없습니다.</h1>
      <p class="error-message">{{ errorMessage }}</p>
    </template>

    <RouterLink class="back-link" to="/">← 메인 대시보드로 돌아가기</RouterLink>
  </div>
</template>
