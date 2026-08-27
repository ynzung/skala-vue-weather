<script setup>
import { computed, ref, watchEffect, watch } from 'vue'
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

const onSearchChange = (event) => {
  searchQuery.value = event.target.value
  selectedCityInfo.value = ''
}

const handleCardClick = (name) => {
  selectedCityInfo.value = name
}

const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}

// selectedCityInfo 감시 watch 이용
// 상태바 문구 바뀔 때마다 콘솔 로그 작성
watch(selectedCityInfo, (newCityInfo, oldCityInfo) => {
  console.log(`[watch] 이전 도시 정보: ${oldCityInfo}, 현재 도시 정보: ${newCityInfo}`)
})

// searchQuery 감시 watchEffect 이용
// 도시 검색어 타이핑할 때마다 변하는 searchQuery를 추적해서 콘솔로그 작성
watchEffect(() => {
  console.log(`[watchEffect] 검색어 변경: ${searchQuery.value}`)
})
</script>

<template>
  <main>
    <section>
      <h2>도시 검색</h2>
      <input
        type="search"
        :value="searchQuery"
        @input="onSearchChange"
        placeholder="검색할 도시 입력"
      />

      <p>
        <template v-if="searchQuery">
          <strong>{{ searchQuery }}</strong> 검색 결과 {{ filteredWeatherList.length }}개
        </template>
        <template v-else>도시 이름을 입력해 주세요.</template>
      </p>
    </section>

    <section>
      <div>
        <h2>지역별 날씨 현황</h2>
        <span>{{ filteredWeatherList.length }}개 지역</span>
      </div>

      <article
        v-for="w in filteredWeatherList"
        :key="w.id"
        tabindex="0"
        @click="handleCardClick(w.name)"
        @keydown.enter="handleCardClick(w.name)"
      >
        <h3>{{ w.name }} ({{ w.status }})</h3>
        <p>현재 기온: {{ w.temp }}°C</p>
        <p>{{ w.temp >= 25 ? '더움(25도 이상)' : '신선함(25도 미만)' }}</p>
        <button type="button" @click.stop="showDetail(w.name, w.status)">상세보기</button>
      </article>

      <template v-if="selectedCityInfo">
        <strong>{{ selectedCityInfo }}</strong> 도시가 선택되었습니다.
      </template>
      <template v-else>카드를 클릭하거나 검색해보세요.</template>
    </section>
  </main>
</template>
