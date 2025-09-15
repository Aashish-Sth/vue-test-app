<template>
  <v-app class="">
    <VAppBar color="blue-grey-darken-3" class="pa-2">
      <template #prepend
        ><VImg src="./../assets/void.png" width="65px"></VImg
      ></template>

      <VAppBarTitle class="text-h4" style="max-width: 150px">Void</VAppBarTitle>
      <v-spacer></v-spacer>
      <div
        v-if="currentUser"
        class="d-flex ga-4 align-center mr-5"
        width="100%"
      >
        <div
          @click="toogleOverlay"
          class="d-flex align-center ga-4 cursor-pointer"
        >
          <v-img
            width="45px"
            class="rounded-pill"
            src="./../assets/boom.jpeg"
          ></v-img>
          <p class="text-h6 text-truncate" style="max-width: 150px">
            {{ currentUser.userName }}
          </p>
        </div>

        <v-btn @click="handleLogout" variant="tonal" color="red-darken-2"
          >LogOut</v-btn
        >
      </div>
    </VAppBar>
    <v-main class="mt-6 d-flex flex-column align-center ga-4">
      <div
        @click="toogleOverlay"
        v-if="overlayOpen"
        class="d-flex justify-center align-center position-fixed top-0 left-0 h-100 w-100 overlay-background"
      >
        <VCard
          @click.stop
          class="mx-auto pb-0 rounded-lg position-relative"
          color="grey-darken-3"
          :ripple="false"
        >
          <div class="pa-5">
            <VCardTitle class="pl-0 pb-0">Edit your profile</VCardTitle>
            <v-btn
              class="position-absolute z-1"
              icon="mdi-close"
              color="transparent"
              elevation="0"
              style="top: 20px; right: 20px"
              @click="toogleOverlay"
            ></v-btn>
            <div
              class="d-flex flex-column ga-4 align-center justify-center my-5"
            >
              <div class="d-flex align-center ga-8">
                <VImg
                  src="./../assets/boom.jpeg"
                  width="20%"
                  class="rounded-pill"
                ></VImg>
                <v-text-field
                  hide-details
                  name="name"
                  variant="outlined"
                  label="User Name"
                  id="id"
                  width="25rem"
                  v-model="editableFields.userName"
                ></v-text-field>
              </div>

              <VTextarea
                label="Bio"
                v-model="editableFields.bio"
                hide-details=""
                variant="outlined"
                width="100%"
              ></VTextarea>
              <v-card-actions>
                <v-btn
                  variant="tonal"
                  elevation="3"
                  color="success"
                  class="align-self-center"
                  :disabled="allowChanges"
                  @click="invokeUpdate"
                  >Save Changes</v-btn
                >
              </v-card-actions>
            </div>
          </div>
        </VCard>
      </div>
      <div
        v-if="!fetched"
        class="d-flex flex-column align-center justify-center my-auto ga-6"
      >
        <VImg width="500px" src="./../assets/bun.svg"></VImg>
        <h1>Fetch some Jokes?</h1>
        <VBtn
          size="lg"
          elevation="3"
          class="pa-4 bg-grey-darken-2"
          @click="toogleFetch"
          >Fetch content</VBtn
        >
      </div>
      <div
        v-else
        class="d-flex flex-column flex-grow-1 w-100 align-center ga-4"
      >
        <v-list
          class="flex-grow-1 w-100"
          style="max-width: 800px; background: transparent"
        >
          <h2>Showing page {{ currentPage }} of {{ totalPages }}</h2>
          <v-chip-group v-model="activeFilters" multiple column="">
            <v-chip filter value="Tech">Tech</v-chip>
            <v-chip filter value="Dad Jokes">Dad Jokes</v-chip>
            <v-chip filter value="Misc">Miscellaneous</v-chip>
          </v-chip-group>
          <v-list-item v-for="post in currentlyDisplaying" :key="post.id">
            <v-card class="rounded-lg d-flex flex-column" variant="tonal">
              <v-card-title primary-title> {{ post.title }} </v-card-title>
              <v-card-text>
                {{ post.content }}
              </v-card-text>
              <div class="d-flex align-self-end mr-3 mb-2">
                <p>{{ post.likesCount }}</p>
                <v-icon
                  @click="toggleLike(post)"
                  :color="post.liked ? 'red' : 'grey'"
                  >mdi-heart</v-icon
                >
              </div>
            </v-card>
          </v-list-item>
        </v-list>
        <v-divider></v-divider>
        <v-pagination
          :length="totalPages"
          v-model="currentPage"
          :total-visible="7"
        ></v-pagination>
      </div>
    </v-main>
  </v-app>
