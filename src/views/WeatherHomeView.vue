<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import BaseDashboardCard from '../components/weather/BaseDashboardCard.vue'
import SearchBar from '../components/weather/SearchBar.vue'
import WeatherCard from '../components/weather/WeatherCard.vue'

const router = useRouter()

const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
])
const searchQuery = ref('')
const selectedCityInfo = ref('')

const filteredWeatherList = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()
  if (!keyword) return weatherList.value

  return weatherList.value.filter((weather) => weather.name.toLowerCase().includes(keyword))
})

const updateQuery = (newKeyword) => {
  searchQuery.value = newKeyword
  selectedCityInfo.value = ''
}

const selectCard = (cityName) => {
  selectedCityInfo.value = cityName
}

const goToDetail = (cityId) => {
  router.push(`/weather/${cityId}`)
}

watch(selectedCityInfo, (newCityInfo, oldCityInfo) => {
  console.log(`[watch] 이전 도시 정보: ${oldCityInfo}, 현재 도시 정보: ${newCityInfo}`)
})

watchEffect(() => {
  console.log(`[watchEffect] 검색어 변경: ${searchQuery.value}`)
})
</script>

<template>
  <div class="page weather-home">
    <h1>날씨 대시보드</h1>

    <BaseDashboardCard>
      <template v-slot:title>도시 검색</template>
      <SearchBar :search-query="searchQuery" @update-query="updateQuery" />
    </BaseDashboardCard>

    <BaseDashboardCard>
      <template v-slot:title>지역별 날씨 현황</template>
      <WeatherCard
        v-for="weather in filteredWeatherList"
        :key="weather.id"
        :weather-data="weather"
        @select-card="selectCard"
        @click-detail="goToDetail"
      />
      <p v-if="filteredWeatherList.length === 0">검색 결과가 없습니다.</p>
    </BaseDashboardCard>

    <p class="selection-message">
      <template v-if="selectedCityInfo">
        <strong>{{ selectedCityInfo }}</strong> 도시가 선택되었습니다.
      </template>
      <template v-else>카드를 클릭하거나 검색해 보세요.</template>
    </p>
  </div>
</template>
