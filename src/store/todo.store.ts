import type { Module } from 'vuex';
import type { Todo, FilterType, TodoState } from '@/types/todo.types';

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const initialState = (): TodoState => ({
  todos: [],
  filter: 'all',
  isDarkMode: false,
});

export const todoStore: Module<TodoState, any> = {
  namespaced: true,
  state: initialState(),
  
  getters: {
    filteredTodos: (state): Todo[] => {
      if (!state.todos) return [];
      switch (state.filter) {
        case 'active':
          return state.todos.filter(todo => !todo.completed);
        case 'completed':
          return state.todos.filter(todo => todo.completed);
        default:
          return state.todos;
      }
    },
    
    allTodosCount: (state): number => state.todos?.length || 0,
    activeTodosCount: (state): number => state.todos?.filter(t => !t.completed).length || 0,
    completedTodosCount: (state): number => state.todos?.filter(t => t.completed).length || 0,
  },
  
  mutations: {
    SET_TODOS(state, todos: Todo[]) {
      state.todos = todos;
    },
    
    ADD_TODO(state, title: string) {
      if (!state.todos) state.todos = [];
      const newTodo: Todo = {
        id: generateId(),
        title: title.trim(),
        completed: false,
        createdAt: new Date(),
        order: state.todos.length,
      };
      state.todos.push(newTodo);
    },
    
    UPDATE_TODO(state, { id, updates }: { id: string; updates: Partial<Todo> }) {
      if (!state.todos) return;
      const index = state.todos.findIndex(todo => todo.id === id);
      if (index !== -1) {
        state.todos[index] = { ...state.todos[index], ...updates };
      }
    },
    
    DELETE_TODO(state, id: string) {
      if (!state.todos) return;
      const index = state.todos.findIndex(todo => todo.id === id);
      if (index !== -1) {
        state.todos.splice(index, 1);
        state.todos.forEach((todo, idx) => {
          todo.order = idx;
        });
      }
    },
    
    SET_FILTER(state, filter: FilterType) {
      state.filter = filter;
    },
    
    REORDER_TODOS(state, { startIndex, endIndex }: { startIndex: number; endIndex: number }) {
      if (!state.todos) return;
      const filteredTodos = state.todos.filter(todo => {
        switch (state.filter) {
          case 'active': return !todo.completed;
          case 'completed': return todo.completed;
          default: return true;
        }
      });
      
      const [movedItem] = filteredTodos.splice(startIndex, 1);
      filteredTodos.splice(endIndex, 0, movedItem);
      
      const allTodos = [...state.todos];
      filteredTodos.forEach((todo, newIndex) => {
        const originalIndex = allTodos.findIndex(t => t.id === todo.id);
        if (originalIndex !== -1) {
          allTodos[originalIndex].order = newIndex;
        }
      });
      
      state.todos.sort((a, b) => a.order - b.order);
    },
    
    TOGGLE_DARK_MODE(state) {
      state.isDarkMode = !state.isDarkMode;
      if (state.isDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    
    INITIALIZE_STORE(state) {
      try {
        const storedTodos = localStorage.getItem('vue-todo-todos');
        const storedFilter = localStorage.getItem('vue-todo-filter');
        const storedDarkMode = localStorage.getItem('vue-todo-darkmode');
        
        if (storedTodos) state.todos = JSON.parse(storedTodos);
        if (storedFilter) state.filter = storedFilter as FilterType;
        if (storedDarkMode) {
          state.isDarkMode = JSON.parse(storedDarkMode);
          if (state.isDarkMode) {
            document.documentElement.classList.add('dark');
          }
        }
      } catch (e) {
        console.error(e);
      }
    },
  },
  
  actions: {
    initialize({ commit }) {
      commit('INITIALIZE_STORE');
    },
    
    addTodo({ commit }, title: string) {
      if (title.trim()) {
        commit('ADD_TODO', title);
      }
    },
    
    updateTodo({ commit }, payload: { id: string; updates: Partial<Todo> }) {
      commit('UPDATE_TODO', payload);
    },
    
    deleteTodo({ commit }, id: string) {
      commit('DELETE_TODO', id);
    },
    
    setFilter({ commit }, filter: FilterType) {
      commit('SET_FILTER', filter);
    },
    
    reorderTodos({ commit }, payload: { startIndex: number; endIndex: number }) {
      commit('REORDER_TODOS', payload);
    },
    
    toggleDarkMode({ commit }) {
      commit('TOGGLE_DARK_MODE');
    },
  },
};