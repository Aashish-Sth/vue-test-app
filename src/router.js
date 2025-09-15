import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "./components/Dashboard.vue";
import LogIn from "./components/Log-in.vue";
import SignUp from "./components/SignUp.vue";
import EmptyState from "./components/global components/EmptyState.vue";
export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: "/login",
    },
    {
      path: "/login",
      component: LogIn,
    },
    {
      path: "/signup",
      component: SignUp,
    },
    {
      path: "/dashboard",
      component: Dashboard,
      meta: {
        requiresAuth: true,
      },
    },
    {
      //catch all route
      path: "/:ctachAll(.*)*",
      component: EmptyState,
    },
  ],
});

import { useAuth } from "./composables/useauth";

router.beforeEach((to, from, next) => {
  const { user } = useAuth();
  if (to.meta.requiresAuth && !user.value) {
    next("/login");
  } else if ((to.path === "/login" || to.path === "/signup") && user.value) {
    next("/dashboard");
  } else {
    next();
  }
});
