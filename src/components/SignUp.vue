<template>
  <baseForm
    title="SignUp"
    @to-parent="handleSignup"
    :server-error="serverError"
  >
    <template #router-link>
      <RouterLink to="/login" class="text-black font-weight-medium"
        >Already have an account?</RouterLink
      >
    </template>
  </baseForm>
</template>

<script setup>
import { useAuth } from "@/composables/useauth";
import { ref as dbRef, getDatabase, set } from "firebase/database";
import { ref } from "vue";
import baseForm from "./base/baseForm.vue";
const auth = useAuth();

const { signup } = auth;

const signUpForm = ref(null);

import { useUiStore } from "@/stores/UiStore";

const uiStore = useUiStore();

const { setError, clearError, toogleLoading } = uiStore;

import { useRouter } from "vue-router";

const router = useRouter();

async function handleSignup(values, resetForm) {
  clearError();
  toogleLoading();
  const db = getDatabase(); //getiing the realtime data base refernce
  try {
    const { user } = await signup(values.email, values.password); //sending a signup requesto to firebase auth
    if (user) {
      await set(dbRef(db, "users/" + user.uid), {
        //setting / replacing new/pre-existing user entries using the firebase set method
        userName: "User",
        email: user.email,
        bio: "Add a bio?",
      });

      setError("Account succesfully registered!", "success");
      resetForm();
      setTimeout(() => {
        clearError();
      }, 1200);
      router.push("/dashboard");
    }
  } catch (error) {
    switch (error.code) {
      case "auth/email-already-in-use":
        setError("An account already exists witht this email", "error");
        break;
      default:
        setError("An error occured", "error");
        break;
    }
  } finally {
    toogleLoading();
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
