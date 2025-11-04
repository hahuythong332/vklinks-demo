<template>
  <div>
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-800 mb-2">Module CRM</h1>
      <p class="text-gray-600">Quản lý khách hàng và cơ hội kinh doanh</p>
    </div>

    <!-- Sub Navigation -->
    <div class="bg-white rounded-lg shadow mb-6">
      <nav class="flex space-x-1 p-2">
        <router-link 
          to="/crm"
          exact-active-class="bg-blue-600 text-white"
          class="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium"
        >
          Tổng Quan
        </router-link>
        <router-link
          to="/crm/customers"
          active-class="bg-blue-600 text-white"
          class="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium"
        >
          Khách Hàng
        </router-link>
        <router-link
          to="/crm/opportunities"
          active-class="bg-blue-600 text-white"
          class="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium"
        >
          Cơ Hội Kinh Doanh
        </router-link>
        <router-link
          to="/crm/notes"
          active-class="bg-blue-600 text-white"
          class="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium"
        >
          Ghi Chú / Lịch Hẹn
        </router-link>
        <router-link
          to="/crm/reports"
          active-class="bg-blue-600 text-white"
          class="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors font-medium"
        >
          Báo Cáo
        </router-link>
      </nav>
    </div>

    <router-view />
  </div>
</template>

<script setup>
</script>

