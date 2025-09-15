<template>
  <v-app class="">
    <v-app-bar elevation="0" color="transparent">
      <v-img class="" max-width="70px" src="./../../assets/void.png"></v-img>
      <h1>Void</h1>
    </v-app-bar>
    <v-main>
      <v-container class="fill-height">
        <v-row align="center" justify="center" align-content="center">
          <v-col cols="12" sm="10" md="8" lg="5" xl="3">
            <v-card class="d-flex flex-column pa-6 ga-6 bg-white" rounded="xl">
              <template #title id="title"
                ><p class="text-h4 text-center font-weight-bold">
                  {{ props.title }}
                </p></template
              >
              <v-form @submit.prevent="onSubmit">
                <v-text-field
                  name="email"
                  width="95%"
                  label="email"
                  id="email"
                  class="flex-grow-0 mx-auto"
                  bg-color="blue-grey-lighten-5"
                  variant="solo-inverted"
                  v-model="email"
                  :error-messages="errors.email"
                ></v-text-field>
                <v-text-field
                  class="flex-grow-0 mx-auto"
                  width="95%"
                  name="password"
                  label="password"
                  :type="passwordType"
                  :append-inner-icon="passwordIcon"
                  variant="solo-inverted"
                  bg-color="blue-grey-lighten-5"
                  id="password"
                  v-model="password"
                  :error-messages="errors.password"
                  @click:append-inner="tooglePasswordVisibility"
                ></v-text-field>
                <v-card-actions class="justify-center flex-column ga-5">
                  <v-btn
                    elevation="3"
                    width="20%"
                    variant="elevated"
                    class="text-body-1"
                    base-color="default"
                    type="submit"
                    >{{ props.title }}
                  </v-btn>
                  <slot name="router-link"></slot>
                </v-card-actions>
              </v-form>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { useField, useForm } from "vee-validate";
import { ref, watch } from "vue";
import * as yup from "yup";

const props = defineProps(["title"]);

const emits = defineEmits(["toParent"]);

// password show / hide logic
const passwordShown = ref(false);
const passwordIcon = ref("mdi-eye-off");
const passwordType = ref("password");
function tooglePasswordVisibility() {
  passwordShown.value = !passwordShown.value;
}

watch(passwordShown, (newVal) => {
  if (newVal) {
    passwordIcon.value = "mdi-eye";
    passwordType.value = "text";
  } else {
    passwordIcon.value = "mdi-eye-off";
    passwordType.value = "password";
  }
});

const validationSchema = yup.object({
  email: yup.string().email("Please enter a valid email").required(),
  password: yup
    .string()
    .required()
    .min(6, "Password must be a minimum of 6 characters"),
});

const { handleSubmit, errors, resetForm } = useForm({
  validationSchema,
});

const onSubmit = handleSubmit((values, { resetForm }) => {
  emits("toParent", values, resetForm);
});

const { value: email } = useField("email");
const { value: password } = useField("password");
</script>
