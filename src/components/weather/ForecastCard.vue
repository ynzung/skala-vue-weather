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
