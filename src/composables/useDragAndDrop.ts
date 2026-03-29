import { ref } from 'vue';

export function useDragAndDrop(onReorder: (startIndex: number, endIndex: number) => void) {
  const dragStartIndex = ref<number | null>(null);
  
  const handleDragStart = (index: number, event: DragEvent) => {
    dragStartIndex.value = index;
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = 'move';
    }
  };
  
  const handleDragOver = (event: DragEvent) => {
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'move';
    }
  };
  
  const handleDrop = (dropIndex: number, event: DragEvent) => {
    event.preventDefault();
    if (dragStartIndex.value !== null && dragStartIndex.value !== dropIndex) {
      onReorder(dragStartIndex.value, dropIndex);
    }
    dragStartIndex.value = null;
  };
  
  const handleDragEnd = () => {
    dragStartIndex.value = null;
  };
  
  return {
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleDragEnd,
  };
}