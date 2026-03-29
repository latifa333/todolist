<template>
  <form @submit.prevent="handleSubmit" class="relative">
    <input
      v-model="newTodo"
      type="text"
      placeholder="What needs to be done?"
      class="w-full px-6 py-4 pr-28 bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 dark:text-white placeholder-gray-400 transition-all duration-300"
    />
    <button
      type="submit"
      :disabled="!newTodo.trim()"
      class="absolute right-2 top-2 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium"
    >
      Add Todo
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const newTodo = ref('');

const handleSubmit = () => {
  if (newTodo.value.trim()) {
    store.dispatch('todo/addTodo', newTodo.value);
    newTodo.value = '';
  }
};
</script>