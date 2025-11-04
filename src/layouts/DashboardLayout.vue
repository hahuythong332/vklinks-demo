<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed top-0 left-0 z-40 h-screen transition-transform lg:relative lg:h-auto lg:min-h-full lg:translate-x-0',
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      ]"
      class="w-64 bg-gray-800 text-white flex-shrink-0 flex flex-col"
    >
      <div class="flex items-center justify-between h-16 px-6 border-b border-gray-700">
        <h1 class="text-xl font-bold">VKLinks Admin</h1>
        <button
          @click="toggleSidebar"
          class="lg:hidden text-gray-400 hover:text-white"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav class="p-4 space-y-2">
        <router-link
          to="/dashboard"
          class="flex items-center px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          active-class="bg-blue-600"
        >
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Dashboard
        </router-link>

        <div class="pt-4">
          <p class="px-4 py-2 text-xs font-semibold text-gray-400 uppercase">MODULE CHÍNH</p>
        </div>

        <router-link
          to="/crm"
          class="flex items-center px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          active-class="bg-blue-600"
        >
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          CRM
        </router-link>

        <router-link
          to="/departments"
          class="flex items-center px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          active-class="bg-blue-600"
        >
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          Quản Lý Phòng Ban
        </router-link>

        <router-link
          to="/branches"
          class="flex items-center px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          active-class="bg-blue-600"
        >
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Quản Lý Chi Nhánh
        </router-link>
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-w-0">
      <!-- Top Navbar -->
      <header class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
        <div class="flex items-center justify-between h-16 px-6">
          <button
            @click="toggleSidebar"
            class="lg:hidden text-gray-600 hover:text-gray-900"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <div class="flex items-center space-x-4">
            <div class="hidden md:block">
              <input
                type="text"
                placeholder="Tìm kiếm..."
                class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div class="flex items-center space-x-3">
              <!-- Branch Selector -->
              <div class="relative">
                <select
                  :value="currentBranch?.id"
                  @change="handleBranchChange($event.target.value)"
                  class="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                >
                  <option v-for="branch in branches" :key="branch.id" :value="branch.id">
                    {{ branch.name }} ({{ branch.code }})
                  </option>
                </select>
              </div>
              <div class="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                A
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 p-6 overflow-auto">
        <router-view />
      </main>
    </div>

    <!-- Overlay for mobile -->
    <div
      v-if="isSidebarOpen"
      @click="toggleSidebar"
      class="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
    ></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useBranch } from '../composables/useBranch'

const { currentBranch, branches, setCurrentBranch, getCurrentBranch } = useBranch()
const isSidebarOpen = ref(false)

onMounted(() => {
  getCurrentBranch()
})

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value
}

const handleBranchChange = (branchId) => {
  const branch = branches.value.find(b => b.id === parseInt(branchId))
  if (branch) {
    setCurrentBranch(branch)
  }
}
</script>

