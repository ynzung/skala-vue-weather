<script setup>
defineProps({
  searchQuery: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update-query'])

const onKeywordChange = (event) => {
  emit('update-query', event.target.value)
}
</script>

<template>
  <div class="search-bar">
    <input
      class="search-input"
      type="search"
      :value="searchQuery"
      @input="onKeywordChange"
      placeholder="검색할 도시 입력"
    />
    <p class="helper-text">
      <template v-if="searchQuery">
        검색 중인 도시: <strong>{{ searchQuery }}</strong>
      </template>
      <template v-else>도시 이름을 입력해 주세요.</template>
    </p>
  </div>
</template>
