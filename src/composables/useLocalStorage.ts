import { ref, watch } from 'vue';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const storedValue = ref<T>(initialValue);
  
  // Load from localStorage
  try {
    const item = window.localStorage.getItem(key);
    if (item) {
      storedValue.value = JSON.parse(item);
    }
  } catch (error) {
    console.error(`Error loading localStorage key "${key}":`, error);
  }
  
  // Watch for changes and save to localStorage
  watch(
    storedValue,
    (newValue) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(newValue));
      } catch (error) {
        console.error(`Error saving to localStorage key "${key}":`, error);
      }
    },
    { deep: true }
  );
  
  return storedValue;
}