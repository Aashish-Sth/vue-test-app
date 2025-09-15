<template>
  <v-app>
    <v-main>
      <router-view></router-view>
    </v-main>
    <Loader></Loader>
    <error-msg></error-msg>
  </v-app>
</template>

<script setup>
import ErrorMsg from "./components/global components/ErrorMsg.vue";
import Loader from "./components/global components/Loader.vue";
</script>
