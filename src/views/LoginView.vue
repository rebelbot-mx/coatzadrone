<script setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { Eye, EyeOff } from 'lucide-vue-next';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const showPassword = ref(false);

const handleLogin = async () => {
    if(!email.value || !password.value) return;
    
    const success = await authStore.login(email.value, password.value);
    if(success) {
        const redirect = route.query.redirect || '/operations';
        router.push(redirect);
    }
};
</script>

<template>
  <div class="min-h-screen bg-sitemark-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
    <div class="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center mb-8">
      <!-- Sitemark style Logo -->
      <div class="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm mb-6">
        S
      </div>
      <h2 class="text-center text-2xl font-semibold tracking-tight text-sitemark-900">
        Sign in to your account
      </h2>
    </div>

    <div class="sm:mx-auto sm:w-full sm:max-w-[400px]">
      <div class="bg-white py-8 pt-10 px-4 shadow-sm border border-sitemark-200 rounded-xl sm:px-10">
        
        <a-alert v-if="authStore.error" type="error" :message="authStore.error" show-icon class="mb-6" />

        <form class="space-y-6" @submit.prevent="handleLogin">
          <div>
            <label for="email" class="block text-sm font-medium leading-6 text-sitemark-900">Email address</label>
            <div class="mt-2">
              <input 
                id="email" 
                v-model="email" 
                name="email" 
                type="email" 
                autocomplete="email" 
                required 
                class="block w-full rounded-md border-0 py-2.5 px-3 text-sitemark-900 shadow-sm ring-1 ring-inset ring-sitemark-300 placeholder:text-sitemark-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6" />
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between">
              <label for="password" class="block text-sm font-medium leading-6 text-sitemark-900">Password</label>
              <div class="text-sm">
                <a href="#" class="font-medium text-blue-600 hover:text-blue-500">Forgot password?</a>
              </div>
            </div>
            <div class="mt-2 relative">
              <input 
                id="password" 
                v-model="password" 
                name="password" 
                :type="showPassword ? 'text' : 'password'" 
                autocomplete="current-password" 
                required 
                class="block w-full rounded-md border-0 py-2.5 px-3 pr-10 text-sitemark-900 shadow-sm ring-1 ring-inset ring-sitemark-300 placeholder:text-sitemark-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6" />
              
              <button 
                type="button" 
                @click="showPassword = !showPassword" 
                class="absolute inset-y-0 right-0 flex items-center pr-3 text-sitemark-400 hover:text-sitemark-600"
              >
                <Eye v-if="!showPassword" :size="18" />
                <EyeOff v-else :size="18" />
              </button>
            </div>
          </div>

          <div>
            <button 
              type="submit" 
              :disabled="authStore.loading"
              class="flex w-full justify-center rounded-md bg-blue-600 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50 transition-colors"
            >
              <span v-if="authStore.loading" class="mr-2">Logging in...</span>
              <span v-else>Sign in</span>
            </button>
          </div>
          
        </form>

        <div class="mt-8">
          <div class="relative">
            <div class="absolute inset-0 flex items-center" aria-hidden="true">
              <div class="w-full border-t border-sitemark-200"></div>
            </div>
            <div class="relative flex justify-center text-sm font-medium leading-6">
              <span class="bg-white px-6 text-sitemark-500">Or continue with</span>
            </div>
          </div>

          <div class="mt-6">
            <button class="flex w-full items-center justify-center gap-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-sitemark-900 shadow-sm ring-1 ring-inset ring-sitemark-300 hover:bg-sitemark-50 transition-colors">
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.4 24H0V12.6H11.4V24ZM24 24H12.6V12.6H24V24ZM11.4 11.4H0V0H11.4V11.4ZM24 11.4H12.6V0H24V11.4Z" fill="#00a4ef"/>
              </svg>
              <span class="text-sm font-medium leading-6">Microsoft</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
