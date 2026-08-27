<script setup>
import { useConfigStore } from '../../stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <div class="unit-toggler">
    <span class="current-unit">
      {{ configStore.unit === 'celsius' ? '섭씨' : '화씨' }}
      <strong>{{ configStore.unitSymbol }}</strong>
    </span>
    <button type="button" class="unit-button" @click="configStore.toggleUnit">
      {{ configStore.unit === 'celsius' ? '화씨로 변경' : '섭씨로 변경' }}
    </button>
  </div>
</template>

<style scoped>
.unit-toggler {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.8125rem;
}
.current-unit {
  color: var(--color-muted);
}
.current-unit strong {
  margin-left: 3px;
  color: var(--color-text);
  font-weight: 600;
}
.unit-button {
  padding: 6px 9px;
  color: #475569;
  background: #fff;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  font: inherit;
  cursor: pointer;
}
.unit-button:hover {
  color: var(--color-text);
  background: #f8fafc;
  border-color: #94a3b8;
}
.unit-button:focus-visible {
  outline: 2px solid #94a3b8;
  outline-offset: 2px;
}
</style>
