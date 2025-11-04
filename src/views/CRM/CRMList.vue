<template>
  <div>
    <div class="bg-white rounded-lg shadow p-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div class="bg-blue-50 p-4 rounded-lg">
          <p class="text-sm text-gray-600 mb-1">Tổng Khách Hàng</p>
          <p class="text-2xl font-bold text-blue-600">1,234</p>
        </div>
        <div class="bg-green-50 p-4 rounded-lg">
          <p class="text-sm text-gray-600 mb-1">Cơ Hội Đang Mở</p>
          <p class="text-2xl font-bold text-green-600">56</p>
        </div>
        <div class="bg-purple-50 p-4 rounded-lg">
          <p class="text-sm text-gray-600 mb-1">Doanh Thu Tháng</p>
          <p class="text-2xl font-bold text-purple-600">2.5B VNĐ</p>
        </div>
      </div>

      <div class="border-t pt-6">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">Tổng Quan CRM</h2>
        <p class="text-gray-600 mb-4">
          Module CRM giúp bạn quản lý toàn bộ quy trình bán hàng từ khách hàng tiềm năng đến 
          đơn hàng thành công. Sử dụng các tab phía trên để truy cập các chức năng chi tiết.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div class="border border-gray-200 rounded-lg p-4">
            <h3 class="font-semibold text-gray-800 mb-2">Quản Lý Khách Hàng</h3>
            <p class="text-sm text-gray-600 mb-3">Theo dõi thông tin, lịch sử giao dịch và tương tác với khách hàng</p>
            <router-link
              to="/crm/customers"
              class="text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              Xem chi tiết →
            </router-link>
          </div>
          
          <div class="border border-gray-200 rounded-lg p-4">
            <h3 class="font-semibold text-gray-800 mb-2">Cơ Hội Kinh Doanh</h3>
            <p class="text-sm text-gray-600 mb-3">Theo dõi và quản lý pipeline bán hàng, các giai đoạn của deal</p>
            <router-link
              to="/crm/opportunities"
              class="text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              Xem chi tiết →
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

