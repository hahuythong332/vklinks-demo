<template>
  <div>
    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200">
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-2xl font-semibold text-gray-800">Phòng Kinh Doanh</h2>
            <p class="text-gray-600 mt-1">Quản lý hoạt động bán hàng và chăm sóc khách hàng</p>
          </div>
          <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            + Thêm Dự Án
          </button>
        </div>
      </div>

      <div class="p-6">
        <!-- Stats -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div class="bg-blue-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Tổng Nhân Viên</p>
            <p class="text-2xl font-bold text-blue-600">15</p>
          </div>
          <div class="bg-green-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Dự Án Đang Thực Hiện</p>
            <p class="text-2xl font-bold text-green-600">8</p>
          </div>
          <div class="bg-purple-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Doanh Thu Tháng</p>
            <p class="text-2xl font-bold text-purple-600">2.5B</p>
          </div>
          <div class="bg-yellow-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Hợp Đồng Mới</p>
            <p class="text-2xl font-bold text-yellow-600">12</p>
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
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              {{ tab.name }}
            </button>
          </nav>
        </div>

        <!-- Content -->
        <div v-if="activeTab === 'projects'">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tên Dự Án
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Khách Hàng
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trạng Thái
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Giá Trị
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Người Phụ Trách
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hành Động
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="project in projects" :key="project.id" class="hover:bg-gray-50">
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {{ project.name }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ project.customer }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 py-1 text-xs font-semibold rounded-full" :class="getStatusColor(project.status)">
                      {{ project.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {{ project.value }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ project.manager }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button class="text-blue-600 hover:text-blue-900 mr-3">Chi tiết</button>
                    <button class="text-green-600 hover:text-green-900">Cập nhật</button>
                  </td>
                </tr>
              </tbody>
            </table>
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
                <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span class="text-blue-600 font-semibold">{{ member.name.charAt(0) }}</span>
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

        <div v-if="activeTab === 'reports'">
          <div class="bg-gray-50 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Báo Cáo Hiệu Suất</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p class="text-sm text-gray-600 mb-2">Doanh Thu Theo Quý</p>
                <div class="space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Q1</span>
                    <div class="flex-1 mx-4 bg-gray-200 rounded-full h-2">
                      <div class="bg-blue-500 h-2 rounded-full" style="width: 70%"></div>
                    </div>
                    <span class="text-sm font-semibold text-gray-800">7.5B</span>
                  </div>
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-600">Q2</span>
                    <div class="flex-1 mx-4 bg-gray-200 rounded-full h-2">
                      <div class="bg-green-500 h-2 rounded-full" style="width: 85%"></div>
                    </div>
                    <span class="text-sm font-semibold text-gray-800">8.5B</span>
                  </div>
                </div>
              </div>
              <div>
                <p class="text-sm text-gray-600 mb-2">Tỷ Lệ Hoàn Thành Dự Án</p>
                <div class="text-3xl font-bold text-blue-600">92%</div>
                <p class="text-sm text-gray-500 mt-2">Tăng 5% so với quý trước</p>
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

const activeTab = ref('projects')

const tabs = [
  { id: 'projects', name: 'Dự Án' },
  { id: 'staff', name: 'Nhân Viên' },
  { id: 'reports', name: 'Báo Cáo' }
]

const projects = ref([
  {
    id: 1,
    name: 'Website Thương Mại Điện Tử',
    customer: 'Công ty ABC',
    status: 'Đang thực hiện',
    value: '200,000,000 VNĐ',
    manager: 'Nguyễn Văn A'
  },
  {
    id: 2,
    name: 'Hệ Thống Quản Lý',
    customer: 'Công ty XYZ',
    status: 'Đang thực hiện',
    value: '500,000,000 VNĐ',
    manager: 'Trần Thị B'
  },
  {
    id: 3,
    name: 'Mobile App',
    customer: 'Startup Tech',
    status: 'Hoàn thành',
    value: '150,000,000 VNĐ',
    manager: 'Lê Văn C'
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
    position: 'Nhân viên kinh doanh',
    email: 'tranthib@company.com',
    phone: '0907654321'
  },
  {
    id: 3,
    name: 'Lê Văn C',
    position: 'Nhân viên kinh doanh',
    email: 'levanc@company.com',
    phone: '0912345678'
  }
])

const getStatusColor = (status) => {
  const colors = {
    'Đang thực hiện': 'bg-blue-100 text-blue-800',
    'Hoàn thành': 'bg-green-100 text-green-800',
    'Tạm dừng': 'bg-yellow-100 text-yellow-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}
</script>

