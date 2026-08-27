<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useConfigStore } from '../stores/configStore'
import { getForecastById, getWeatherById, getWeatherErrorMessage } from '../apis/weatherApi'
import ForecastCard from '../components/weather/ForecastCard.vue'

const route = useRoute()
const configStore = useConfigStore()

const cityWeather = ref(null)
const forecast = ref(null)
const loading = ref(true)
const errorMessage = ref('')
const forecastErrorMessage = ref('')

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

const forecastGroups = computed(() => {
  if (!forecast.value) return []

  const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
    timeZone: 'UTC',
  })
  const groups = new Map()

  forecast.value.items.forEach((item) => {
    const localDate = new Date((item.timestamp + forecast.value.timezoneOffset) * 1000)
    const dateLabel = dateFormatter.format(localDate)
    const group = groups.get(dateLabel) ?? []
    group.push(item)
    groups.set(dateLabel, group)
  })

  return Array.from(groups, ([date, items]) => ({ date, items }))
})

const loadCityWeather = async (cityId) => {
  loading.value = true
  cityWeather.value = null
  forecast.value = null
  errorMessage.value = ''
  forecastErrorMessage.value = ''

  const [weatherResult, forecastResult] = await Promise.allSettled([
    getWeatherById(cityId),
    getForecastById(cityId),
  ])

  if (weatherResult.status === 'fulfilled') {
    cityWeather.value = weatherResult.value
  } else {
    errorMessage.value = getWeatherErrorMessage(weatherResult.reason)
  }

  if (forecastResult.status === 'fulfilled') {
    forecast.value = forecastResult.value
  } else {
    forecastErrorMessage.value = getWeatherErrorMessage(forecastResult.reason)
  }

  loading.value = false
}

watch(() => route.params.cityId, loadCityWeather, { immediate: true })
</script>

<template>
  <div class="page simple-page weather-detail-page">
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

      <section class="forecast-section">
        <h2>5일 날씨 예보</h2>
        <p v-if="forecastErrorMessage" class="error-message">{{ forecastErrorMessage }}</p>
        <div v-else class="forecast-days">
          <section v-for="group in forecastGroups" :key="group.date" class="forecast-day">
            <h3>{{ group.date }}</h3>
            <div class="forecast-timeline">
              <ForecastCard
                v-for="item in group.items"
                :key="item.timestamp"
                :forecast-data="item"
                :timezone-offset="forecast.timezoneOffset"
              />
            </div>
          </section>
        </div>
      </section>
    </template>
    <template v-else>
      <h1>도시 정보를 불러올 수 없습니다.</h1>
      <p class="error-message">{{ errorMessage }}</p>
    </template>

    <RouterLink class="back-link" to="/">← 메인 대시보드로 돌아가기</RouterLink>
  </div>
</template>
