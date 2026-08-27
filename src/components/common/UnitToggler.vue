<script setup>
import { useConfigStore } from '../../stores/configStore'

const configStore = useConfigStore()
</script>

<template>
  <div class="unit-toggler">
    <span>
      날씨단위: {{ configStore.unit === 'celsius' ? '섭씨' : '화씨' }}({{ configStore.unitSymbol }})
    </span>
    <button type="button" class="button button--small" @click="configStore.toggleUnit">
      단위변경
    </button>
  </div>
</template>

<style scoped>
.unit-toggler {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-muted);
  font-size: 0.8125rem;
  font-weight: 600;
}
.button--small {
  padding: 7px 10px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
}
.button--small:hover {
  background: var(--color-primary-soft-strong);
  box-shadow: none;
}
</style>
