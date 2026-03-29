<template>
  <div
    draggable="true"
    @dragstart="onDragStart"
    @dragend="onDragEnd"
    class="group flex items-center gap-3 p-4 bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:scale-[1.01] transition-all duration-300 cursor-move"
  >
    <input
      type="checkbox"
      :checked="todo.completed"
      @change="toggleComplete"
      class="w-6 h-6 rounded-full border-2 border-purple-400 appearance-none cursor-pointer transition-all duration-200 checked:bg-gradient-to-r checked:from-purple-500 checked:to-pink-500 checked:border-transparent relative"
    />
    
    <!-- Edit Mode -->
    <input
      v-if="isEditing"
      v-model="editTitle"
      @keyup.enter="saveEdit"
      @keyup.esc="cancelEdit"
      @blur="saveEdit"
      ref="editInput"
      type="text"
      class="flex-1 px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
    />
    
    <!-- View Mode -->
    <span
      v-else
      :class="[
        'flex-1 text-gray-800 dark:text-gray-200 break-all transition-all duration-200 cursor-pointer',
        { 'line-through text-gray-400 dark:text-gray-500': todo.completed }
      ]"
      @dblclick="startEditing"
    >
      {{ todo.title }}
    </span>
    
    <!-- Edit Button -->
    <button
      v-if="!isEditing"
      @click="startEditing"
      class="opacity-0 group-hover:opacity-100 p-2 text-blue-500 hover:text-blue-700 transition-all duration-200 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20"
      aria-label="Edit todo"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    </button>
    
    <!-- Delete Button -->
    <button
      @click="deleteTodo"
      class="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:text-red-700 transition-all duration-200 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
      aria-label="Delete todo"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue';
import { useStore } from 'vuex';
import type { Todo } from '@/types/todo.types';

const props = defineProps<{
  todo: Todo;
  index: number;
}>();

const emit = defineEmits<{
  (e: 'drag-start', index: number, event: DragEvent): void;
  (e: 'drag-end'): void;
}>();

const store = useStore();
const isEditing = ref(false);
const editTitle = ref(props.todo.title);
const editInput = ref<HTMLInputElement>();

const toggleComplete = () => {
  store.dispatch('todo/updateTodo', {
    id: props.todo.id,
    updates: { completed: !props.todo.completed }
  });
};

const deleteTodo = () => {
  store.dispatch('todo/deleteTodo', props.todo.id);
};

const startEditing = () => {
  isEditing.value = true;
  editTitle.value = props.todo.title;
  nextTick(() => {
    editInput.value?.focus();
  });
};

const saveEdit = () => {
  const trimmedTitle = editTitle.value.trim();
  if (trimmedTitle && trimmedTitle !== props.todo.title) {
    store.dispatch('todo/updateTodo', {
      id: props.todo.id,
      updates: { title: trimmedTitle }
    });
  }
  isEditing.value = false;
};

const cancelEdit = () => {
  isEditing.value = false;
  editTitle.value = props.todo.title;
};

const onDragStart = (event: DragEvent) => {
  emit('drag-start', props.index, event);
};

const onDragEnd = () => {
  emit('drag-end');
};
</script>

<style scoped>
input[type="checkbox"]:checked::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 12px;
  font-weight: bold;
}
</style>