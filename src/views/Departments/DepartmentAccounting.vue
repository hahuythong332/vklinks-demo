<template>
  <div>
    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200">
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-2xl font-semibold text-gray-800">Phòng Kế Toán</h2>
            <p class="text-gray-600 mt-1">Quản lý tài chính, kế toán và thanh toán</p>
          </div>
          <button class="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            + Thêm Giao Dịch
          </button>
        </div>
      </div>

      <div class="p-6">
        <!-- Stats -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div class="bg-yellow-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Tổng Nhân Viên</p>
            <p class="text-2xl font-bold text-yellow-600">12</p>
          </div>
          <div class="bg-green-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Doanh Thu Tháng</p>
            <p class="text-2xl font-bold text-green-600">2.5B</p>
          </div>
          <div class="bg-red-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Chi Phí Tháng</p>
            <p class="text-2xl font-bold text-red-600">1.2B</p>
          </div>
          <div class="bg-blue-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Lợi Nhuận</p>
            <p class="text-2xl font-bold text-blue-600">1.3B</p>
          </div>
        </div>

        <!-- Tabs -->
        <div class="border-b border-gray-200 mb-6">
          <nav class="flex space-x-8">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                'py-4 px-1 border-b-2 font-medium text-sm',
                activeTab === tab.id
                  ? 'border-yellow-500 text-yellow-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              {{ tab.name }}
            </button>
          </nav>
        </div>

        <!-- Content -->
        <div v-if="activeTab === 'transactions'">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mã Giao Dịch
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Loại
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mô Tả
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Số Tiền
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ngày
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trạng Thái
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="transaction in transactions" :key="transaction.id" class="hover:bg-gray-50">
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    #{{ transaction.code }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 py-1 text-xs font-semibold rounded-full" :class="transaction.type === 'Thu' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'">
                      {{ transaction.type }}
                    </span>
                  </td>
                  <td class="px-6 py-4 text-sm text-gray-500">
                    {{ transaction.description }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold" :class="transaction.type === 'Thu' ? 'text-green-600' : 'text-red-600'">
                    {{ transaction.amount }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ transaction.date }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      {{ transaction.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="activeTab === 'budget'">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-gray-50 rounded-lg p-6">
              <h3 class="text-lg font-semibold text-gray-800 mb-4">Ngân Sách Theo Phòng Ban</h3>
              <div class="space-y-4">
                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span class="text-gray-600">Phòng Kinh Doanh</span>
                    <span class="font-semibold text-gray-800">500M / 600M</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-500 h-2 rounded-full" style="width: 83%"></div>
                  </div>
                </div>
                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span class="text-gray-600">Phòng Đào Tạo</span>
                    <span class="font-semibold text-gray-800">200M / 300M</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-green-500 h-2 rounded-full" style="width: 67%"></div>
                  </div>
                </div>
                <div>
                  <div class="flex justify-between text-sm mb-1">
                    <span class="text-gray-600">Phòng Kế Toán</span>
                    <span class="font-semibold text-gray-800">150M / 200M</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-yellow-500 h-2 rounded-full" style="width: 75%"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-gray-50 rounded-lg p-6">
              <h3 class="text-lg font-semibold text-gray-800 mb-4">Tổng Hợp Tài Chính</h3>
              <div class="space-y-4">
                <div class="flex justify-between items-center p-4 bg-white rounded-lg">
                  <span class="text-gray-600">Tổng Doanh Thu</span>
                  <span class="text-xl font-bold text-green-600">10.5B VNĐ</span>
                </div>
                <div class="flex justify-between items-center p-4 bg-white rounded-lg">
                  <span class="text-gray-600">Tổng Chi Phí</span>
                  <span class="text-xl font-bold text-red-600">5.2B VNĐ</span>
                </div>
                <div class="flex justify-between items-center p-4 bg-white rounded-lg">
                  <span class="text-gray-600">Lợi Nhuận Ròng</span>
                  <span class="text-xl font-bold text-blue-600">5.3B VNĐ</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="activeTab === 'staff'">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="member in staff"
              :key="member.id"
              class="bg-gray-50 rounded-lg p-4 border border-gray-200"
            >
              <div class="flex items-center space-x-3 mb-3">
                <div class="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <span class="text-yellow-600 font-semibold">{{ member.name.charAt(0) }}</span>
                </div>
                <div>
                  <p class="font-medium text-gray-800">{{ member.name }}</p>
                  <p class="text-sm text-gray-500">{{ member.position }}</p>
                </div>
              </div>
              <div class="text-sm text-gray-600">
                <p>Email: {{ member.email }}</p>
                <p>Phone: {{ member.phone }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('transactions')

const tabs = [
  { id: 'transactions', name: 'Giao Dịch' },
  { id: 'budget', name: 'Ngân Sách' },
  { id: 'staff', name: 'Nhân Viên' }
]

const transactions = ref([
  {
    id: 1,
    code: 'TXN001',
    type: 'Thu',
    description: 'Thanh toán từ Công ty ABC',
    amount: '200,000,000 VNĐ',
    date: '15/01/2024',
    status: 'Hoàn thành'
  },
  {
    id: 2,
    code: 'TXN002',
    type: 'Chi',
    description: 'Lương tháng 1/2024',
    amount: '500,000,000 VNĐ',
    date: '10/01/2024',
    status: 'Hoàn thành'
  },
  {
    id: 3,
    code: 'TXN003',
    type: 'Thu',
    description: 'Thanh toán từ Công ty XYZ',
    amount: '150,000,000 VNĐ',
    date: '12/01/2024',
    status: 'Hoàn thành'
  },
  {
    id: 4,
    code: 'TXN004',
    type: 'Chi',
    description: 'Chi phí văn phòng',
    amount: '50,000,000 VNĐ',
    date: '08/01/2024',
    status: 'Hoàn thành'
  }
])

const staff = ref([
  {
    id: 1,
    name: 'Nguyễn Văn A',
    position: 'Trưởng phòng',
    email: 'nguyenvana@company.com',
    phone: '0901234567'
  },
  {
    id: 2,
    name: 'Trần Thị B',
    position: 'Kế toán viên',
    email: 'tranthib@company.com',
    phone: '0907654321'
  },
  {
    id: 3,
    name: 'Lê Văn C',
    position: 'Kế toán viên',
    email: 'levanc@company.com',
    phone: '0912345678'
  }
])
</script>

