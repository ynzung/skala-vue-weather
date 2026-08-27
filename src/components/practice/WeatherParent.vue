<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import BaseDashboardCard from '../../common/BaseDashboardCard.vue'
import WeatherCard from '../WeatherCard.vue/index.js'
import SearchBar from '../../common/SearchBar.vue/index.js'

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

const handleCardClick = (cityName) => {
  selectedCityInfo.value = cityName
}

const showDetail = (cityId) => {
  const weather = weatherList.value.find((item) => item.id === cityId)
  if (!weather) return

  window.alert(`${weather.name}의 현재 날씨는 [${weather.status}] 상태입니다.`)
}

watch(selectedCityInfo, (newCityInfo, oldCityInfo) => {
  console.log(`[watch] 이전 도시 정보: ${oldCityInfo}, 현재 도시 정보: ${newCityInfo}`)
})

watchEffect(() => {
  console.log(`[watchEffect] 검색어 변경: ${searchQuery.value}`)
})
</script>

<template>
  <main>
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
        @select-card="handleCardClick"
        @click-detail="showDetail"
      />
      <p v-if="filteredWeatherList.length === 0">검색 결과가 없습니다.</p>
    </BaseDashboardCard>

    <p>
      <template v-if="selectedCityInfo">
        <strong>{{ selectedCityInfo }}</strong> 도시가 선택되었습니다.
      </template>
      <template v-else>카드를 클릭하거나 검색해 보세요.</template>
    </p>
  </main>
</template>
