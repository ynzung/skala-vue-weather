<script setup>
import { computed } from 'vue'
import { useConfigStore } from '../../stores/configStore'

const props = defineProps({
  forecastData: {
    type: Object,
    required: true,
  },
  timezoneOffset: {
    type: Number,
    required: true,
  },
})

const configStore = useConfigStore()

const localDate = computed(
  () => new Date((props.forecastData.timestamp + props.timezoneOffset) * 1000),
)

const displayTime = computed(() =>
  new Intl.DateTimeFormat('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }).format(localDate.value),
)

const displayTemp = computed(() => {
  const temp = props.forecastData.temp
  return configStore.unit === 'fahrenheit' ? Math.round((temp * 9) / 5 + 32) : temp
})

const iconUrl = computed(() =>
  props.forecastData.icon
    ? `https://openweathermap.org/img/wn/${props.forecastData.icon}@2x.png`
    : '',
)
</script>

<template>
  <article class="forecast-item">
    <time :datetime="new Date(forecastData.timestamp * 1000).toISOString()">
      {{ displayTime }}
    </time>
    <img
      v-if="iconUrl"
      class="forecast-icon"
      :src="iconUrl"
      :alt="`${forecastData.status} 아이콘`"
    />
    <strong>{{ displayTemp }}{{ configStore.unitSymbol }}</strong>
    <span>{{ forecastData.status }}</span>
    <span>강수 {{ forecastData.precipitationProbability }}%</span>
  </article>
</template>

<style scoped>
.forecast-item {
  min-width: 0;
  padding: 14px 7px;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 5px;
  background: rgb(255 255 255 / 90%);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  text-align: center;
  font-size: 0.75rem;
  transition:
    background-color 0.2s,
    border-color 0.2s;
}
.forecast-item:hover {
  background: white;
  border-color: var(--color-primary-border);
}
.forecast-item time {
  color: var(--color-muted);
  font-weight: 650;
}
.forecast-item strong {
  color: var(--color-text);
  font-size: 1rem;
}
.forecast-item span {
  overflow: hidden;
  max-width: 100%;
  color: #475569;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.forecast-icon {
  width: 52px;
  height: 52px;
}
</style>
