<template>
  <div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-800">Phòng Kinh Doanh</h3>
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-800 mb-2">15</p>
        <p class="text-sm text-gray-600">Nhân viên</p>
        <router-link
          to="/departments/kinh-doanh"
          class="text-blue-600 hover:text-blue-700 text-sm font-medium mt-4 inline-block"
        >
          Xem chi tiết →
        </router-link>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-800">Phòng Đào Tạo</h3>
          <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-800 mb-2">8</p>
        <p class="text-sm text-gray-600">Nhân viên</p>
        <router-link
          to="/departments/dao-tao"
          class="text-green-600 hover:text-green-700 text-sm font-medium mt-4 inline-block"
        >
          Xem chi tiết →
        </router-link>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-800">Phòng Kế Toán</h3>
          <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <p class="text-3xl font-bold text-gray-800 mb-2">12</p>
        <p class="text-sm text-gray-600">Nhân viên</p>
        <router-link
          to="/departments/ke-toan"
          class="text-yellow-600 hover:text-yellow-700 text-sm font-medium mt-4 inline-block"
        >
          Xem chi tiết →
        </router-link>
      </div>
    </div>

    <div class="bg-white rounded-lg shadow p-6">
      <h2 class="text-xl font-semibold text-gray-800 mb-4">Hoạt Động Gần Đây</h2>
      <div class="space-y-4">
        <div class="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
          <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span class="text-blue-600 font-semibold">KD</span>
          </div>
          <div class="flex-1">
            <p class="font-medium text-gray-800">Phòng Kinh Doanh đã tạo hợp đồng mới</p>
            <p class="text-sm text-gray-500 mt-1">Hợp đồng #1234 - Công ty ABC - 2 giờ trước</p>
          </div>
        </div>
        
        <div class="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
          <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <span class="text-green-600 font-semibold">ĐT</span>
          </div>
          <div class="flex-1">
            <p class="font-medium text-gray-800">Phòng Đào Tạo đã hoàn thành khóa học</p>
            <p class="text-sm text-gray-500 mt-1">Khóa học "Vue.js Advanced" - 5 giờ trước</p>
          </div>
        </div>
        
        <div class="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
          <div class="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
            <span class="text-yellow-600 font-semibold">KT</span>
          </div>
          <div class="flex-1">
            <p class="font-medium text-gray-800">Phòng Kế Toán đã xử lý thanh toán</p>
            <p class="text-sm text-gray-500 mt-1">Thanh toán #5678 - 50,000,000 VNĐ - 1 ngày trước</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

