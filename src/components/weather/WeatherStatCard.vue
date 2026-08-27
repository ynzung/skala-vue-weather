<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="weather-stat" :class="{ 'weather-stat--featured': featured }">
    <dt>{{ label }}</dt>
    <dd>{{ value }}</dd>
  </div>
</template>
