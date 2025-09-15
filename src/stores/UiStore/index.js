import { defineStore } from "pinia";
import { ref } from "vue";

export const useUiStore = defineStore("ui", () => {
  const isLoading = ref(false);
  const errorMessage = ref(null);
  const type = ref(null);

  function toogleLoading() {
    isLoading.value = !isLoading.value;
  }

  function setError(msg, newType) {
    errorMessage.value = msg;
    type.value = newType;
  }

  function clearError() {
    errorMessage.value = null;
    type.value = null;
  }

  return { isLoading, errorMessage, toogleLoading, setError, clearError, type };
});
