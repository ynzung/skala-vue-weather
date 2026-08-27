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
