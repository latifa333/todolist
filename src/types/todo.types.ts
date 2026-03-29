export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
  order: number;
}

export type FilterType = 'all' | 'active' | 'completed';

export interface TodoState {
  todos: Todo[];
  filter: FilterType;
  isDarkMode: boolean;
}