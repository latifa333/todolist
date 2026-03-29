import { createStore } from 'vuex';
import { todoStore } from './todo.store';

export const store = createStore({
  modules: {
    todo: todoStore,
  },
});