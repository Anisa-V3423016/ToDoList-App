<script lang="ts" setup>
import PreviousButton from "./components/previousButton.vue";
import { useRouter } from "vue-router";
import { ref } from "vue";

const router = useRouter();
const name = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");

const handleRegister = () => {
  if (
    !name.value ||
    !email.value ||
    !password.value ||
    !confirmPassword.value
  ) {
    alert("Please fill in all fields.");
    return;
  }
  if (password.value !== confirmPassword.value) {
    alert("Passwords do not match.");
    return;
  }
  //register successful
  alert("Registration successful! Please log in.");
  router.push("/login");
};

const goToLogin = () => {
  router.push("/login");
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-primary">
    <PreviousButton class="absolute top-0 left-0 ml-6 mt-5" />
    <div class="w-full max-w-md p-5 space-y-3 text-center">
      <h1 class="font-semibold text-xl">Welcome Onboard!</h1>
      <p class="text-sm text-secondary mt-3 mb-15">
        Let's help you meet up your task
      </p>
      <div class="w-full max-w-md">
        <form @submit.prevent="handleRegister" class="space-y-6">
          <!-- Full Name -->
          <input
            v-model="name"
            type="text"
            placeholder="Enter your full name"
            class="w-96 px-4 py-2 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            required
          />
          <!-- Email -->
          <input
            v-model="email"
            type="email"
            placeholder="Enter your email address"
            class="w-96 px-4 py-2 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            required
          />
          <!-- Create Password -->
          <input
            v-model="password"
            type="password"
            placeholder="Create a password"
            class="w-96 px-4 py-2 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            required
          />
          <!-- Confirm Password -->
          <input
            v-model="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            class="w-96 px-4 py-2 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            required
          />
          <!-- Submit Button -->
          <button
            @click="goToLogin"
            type="submit"
            class="bg-secondary px-16 py-1.5 mt-10 text-white"
          >
            Sign Up
          </button>
        </form>
        <p class="text-sm mt-8">
          Already have an account?
          <button
            @click="goToLogin"
            type="button"
            class="text-secondary font-bold"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  </div>
</template>
