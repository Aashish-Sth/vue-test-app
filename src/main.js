// Plugins

// Styles
import { createPinia } from "pinia";
import "unfonts.css";
import { createApp } from "vue";
import App from "./App.vue";
import vuetify from "./plugins/vuetify";
import { router } from "./router";

// Import the onAuthStateChanged function and auth object directly
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase"; // Make sure you export 'auth' from your firebase config

let app;

const unsubscribe = onAuthStateChanged(auth, (user) => {
  // If the app hasn't been created yet, create it.
  if (!app) {
    app = createApp(App);

    app.use(createPinia());
    app.use(router);
    app.use(vuetify);

    app.mount("#app");
  }
});
