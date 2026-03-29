<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900 transition-colors duration-300">
    <div class="container mx-auto px-4 py-8 max-w-2xl">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Todo List
        </h1>
        <DarkModeToggle />
      </div>
      
      <div class="mb-6">
        <TodoForm />
      </div>
      
      <div class="mb-6">
        <TodoFilters />
      </div>
      
      <div class="space-y-3">
        <div
          v-for="(todo, index) in filteredTodos"
          :key="todo.id"
          @drop="handleDrop(index, $event)"
          @dragover="handleDragOver"
        >
          <TodoItem
            :todo="todo"
            :index="index"
            @drag-start="handleDragStart"
            @drag-end="handleDragEnd"
          />
        </div>
        
        <div
          v-if="filteredTodos && filteredTodos.length === 0"
          class="text-center py-12 bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-200 dark:border-gray-700"
        >
          <svg class="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p class="text-gray-500 dark:text-gray-400 text-lg">
            No todos here! Add one above.
          </p>
        </div>
      </div>
      
      <div v-if="allTodosCount && allTodosCount > 0" class="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div class="flex justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Total: {{ allTodosCount }}</span>
          <span>Completed: {{ completedCount }}</span>
          <span>Active: {{ activeCount }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useStore } from 'vuex';
import TodoForm from './components/TodoForm.vue';
import TodoItem from './components/TodoItem.vue';
import TodoFilters from './components/TodoFilters.vue';
import DarkModeToggle from './components/DarkModeToggle.vue';
import { useDragAndDrop } from './composables/useDragAndDrop';

const store = useStore();
const isReady = ref(false);

const filteredTodos = computed(() => store.getters['todo/filteredTodos'] || []);
const allTodosCount = computed(() => store.getters['todo/allTodosCount'] || 0);
const activeCount = computed(() => store.getters['todo/activeTodosCount'] || 0);
const completedCount = computed(() => store.getters['todo/completedTodosCount'] || 0);

const { handleDragStart, handleDragOver, handleDrop, handleDragEnd } = useDragAndDrop(
  (startIndex, endIndex) => {
    store.dispatch('todo/reorderTodos', { startIndex, endIndex });
  }
);

onMounted(async () => {
  await store.dispatch('todo/initialize');
  isReady.value = true;
});
</script>