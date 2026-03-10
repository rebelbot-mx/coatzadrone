<script setup>
import { HelpCircle, Bell, Settings, User, LayoutDashboard, Briefcase, FileText, Anchor } from 'lucide-vue-next';
import { useRoute } from 'vue-router';

const route = useRoute();

const menuItems = [
  { name: 'Dashboards', icon: LayoutDashboard, path: '/dashboards' },
  { name: 'Operations', icon: Briefcase, path: '/operations' },
  { name: 'Documents', icon: FileText, path: '/documents' },
  { name: 'Equipment', icon: Anchor, path: '/equipment' },
];

const bottomItems = [
  { name: 'Help', icon: HelpCircle },
  { name: 'Notifications', icon: Bell },
  { name: 'Settings', icon: Settings },
  { name: 'Profile', icon: User },
];
</script>

<template>
  <div class="flex h-screen w-full bg-sitemark-50 overflow-hidden font-sans">
    
    <!-- Sidebar -->
    <aside class="w-16 flex-none bg-[#fdfdfd] border-r border-sitemark-200 flex flex-col items-center py-4 z-20 shadow-sm">
      <!-- Logo -->
      <div class="mb-8">
        <div class="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">
          S
        </div>
      </div>
      
      <!-- Top Nav -->
      <nav class="flex-1 w-full space-y-2 flex flex-col items-center">
        <router-link 
          v-for="item in menuItems" 
          :key="item.name"
          :to="item.path"
          class="w-10 h-10 rounded-md flex items-center justify-center text-sitemark-500 hover:bg-sitemark-100 hover:text-sitemark-800 transition-colors"
          :class="{ 'bg-blue-50 text-blue-600': route.path.startsWith(item.path) }"
          :title="item.name"
        >
          <component :is="item.icon" :size="20" stroke-width="1.5" />
        </router-link>
      </nav>

      <!-- Bottom Nav -->
      <nav class="w-full space-y-2 flex flex-col items-center mt-auto">
        <button 
          v-for="item in bottomItems" 
          :key="item.name"
          class="w-10 h-10 rounded-md flex items-center justify-center text-sitemark-500 hover:bg-sitemark-100 hover:text-sitemark-800 transition-colors"
          :title="item.name"
        >
          <component :is="item.icon" :size="20" stroke-width="1.5" />
        </button>
      </nav>
    </aside>

    <!-- Main Content Area -->
    <main class="flex-1 flex flex-col min-w-0 overflow-hidden">
      <!-- Global Header (Contextual updates can be done via state or slots later) -->
      <header class="h-14 bg-white border-b border-sitemark-200 flex items-center px-6 justify-between flex-none z-10">
        <div class="font-semibold text-lg text-sitemark-800" id="header-title">
          Coatzadrone
        </div>
        <div class="flex items-center space-x-3" id="header-actions">
          <!-- Will be injected per view -->
        </div>
      </header>

      <!-- View Content -->
      <div class="flex-1 overflow-auto p-6 relative">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>

  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
