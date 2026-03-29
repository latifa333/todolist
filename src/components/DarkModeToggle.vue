<template>
  <button
    @click="toggleDarkMode"
    class="relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none"
    :class="isDarkMode ? 'bg-purple-600' : 'bg-gray-300'"
    :aria-label="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
  >
    <div
      class="absolute top-1 left-1 w-5 h-5 rounded-full transition-all duration-300 flex items-center justify-center bg-white shadow-md"
      :class="isDarkMode ? 'translate-x-7' : 'translate-x-0'"
    >
      <span v-if="isDarkMode" class="text-sm">🌙</span>
      <span v-else class="text-sm">☀️</span>
    </div>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const isDarkMode = computed(() => store.state.todo.isDarkMode);

const toggleDarkMode = () => {
  store.dispatch('todo/toggleDarkMode');
};
</script>