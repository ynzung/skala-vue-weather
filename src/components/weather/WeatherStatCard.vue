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

<style scoped>
.weather-stat {
  min-width: 0;
  padding: 16px;
  background: #f8fafc;
  border: 1px solid var(--color-border);
  border-radius: 12px;
}
.weather-stat dt {
  margin-bottom: 7px;
  color: var(--color-muted);
  font-size: 0.75rem;
  font-weight: 600;
}
.weather-stat dd {
  margin: 0;
  overflow: hidden;
  color: var(--color-text);
  font-size: 1.0625rem;
  font-weight: 750;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.weather-stat--featured {
  background: linear-gradient(145deg, var(--color-primary-soft), var(--color-primary-soft-strong));
  border-color: var(--color-primary-border);
}
</style>
