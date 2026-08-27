<script setup>
import { Location } from '@element-plus/icons-vue'

defineProps({
  searchQuery: {
    type: String,
    default: '',
  },
  loading: {
    type: Boolean,
    default: false,
  },
  locationLoading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update-query', 'search', 'use-location'])

const onKeywordChange = (event) => {
  emit('update-query', event.target.value)
}

const onSubmit = () => emit('search')
const onUseLocation = () => emit('use-location')
</script>

<template>
  <form class="search-bar" @submit.prevent="onSubmit">
    <div class="search-controls">
      <input
        class="search-input"
        type="search"
        :value="searchQuery"
        @input="onKeywordChange"
        placeholder="도시 이름 입력 (예: Seoul, 서울)"
        :disabled="loading"
      />
      <button
        class="button search-button"
        type="submit"
        :disabled="loading || locationLoading || !searchQuery.trim()"
      >
        {{ loading && !locationLoading ? '검색 중' : '검색' }}
      </button>
      <el-button
        class="location-button"
        :icon="Location"
        :loading="locationLoading"
        :disabled="loading"
        @click="onUseLocation"
      >
        내 위치
      </el-button>
    </div>
    <p class="helper-text">
      <template v-if="searchQuery">
        검색 중인 도시: <strong>{{ searchQuery }}</strong>
      </template>
      <template v-else>도시 이름을 입력해 주세요.</template>
    </p>
  </form>
</template>

<style scoped>
.search-bar {
  grid-column: 1 / -1;
}
.search-controls {
  display: flex;
  align-items: stretch;
  gap: 10px;
}
.search-input {
  width: 100%;
  min-width: 0;
  padding: 12px 14px;
  color: var(--color-text);
  background: #f8fafc;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  outline: none;
  font: inherit;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}
.search-input:focus {
  background: white;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px rgb(91 143 168 / 12%);
}
.search-button {
  min-width: 90px;
}
.location-button {
  min-width: 96px;
  height: auto;
  margin: 0;
  color: #475569;
  background: white;
  border-color: #cbd5e1;
  border-radius: 10px;
  font-weight: 650;
}
.location-button:hover,
.location-button:focus {
  color: var(--color-primary-dark);
  background: var(--color-primary-soft);
  border-color: var(--color-primary-border);
}
.helper-text {
  margin: 10px 0 0;
  color: var(--color-muted);
  font-size: 0.8125rem;
}
@media (max-width: 520px) {
  .search-controls {
    flex-wrap: wrap;
  }
  .search-input {
    flex-basis: 100%;
  }
  .search-button,
  .location-button {
    flex: 1;
  }
}
</style>
