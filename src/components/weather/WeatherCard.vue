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
const emit = defineEmits(['click-detail'])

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

const isHot = computed(() => props.weatherData.temp >= 25)

const handleCardClick = () => {
  emit('click-detail', props.weatherData.id, props.weatherData.name)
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
    <div class="weather-card__body">
      <header class="weather-heading">
        <img
          v-if="iconUrl"
          class="weather-icon"
          :src="iconUrl"
          :alt="`${weatherData.status} 아이콘`"
        />
        <div class="weather-heading__text">
          <h3>{{ weatherData.name }}</h3>
          <p>{{ weatherData.status }}</p>
        </div>
      </header>

      <div class="weather-temperature">
        <span>현재 기온</span>
        <strong
          >{{ displayTemp }}<small>{{ configStore.unitSymbol }}</small></strong
        >
      </div>
    </div>

    <footer class="weather-card__footer">
      <span class="weather-badge" :class="{ 'weather-badge--hot': isHot }">
        {{ isHot ? '더운 날씨' : '선선한 날씨' }}
      </span>
      <button type="button" class="detail-button" @click.stop="handleBtnClick">
        자세히 보기 <span aria-hidden="true">→</span>
      </button>
    </footer>
  </article>
</template>

<style scoped>
.weather-card {
  min-width: 0;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  background: var(--color-surface);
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
  box-shadow: 0 12px 26px rgb(79 127 156 / 13%);
  outline: none;
}
.weather-heading {
  display: flex;
  align-items: center;
  gap: 10px;
}
.weather-heading__text {
  min-width: 0;
}
.weather-heading__text h3 {
  margin: 0;
  overflow: hidden;
  font-size: 1.125rem;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.weather-heading__text p {
  margin: 4px 0 0;
  color: var(--color-muted);
  font-size: 0.8125rem;
}
.weather-icon {
  width: 54px;
  height: 54px;
  flex: 0 0 auto;
  object-fit: contain;
}
.weather-temperature {
  margin-top: 20px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
}
.weather-temperature > span {
  padding-bottom: 4px;
  color: var(--color-muted);
  font-size: 0.75rem;
}
.weather-temperature strong {
  color: var(--color-text);
  font-size: 2rem;
  line-height: 1;
  letter-spacing: -0.04em;
}
.weather-temperature small {
  margin-left: 2px;
  color: var(--color-muted);
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0;
}
.weather-card__footer {
  margin-top: 20px;
  padding-top: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-top: 1px solid var(--color-border);
}
.weather-badge {
  padding: 5px 8px;
  color: #3f6f65;
  background: #edf7f3;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 650;
}
.weather-badge--hot {
  color: #a35a3a;
  background: #fff2eb;
}
.detail-button {
  padding: 4px 0;
  color: var(--color-primary-dark);
  background: transparent;
  border: 0;
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 700;
  cursor: pointer;
}
.detail-button:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.detail-button:focus-visible {
  outline: 3px solid rgb(91 143 168 / 18%);
  outline-offset: 3px;
}
</style>
