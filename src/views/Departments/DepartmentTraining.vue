<template>
  <div>
    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200">
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-2xl font-semibold text-gray-800">Phòng Đào Tạo</h2>
            <p class="text-gray-600 mt-1">Quản lý các khóa học và chương trình đào tạo</p>
          </div>
          <button class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            + Tạo Khóa Học
          </button>
        </div>
      </div>

      <div class="p-6">
        <!-- Stats -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div class="bg-green-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Tổng Nhân Viên</p>
            <p class="text-2xl font-bold text-green-600">8</p>
          </div>
          <div class="bg-blue-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Khóa Học Đang Mở</p>
            <p class="text-2xl font-bold text-blue-600">12</p>
          </div>
          <div class="bg-purple-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Học Viên Đang Học</p>
            <p class="text-2xl font-bold text-purple-600">156</p>
          </div>
          <div class="bg-yellow-50 p-4 rounded-lg">
            <p class="text-sm text-gray-600 mb-1">Tỷ Lệ Hoàn Thành</p>
            <p class="text-2xl font-bold text-yellow-600">85%</p>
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
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              {{ tab.name }}
            </button>
          </nav>
        </div>

        <!-- Content -->
        <div v-if="activeTab === 'courses'">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="course in courses"
              :key="course.id"
              class="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-semibold text-gray-800">{{ course.name }}</h3>
                <span class="px-2 py-1 text-xs font-semibold rounded-full" :class="getStatusColor(course.status)">
                  {{ course.status }}
                </span>
              </div>
              <p class="text-sm text-gray-600 mb-4">{{ course.description }}</p>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-gray-600">Học viên:</span>
                  <span class="font-semibold text-gray-800">{{ course.students }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Thời lượng:</span>
                  <span class="font-semibold text-gray-800">{{ course.duration }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Giảng viên:</span>
                  <span class="font-semibold text-gray-800">{{ course.instructor }}</span>
                </div>
              </div>
              <div class="mt-4 flex space-x-2">
                <button class="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Chi tiết
                </button>
                <button class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                  Sửa
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="activeTab === 'students'">
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Học Viên
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Khóa Học
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tiến Độ
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Điểm Số
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trạng Thái
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="student in students" :key="student.id" class="hover:bg-gray-50">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <span class="text-green-600 font-semibold">{{ student.name.charAt(0) }}</span>
                      </div>
                      <div class="text-sm font-medium text-gray-900">{{ student.name }}</div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ student.course }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div class="w-32 bg-gray-200 rounded-full h-2 mr-2">
                        <div class="bg-green-500 h-2 rounded-full" :style="{ width: student.progress + '%' }"></div>
                      </div>
                      <span class="text-sm text-gray-600">{{ student.progress }}%</span>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {{ student.score }}/10
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      {{ student.status }}
                    </span>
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
                <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span class="text-green-600 font-semibold">{{ member.name.charAt(0) }}</span>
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

const activeTab = ref('courses')

const tabs = [
  { id: 'courses', name: 'Khóa Học' },
  { id: 'students', name: 'Học Viên' },
  { id: 'staff', name: 'Nhân Viên' }
]

const courses = ref([
  {
    id: 1,
    name: 'Vue.js Advanced',
    description: 'Khóa học nâng cao về Vue.js và các pattern phức tạp',
    status: 'Đang mở',
    students: 25,
    duration: '40 giờ',
    instructor: 'Nguyễn Văn A'
  },
  {
    id: 2,
    name: 'React Masterclass',
    description: 'Học React từ cơ bản đến nâng cao',
    status: 'Đang mở',
    students: 30,
    duration: '50 giờ',
    instructor: 'Trần Thị B'
  },
  {
    id: 3,
    name: 'Node.js Backend',
    description: 'Xây dựng backend với Node.js và Express',
    status: 'Sắp mở',
    students: 0,
    duration: '45 giờ',
    instructor: 'Lê Văn C'
  }
])

const students = ref([
  {
    id: 1,
    name: 'Phạm Văn D',
    course: 'Vue.js Advanced',
    progress: 75,
    score: 8.5,
    status: 'Đang học'
  },
  {
    id: 2,
    name: 'Hoàng Thị E',
    course: 'React Masterclass',
    progress: 60,
    score: 8.0,
    status: 'Đang học'
  },
  {
    id: 3,
    name: 'Đỗ Văn F',
    course: 'Vue.js Advanced',
    progress: 100,
    score: 9.5,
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
    position: 'Giảng viên',
    email: 'tranthib@company.com',
    phone: '0907654321'
  }
])

const getStatusColor = (status) => {
  const colors = {
    'Đang mở': 'bg-green-100 text-green-800',
    'Sắp mở': 'bg-yellow-100 text-yellow-800',
    'Đã kết thúc': 'bg-gray-100 text-gray-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}
</script>

