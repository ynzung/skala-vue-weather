<script setup>
import { ref } from 'vue'

const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
])
const searchQuery = ref('')
const selectedCity = ref('')

const onSearchChange = (event) => {
  searchQuery.value = event.target.value
}

const selectCity = (cityName) => {
  selectedCity.value = cityName
}

const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <main>
    <section>
      <h2>도시 검색</h2>
      <input
        type="search"
        :value="searchQuery"
        @input="onSearchChange"
        placeholder="검색할 도시 이름 입력"
      />
      <p>검색 중인 도시: {{ searchQuery }}</p>
    </section>

    <section>
      <h2>지역별 날씨 현황</h2>
      <div>
        <article v-for="weather in weatherList" :key="weather.id" @click="selectCity(weather.name)">
          <h3>{{ weather.name }} ({{ weather.status }})</h3>
          <p>현재 기온: {{ weather.temp }}°C</p>
          <p>{{ weather.temp >= 25 ? '더움(25도 이상)' : '신선함(25도 미만)' }}</p>
          <button type="button" @click.stop="showDetail(weather.name, weather.status)">
            상세보기
          </button>
        </article>
      </div>
      <p>
        {{
          selectedCity
            ? `${selectedCity}이(가) 선택되었습니다.`
            : '카드를 클릭하거나 검색해 보세요.'
        }}
      </p>
    </section>
  </main>
</template>
