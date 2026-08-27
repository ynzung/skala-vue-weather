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

<style scoped>
.weather-card {
  min-width: 0;
  padding: 18px;
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  background: linear-gradient(145deg, #fff 0%, #f7fafb 100%);
  border: 1px solid var(--color-border);
  border-radius: 14px;
  cursor: pointer;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}
.weather-card:hover,
.weather-card:focus-visible {
  border-color: var(--color-primary-border);
  box-shadow: 0 10px 24px rgb(91 143 168 / 10%);
  outline: none;
}
.weather-heading {
  display: flex;
  align-items: center;
  gap: 6px;
}
.weather-heading h3 {
  margin: 0;
  overflow: hidden;
  font-size: 1.0625rem;
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.weather-icon {
  width: 58px;
  height: 58px;
  flex: 0 0 auto;
  object-fit: contain;
}
.weather-card p {
  margin: 10px 0 6px;
  font-size: 0.875rem;
}
.weather-badge {
  color: var(--color-muted);
  font-size: 0.8125rem;
}
.weather-card .button {
  margin-top: 18px;
  align-self: flex-start;
}
</style>
