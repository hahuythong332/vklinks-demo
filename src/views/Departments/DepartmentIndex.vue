<template>
  <div>
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-800 mb-2">Quản Lý Phòng Ban</h1>
      <p class="text-gray-600">Quản lý và điều phối hoạt động giữa các phòng ban</p>
    </div>

    <!-- Sub Navigation -->
    <div class="bg-white rounded-lg shadow mb-6">
      <nav class="flex space-x-1 p-2 overflow-x-auto">
        <router-link
          to="/departments"
          exact-active-class="bg-purple-600 text-white"
          class="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium whitespace-nowrap"
        >
          Tổng Quan
        </router-link>
        <router-link
          to="/departments/kinh-doanh"
          active-class="bg-purple-600 text-white"
          class="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium whitespace-nowrap"
        >
          Phòng Kinh Doanh
        </router-link>
        <router-link
          to="/departments/dao-tao"
          active-class="bg-purple-600 text-white"
          class="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium whitespace-nowrap"
        >
          Phòng Đào Tạo
        </router-link>
        <router-link
          to="/departments/ke-toan"
          active-class="bg-purple-600 text-white"
          class="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium whitespace-nowrap"
        >
          Phòng Kế Toán
        </router-link>
      </nav>
    </div>

    <router-view />
  </div>
</template>

<script setup>
</script>

