<template>
  <div class="flex flex-wrap gap-2 justify-between items-center">
    <div class="flex gap-2">
      <button
        v-for="filter in filters"
        :key="filter.value"
        @click="setFilter(filter.value)"
        :class="[
          'px-5 py-2 rounded-xl font-medium transition-all duration-300',
          currentFilter === filter.value
            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
            : 'bg-gray-200/50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 hover:bg-gray-300/70 dark:hover:bg-gray-600/70 backdrop-blur-sm'
        ]"
      >
        {{ filter.label }}
        <span class="ml-2 px-2 py-0.5 text-xs rounded-full" :class="currentFilter === filter.value ? 'bg-white/20' : 'bg-gray-300 dark:bg-gray-600'">
          {{ getCount(filter.value) }}
        </span>
      </button>
    </div>
    
    <div class="text-sm text-gray-600 dark:text-gray-400">
      {{ activeCount }} item{{ activeCount !== 1 ? 's' : '' }} left
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';
import type { FilterType } from '@/types/todo.types';

const store = useStore();
const currentFilter = computed(() => store.state.todo.filter);
const allCount = computed(() => store.getters['todo/allTodosCount']);
const activeCount = computed(() => store.getters['todo/activeTodosCount']);
const completedCount = computed(() => store.getters['todo/completedTodosCount']);

const filters = [
  { label: 'All', value: 'all' as FilterType },
  { label: 'Active', value: 'active' as FilterType },
  { label: 'Completed', value: 'completed' as FilterType },
];

const setFilter = (filter: FilterType) => {
  store.dispatch('todo/setFilter', filter);
};

const getCount = (filter: FilterType) => {
  switch (filter) {
    case 'all': return allCount.value;
    case 'active': return activeCount.value;
    case 'completed': return completedCount.value;
  }
};
</script>