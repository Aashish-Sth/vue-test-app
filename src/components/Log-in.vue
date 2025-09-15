<template>
  <baseForm title="Login" @to-parent="handleLogin" :server-error="serverError">
    <template #router-link>
      <RouterLink to="/signup" class="text-black font-weight-medium"
        >Sign Up?</RouterLink
      >
    </template>
  </baseForm>
</template>

<script setup>
import { useAuth } from "@/composables/useauth";
import { useUiStore } from "@/stores/UiStore";
import { useRouter } from "vue-router";
import baseForm from "./base/baseForm.vue";
const auth = useAuth();

const { login } = auth;

const router = useRouter();

const uiStore = useUiStore();
const { setError, clearError, toogleLoading } = uiStore;

async function handleLogin(values) {
  clearError();
  try {
    toogleLoading();
    await login(values.email, values.password);
    toogleLoading();
    setError("Successfully logged in", "success");
    setTimeout(() => {
      clearError();
    }, 1200);
    router.push("/dashboard");
  } catch (error) {
    console.log(error);
    switch (error.code) {
      case "auth/invalid-credential":
        toogleLoading();
        setError("Invalid email or password. Please try again.", "error");
        break;
      case "auth/invalid-email":
        toogleLoading();
        setError("Please enter a valid email address.", "error");
        break;
      case "auth/too-many-requests":
        toogleLoading();
        setError("Too many login attempts. Please try again later.", "error");
        break;
      default:
        // For any other unexpected errors
        toogleLoading();
        setError("An unexpected error occurred. Please try again.", "error");
        break;
    }
  } finally {
    setTimeout(() => {
      clearError();
    }, 1200);
  }
}

function clearErrors() {
  serverError.msg = "";
  serverError.type = "";
}
</script>