</template>

<script setup>
import { useAuth } from "@/composables/useauth";
import { ref as dbRef, getDatabase, update } from "firebase/database";

const { logout, currentUser, user } = useAuth();

import { computed, ref, watch } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const editableFields = ref({ userName: "", bio: "" });
const updated = ref(false);
const currentInfo = ref({ userName: "", bio: "" });
watch(
  currentUser,
  (editedProfile) => {
    if (editedProfile) {
      editableFields.value = { ...editedProfile };
      currentInfo.value = { ...editedProfile };
    }
  },
  { immediate: true }
);

const allowChanges = computed(() => {
  return (
    editableFields.value.bio === currentInfo.value.bio &&
    editableFields.value.userName === currentInfo.value.userName
  );
});

async function handleLogout() {
  await logout();
  router.push("/login");
}

async function updateProfile() {
  if (!user.value) {
    return;
  }
  try {
    const db = getDatabase();
    const userRef = dbRef(db, "users/" + user.value.uid);
    await update(userRef, {
      userName: editableFields.value.userName,
      bio: editableFields.value.bio,
    });
    updated.value = true;
    setTimeout(() => {
      updated.value = false;
      ``;
    }, 3000);
  } catch (error) {
    console.log(error);
    setError("Failed to update details", "error");
    setTimeout(() => {
      clearError();
    }, 1200);
  }
  if (updated.value) {
    overlayOpen.value = false;
  }
}

const loading = ref(false);

import defaultPosts from "@/dummyData";
import { useUiStore } from "@/stores/UiStore";
const uiStore = useUiStore();
const { toogleLoading, setError, clearError } = uiStore;

async function invokeUpdate() {
  toogleLoading();
  setTimeout(async () => {
    await updateProfile();
    toogleLoading();
    setError("Succesfully updated!", "success");
    setTimeout(() => {
      clearError();
    }, 1200);
  }, 2000);
}

const overlayOpen = ref(false);

function toogleOverlay() {
  overlayOpen.value = !overlayOpen.value;
}

//display logic

const fetched = ref(false);

function toogleFetch() {
  toogleLoading();
  setTimeout(() => {
    toogleLoading();
    fetched.value = !fetched.value;
  }, 1700);
}

//filter logic
const unfilteredPosts = ref(defaultPosts);
const activeFilters = ref([]);

const posts = computed(() => {
  if (activeFilters.value.length === 0) {
    return unfilteredPosts.value;
  } else {
    return unfilteredPosts.value.filter((post) =>
      activeFilters.value.includes(post.type)
    );
  }
});

//like logic
function toggleLike(post) {
  post.liked = !post.liked;
  post.likesCount += post.liked ? 1 : -1;
}

//pagination logic

const currentPage = ref(1);
const postsPerPage = ref(5);

const totalPages = computed(() => {
  return Math.ceil(posts.value.length / postsPerPage.value);
});

const currentlyDisplaying = computed(() => {
  const startIndex = (currentPage.value - 1) * postsPerPage.value;
  const endIndex = startIndex + postsPerPage.value;
  return posts.value.slice(startIndex, endIndex);
});
</script>

<style scoped>
.overlay-background {
  background-color: #ffffff10 !important;
  z-index: 10000 !important;
}
.loading-background {
  background-color: #00000030 !important;
  z-index: 10000 !important;
}
</style>
