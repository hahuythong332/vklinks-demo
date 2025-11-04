<template>
  <div>
    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200">
        <h2 class="text-2xl font-semibold text-gray-800">Báo Cáo CRM</h2>
      </div>

      <div class="p-6">
        <!-- Filter Options -->
        <div class="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <select class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Tháng này</option>
            <option>Tháng trước</option>
            <option>Quý này</option>
            <option>Năm nay</option>
          </select>
          <select class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Tất cả nhân viên</option>
            <option>Nguyễn Văn A</option>
            <option>Trần Thị B</option>
          </select>
          <select class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Tất cả sản phẩm</option>
            <option>Sản phẩm A</option>
            <option>Sản phẩm B</option>
          </select>
          <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            Xuất Báo Cáo
          </button>
        </div>

        <!-- Charts and Stats -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div class="bg-gray-50 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Doanh Thu Theo Tháng</h3>
            <div class="h-64 flex items-end justify-between space-x-2">
              <div class="flex-1 flex flex-col items-center">
                <div class="w-full bg-blue-500 rounded-t mb-2" style="height: 60%"></div>
                <span class="text-xs text-gray-600">Tháng 1</span>
                <span class="text-sm font-semibold text-gray-800">2.5B</span>
              </div>
              <div class="flex-1 flex flex-col items-center">
                <div class="w-full bg-blue-500 rounded-t mb-2" style="height: 80%"></div>
                <span class="text-xs text-gray-600">Tháng 2</span>
                <span class="text-sm font-semibold text-gray-800">3.2B</span>
              </div>
              <div class="flex-1 flex flex-col items-center">
                <div class="w-full bg-blue-500 rounded-t mb-2" style="height: 45%"></div>
                <span class="text-xs text-gray-600">Tháng 3</span>
                <span class="text-sm font-semibold text-gray-800">1.8B</span>
              </div>
              <div class="flex-1 flex flex-col items-center">
                <div class="w-full bg-blue-500 rounded-t mb-2" style="height: 70%"></div>
                <span class="text-xs text-gray-600">Tháng 4</span>
                <span class="text-sm font-semibold text-gray-800">2.9B</span>
              </div>
            </div>
          </div>

          <div class="bg-gray-50 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Tỷ Lệ Chuyển Đổi</h3>
            <div class="space-y-4">
              <div>
                <div class="flex justify-between text-sm mb-1">
                  <span class="text-gray-600">Liên Hệ → Đề Xuất</span>
                  <span class="font-semibold text-gray-800">45%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div class="bg-blue-500 h-2 rounded-full" style="width: 45%"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between text-sm mb-1">
                  <span class="text-gray-600">Đề Xuất → Đàm Phán</span>
                  <span class="font-semibold text-gray-800">60%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div class="bg-green-500 h-2 rounded-full" style="width: 60%"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between text-sm mb-1">
                  <span class="text-gray-600">Đàm Phán → Ký Hợp Đồng</span>
                  <span class="font-semibold text-gray-800">35%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div class="bg-purple-500 h-2 rounded-full" style="width: 35%"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Summary Table -->
        <div class="bg-gray-50 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Tổng Hợp</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="text-center">
              <p class="text-2xl font-bold text-blue-600">1,234</p>
              <p class="text-sm text-gray-600 mt-1">Tổng Khách Hàng</p>
            </div>
            <div class="text-center">
              <p class="text-2xl font-bold text-green-600">56</p>
              <p class="text-sm text-gray-600 mt-1">Cơ Hội Đang Mở</p>
            </div>
            <div class="text-center">
              <p class="text-2xl font-bold text-purple-600">23</p>
              <p class="text-sm text-gray-600 mt-1">Đã Ký Hợp Đồng</p>
            </div>
            <div class="text-center">
              <p class="text-2xl font-bold text-yellow-600">10.5B</p>
              <p class="text-sm text-gray-600 mt-1">Tổng Doanh Thu</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

