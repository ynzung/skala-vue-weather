<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import BaseDashboardCard from '../components/common/BaseDashboardCard.vue'
import WeatherCard from '@/components/weather/WeatherCard.vue'
import SearchBar from '@/components/common/SearchBar.vue'
import { getWeatherByCity, getWeatherByCoords, getWeatherErrorMessage } from '@/apis/weatherApi.js'

const router = useRouter()

const weatherList = ref([])
const searchQuery = ref('')
const selectedCityInfo = ref('')
const loading = ref(false)
const locationLoading = ref(false)
const errorMessage = ref('')

const getCurrentPosition = () =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('이 브라우저에서는 위치 기능을 지원하지 않습니다.'))
      return
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 300000,
    })
  })

const getLocationErrorMessage = (error) => {
  if (error.code === 1) return '위치 권한이 거부되었습니다. 브라우저 설정을 확인해 주세요.'
  if (error.code === 2) return '현재 위치를 확인할 수 없습니다.'
  if (error.code === 3) return '위치 확인 시간이 초과되었습니다.'
  return error.message || '현재 위치를 불러오지 못했습니다.'
}

const updateQuery = (newKeyword) => {
  searchQuery.value = newKeyword
  selectedCityInfo.value = ''
  errorMessage.value = ''
}

const searchWeather = async () => {
  const city = searchQuery.value.trim()
  if (!city) return

  loading.value = true
  errorMessage.value = ''
  try {
    const weather = await getWeatherByCity(city)
    weatherList.value = [weather]
    selectedCityInfo.value = weather.name
    console.log(weatherList.value)
  } catch (error) {
    weatherList.value = []
    errorMessage.value = getWeatherErrorMessage(error)
  } finally {
    loading.value = false
  }
}

const loadCurrentLocationWeather = async () => {
  loading.value = true
  locationLoading.value = true
  errorMessage.value = ''
  selectedCityInfo.value = ''

  try {
    const position = await getCurrentPosition()
    const weather = await getWeatherByCoords(position.coords.latitude, position.coords.longitude)
    weatherList.value = [weather]
    selectedCityInfo.value = weather.name
  } catch (error) {
    weatherList.value = []
    errorMessage.value =
      typeof error.code === 'number'
        ? getLocationErrorMessage(error)
        : getWeatherErrorMessage(error)
  } finally {
    loading.value = false
    locationLoading.value = false
  }
}

const loadDefaultCities = async () => {
  loading.value = true
  errorMessage.value = ''
  const results = await Promise.allSettled(
    ['Seoul,KR', 'Suwon,KR', 'Busan,KR'].map(getWeatherByCity),
  )
  weatherList.value = results
    .filter((result) => result.status === 'fulfilled')
    .map((result) => result.value)

  if (weatherList.value.length === 0) {
    const rejected = results.find((result) => result.status === 'rejected')
    errorMessage.value = getWeatherErrorMessage(rejected?.reason)
  }
  loading.value = false
}

const selectCard = (cityName) => {
  selectedCityInfo.value = cityName
}

const goToDetail = (cityId, cityName) => {
  router.push({
    name: 'weather-detail',
    params: { cityId },
    query: { cityName },
  })
}

watch(selectedCityInfo, (newCityInfo, oldCityInfo) => {
  console.log(`[watch] 이전 도시 정보: ${oldCityInfo}, 현재 도시 정보: ${newCityInfo}`)
})

onMounted(loadDefaultCities)
</script>

<template>
  <div class="page weather-home">
    <h1>날씨 대시보드</h1>

    <BaseDashboardCard>
      <template v-slot:title>도시 검색</template>
      <SearchBar
        :search-query="searchQuery"
        :loading="loading"
        :location-loading="locationLoading"
        @update-query="updateQuery"
        @search="searchWeather"
        @use-location="loadCurrentLocationWeather"
      />
      <p v-if="errorMessage" class="error-message" role="alert">{{ errorMessage }}</p>
    </BaseDashboardCard>

    <BaseDashboardCard>
      <template v-slot:title>지역별 날씨 현황</template>
      <el-skeleton v-if="loading" class="weather-loading" :rows="3" animated />
      <template v-else>
        <WeatherCard
          v-for="weather in weatherList"
          :key="weather.id"
          :weather-data="weather"
          @select-card="selectCard"
          @click-detail="goToDetail"
        />
        <p v-if="weatherList.length === 0" class="empty-message">
          {{ errorMessage || '표시할 날씨가 없습니다.' }}
        </p>
      </template>
    </BaseDashboardCard>

    <p class="selection-message">
      <template v-if="selectedCityInfo">
        <strong>{{ selectedCityInfo }}</strong> 도시가 선택되었습니다.
      </template>
      <template v-else>카드를 클릭하거나 검색해 보세요.</template>
    </p>
  </div>
</template>

<style scoped>
.weather-home h1 {
  font-weight: 600;
}

.selection-message {
  margin: 4px 4px 0;
  color: var(--color-muted);
  font-size: 0.8125rem;
}
.weather-loading {
  grid-column: 1 / -1;
}
.weather-loading :deep(.el-skeleton__p) {
  height: 24px;
}
.empty-message {
  grid-column: 1 / -1;
  margin: 0;
  padding: 24px;
  color: var(--color-muted);
  text-align: center;
}
</style>
