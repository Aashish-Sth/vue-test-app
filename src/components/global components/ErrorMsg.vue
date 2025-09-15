<script setup lang="ts">
import { useUiStore } from "@/stores/UiStore";
import { storeToRefs } from "pinia";
const uiStore = useUiStore();
const { errorMessage, type } = storeToRefs(uiStore);
</script>

<template>
  <v-snackbar
    :model-value="errorMessage"
    :color="type"
    location="top center"
    multi-line
    :timeout="-1"
    max-width="400"
  >
    <h3>{{ errorMessage }}</h3>
  </v-snackbar>
</template>
