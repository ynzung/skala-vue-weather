<script setup>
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

const emit = defineEmits(['select-card', 'click-detail'])

const handleCardClick = () => {
  emit('select-card', props.weatherData.name)
}

const handleBtnClick = () => {
  emit('click-detail', props.weatherData.name, props.weatherData.status)
}
</script>

<template>
  <article @click="handleCardClick" @keydown.enter="handleCardClick">
    <div>
      <h3>{{ weatherData.name }} ({{ weatherData.status }})</h3>
      <p>현재 기온: {{ weatherData.temp }}°C</p>
      <span>
        {{ weatherData.temp >= 25 ? '🔥 더움' : '❄️ 신선함' }}
      </span>
    </div>
    <button type="button" @click.stop="handleBtnClick">상세보기</button>
  </article>
</template>
