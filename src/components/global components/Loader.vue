<template>
  <v-overlay
    persistent
    :model-value="uiStore.isLoading"
    class="d-flex justify-center align-center onTop"
  >
    <v-progress-circular
      indeterminate
      size="40"
      :value="20"
    ></v-progress-circular>
  </v-overlay>
</template>

<script setup>
import { useUiStore } from "@/stores/UiStore";
const uiStore = useUiStore();
</script>

<style scoped>
.onTop {
  z-index: 10001 !important;
}
</style>
