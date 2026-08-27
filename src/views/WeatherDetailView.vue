<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useConfigStore } from '../stores/configStore'
import { getForecastById, getWeatherById, getWeatherErrorMessage } from '../apis/weatherApi'
import ForecastCard from '../components/weather/ForecastCard.vue'
import WeatherStatCard from '../components/weather/WeatherStatCard.vue'

const route = useRoute()
const configStore = useConfigStore()

const cityWeather = ref(null)
const forecast = ref(null)
const loading = ref(true)
const errorMessage = ref('')
const forecastErrorMessage = ref('')
const activeForecastDate = ref('')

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

const displayFeelsLike = computed(() => {
  if (!cityWeather.value) return null
  const temp = cityWeather.value.feelsLike
  return configStore.unit === 'fahrenheit' ? Math.round((temp * 9) / 5 + 32) : temp
})

const weatherStats = computed(() => {
  if (!cityWeather.value) return []

  return [
    { label: '날씨', value: cityWeather.value.status },
    {
      label: '현재 기온',
      value: `${displayTemp.value}${configStore.unitSymbol}`,
      featured: true,
    },
    { label: '습도', value: `${cityWeather.value.humidity}%` },
    {
      label: '체감 온도',
      value: `${displayFeelsLike.value}${configStore.unitSymbol}`,
    },
    { label: '풍속', value: `${cityWeather.value.windSpeed}m/s` },
  ]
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
    activeForecastDate.value = forecastGroups.value[0]?.date ?? ''
  } else {
    forecastErrorMessage.value = getWeatherErrorMessage(forecastResult.reason)
  }

  loading.value = false
}

watch(() => route.params.cityId, loadCityWeather, { immediate: true })
</script>

<template>
  <div class="page simple-page weather-detail-page">
    <el-skeleton v-if="loading" class="weather-detail-loading" :rows="5" animated />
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
      <dl class="current-weather-stats">
        <WeatherStatCard
          v-for="stat in weatherStats"
          :key="stat.label"
          :label="stat.label"
          :value="stat.value"
          :featured="stat.featured"
        />
      </dl>

      <section class="forecast-section">
        <h2>5일 날씨 예보</h2>
        <p v-if="forecastErrorMessage" class="error-message">{{ forecastErrorMessage }}</p>
        <el-tabs v-else v-model="activeForecastDate" class="forecast-tabs" stretch>
          <el-tab-pane
            v-for="group in forecastGroups"
            :key="group.date"
            :label="group.date"
            :name="group.date"
          >
            <div class="forecast-timeline">
              <ForecastCard
                v-for="item in group.items"
                :key="item.timestamp"
                :forecast-data="item"
                :timezone-offset="forecast.timezoneOffset"
              />
            </div>
          </el-tab-pane>
        </el-tabs>
      </section>
    </template>
    <template v-else>
      <h1>도시 정보를 불러올 수 없습니다.</h1>
      <p class="error-message">{{ errorMessage }}</p>
    </template>

    <RouterLink class="back-link" to="/">← 메인 대시보드로 돌아가기</RouterLink>
  </div>
</template>
