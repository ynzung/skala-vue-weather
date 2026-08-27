<script setup>
import { computed } from 'vue'
import { useConfigStore } from '../../stores/configStore'

const props = defineProps({
  weatherData: {
    type: Object,
    required: true,
    validator(value) {
      return (
        typeof value.id === 'string' &&
        typeof value.name === 'string' &&
        typeof value.temp === 'number' &&
        typeof value.status === 'string'
      )
    },
  },
})

const configStore = useConfigStore()
const emit = defineEmits(['select-card', 'click-detail'])

const displayTemp = computed(() => {
  const rawTemp = props.weatherData.temp
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }

  return rawTemp
})

const iconUrl = computed(() =>
  props.weatherData.icon
    ? `https://openweathermap.org/img/wn/${props.weatherData.icon}@2x.png`
    : '',
)

const handleCardClick = () => {
  emit('select-card', props.weatherData.name)
}

const handleBtnClick = () => {
  emit('click-detail', props.weatherData.id, props.weatherData.name)
}
</script>

<template>
  <article
    class="weather-card"
    tabindex="0"
    @click="handleCardClick"
    @keydown.enter="handleCardClick"
  >
    <div>
      <div class="weather-heading">
        <img
          v-if="iconUrl"
          class="weather-icon"
          :src="iconUrl"
          :alt="`${weatherData.status} 아이콘`"
        />
        <h3>{{ weatherData.name }} ({{ weatherData.status }})</h3>
      </div>
      <p>현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>
      <span class="weather-badge">
        {{ weatherData.temp >= 25 ? '🔥 더움' : '❄️ 신선함' }}
      </span>
    </div>
    <button type="button" class="button" @click.stop="handleBtnClick">상세보기</button>
  </article>
</template>
