<script setup>
defineProps({
  searchQuery: {
    type: String,
    default: '',
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update-query', 'search'])

const onKeywordChange = (event) => {
  emit('update-query', event.target.value)
}

const onSubmit = () => emit('search')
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
      <button class="button search-button" type="submit" :disabled="loading || !searchQuery.trim()">
        {{ loading ? '검색 중' : '검색' }}
      </button>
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
.helper-text {
  margin: 10px 0 0;
  color: var(--color-muted);
  font-size: 0.8125rem;
}
</style>
