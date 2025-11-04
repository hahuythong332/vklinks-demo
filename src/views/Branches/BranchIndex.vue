<template>
  <div>
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-800 mb-2">Quản Lý Chi Nhánh</h1>
      <p class="text-gray-600">Quản lý các chi nhánh trong hệ thống</p>
    </div>

    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200 flex justify-between items-center">
        <h2 class="text-2xl font-semibold text-gray-800">Danh Sách Chi Nhánh</h2>
        <button
          @click="openBranchModal()"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          + Thêm Chi Nhánh
        </button>
      </div>

      <div class="p-6">
        <!-- Search -->
        <div class="mb-6">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Tìm kiếm chi nhánh..."
            class="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <!-- Branches Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="branch in filteredBranches"
            :key="branch.id"
            class="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div class="flex justify-between items-start mb-4">
              <div>
                <h3 class="text-xl font-semibold text-gray-800">{{ branch.name }}</h3>
                <p class="text-sm text-gray-500 mt-1">{{ branch.code }}</p>
              </div>
              <span
                class="px-2 py-1 text-xs font-semibold rounded-full"
                :class="branch.status === 'Hoạt động' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'"
              >
                {{ branch.status }}
              </span>
            </div>
            
            <div class="space-y-2 text-sm text-gray-600 mb-4">
              <p><span class="font-medium">Địa chỉ:</span> {{ branch.address }}</p>
              <p><span class="font-medium">Điện thoại:</span> {{ branch.phone }}</p>
              <p><span class="font-medium">Email:</span> {{ branch.email }}</p>
              <p><span class="font-medium">Người quản lý:</span> {{ branch.manager }}</p>
            </div>

            <div class="flex space-x-2 pt-4 border-t">
              <button
                @click="openBranchModal(branch)"
                class="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
              >
                Sửa
              </button>
              <button
                @click="viewBranchDetails(branch)"
                class="flex-1 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
              >
                Chi tiết
              </button>
              <button
                @click="deleteBranch(branch.id)"
                class="px-3 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>

        <div v-if="filteredBranches.length === 0" class="text-center text-gray-500 py-12">
          <p>Không tìm thấy chi nhánh nào</p>
        </div>
      </div>
    </div>

    <!-- Branch Modal -->
    <div
      v-if="showBranchModal"
      class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      @click.self="closeBranchModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-semibold text-gray-800">
            {{ editingBranch ? 'Sửa Chi Nhánh' : 'Thêm Chi Nhánh Mới' }}
          </h3>
        </div>
        <form @submit.prevent="saveBranch" class="p-6 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Tên Chi Nhánh *</label>
              <input
                v-model="branchForm.name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Mã Chi Nhánh *</label>
              <input
                v-model="branchForm.code"
                type="text"
                required
                placeholder="VD: HN, HP"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Địa Chỉ *</label>
              <input
                v-model="branchForm.address"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Điện Thoại *</label>
              <input
                v-model="branchForm.phone"
                type="tel"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input
                v-model="branchForm.email"
                type="email"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Người Quản Lý *</label>
              <input
                v-model="branchForm.manager"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Trạng Thái</label>
              <select
                v-model="branchForm.status"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Hoạt động">Hoạt động</option>
                <option value="Tạm dừng">Tạm dừng</option>
                <option value="Đóng cửa">Đóng cửa</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Ghi Chú</label>
            <textarea
              v-model="branchForm.notes"
              rows="3"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <div class="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              @click="closeBranchModal"
              class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {{ editingBranch ? 'Cập Nhật' : 'Tạo Mới' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Branch Details Modal -->
    <div
      v-if="showDetailsModal && selectedBranch"
      class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      @click.self="closeDetailsModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 class="text-xl font-semibold text-gray-800">Chi Tiết Chi Nhánh</h3>
          <button
            @click="closeDetailsModal"
            class="text-gray-400 hover:text-gray-600"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 class="font-semibold text-gray-700 mb-3">Thông Tin Cơ Bản</h4>
              <div class="space-y-2 text-sm">
                <p><span class="font-medium">Tên:</span> {{ selectedBranch.name }}</p>
                <p><span class="font-medium">Mã:</span> {{ selectedBranch.code }}</p>
                <p><span class="font-medium">Địa chỉ:</span> {{ selectedBranch.address }}</p>
                <p><span class="font-medium">Điện thoại:</span> {{ selectedBranch.phone }}</p>
                <p><span class="font-medium">Email:</span> {{ selectedBranch.email }}</p>
                <p><span class="font-medium">Người quản lý:</span> {{ selectedBranch.manager }}</p>
                <p><span class="font-medium">Trạng thái:</span> {{ selectedBranch.status }}</p>
              </div>
            </div>
            <div>
              <h4 class="font-semibold text-gray-700 mb-3">Thống Kê</h4>
              <div class="space-y-3">
                <div class="bg-blue-50 p-4 rounded-lg">
                  <p class="text-sm text-gray-600 mb-1">Tổng Nhân Viên</p>
                  <p class="text-2xl font-bold text-blue-600">{{ selectedBranch.stats?.totalEmployees || 0 }}</p>
                </div>
                <div class="bg-green-50 p-4 rounded-lg">
                  <p class="text-sm text-gray-600 mb-1">Tổng Khách Hàng</p>
                  <p class="text-2xl font-bold text-green-600">{{ selectedBranch.stats?.totalCustomers || 0 }}</p>
                </div>
                <div class="bg-purple-50 p-4 rounded-lg">
                  <p class="text-sm text-gray-600 mb-1">Cơ Hội Kinh Doanh</p>
                  <p class="text-2xl font-bold text-purple-600">{{ selectedBranch.stats?.totalOpportunities || 0 }}</p>
                </div>
              </div>
            </div>
          </div>
          <div v-if="selectedBranch.notes" class="mt-6 pt-6 border-t">
            <h4 class="font-semibold text-gray-700 mb-2">Ghi Chú</h4>
            <p class="text-sm text-gray-600">{{ selectedBranch.notes }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const branches = ref([
  {
    id: 1,
    name: 'Chi Nhánh Hà Nội',
    code: 'HN',
    address: '123 Đường ABC, Quận Hoàn Kiếm, Hà Nội',
    phone: '0241234567',
    email: 'hanoi@company.com',
    manager: 'Nguyễn Văn A',
    status: 'Hoạt động',
    notes: 'Chi nhánh chính tại miền Bắc',
    stats: {
      totalEmployees: 45,
      totalCustomers: 234,
      totalOpportunities: 12
    }
  },
  {
    id: 2,
    name: 'Chi Nhánh Hải Phòng',
    code: 'HP',
    address: '456 Đường XYZ, Quận Hải An, Hải Phòng',
    phone: '0225123456',
    email: 'haiphong@company.com',
    manager: 'Trần Thị B',
    status: 'Hoạt động',
    notes: 'Chi nhánh tại miền Bắc',
    stats: {
      totalEmployees: 28,
      totalCustomers: 156,
      totalOpportunities: 8
    }
  }
])

const searchQuery = ref('')
const showBranchModal = ref(false)
const showDetailsModal = ref(false)
const editingBranch = ref(null)
const selectedBranch = ref(null)

const branchForm = ref({
  name: '',
  code: '',
  address: '',
  phone: '',
  email: '',
  manager: '',
  status: 'Hoạt động',
  notes: ''
})

const filteredBranches = computed(() => {
  if (!searchQuery.value) return branches.value
  const query = searchQuery.value.toLowerCase()
  return branches.value.filter(branch =>
    branch.name.toLowerCase().includes(query) ||
    branch.code.toLowerCase().includes(query) ||
    branch.address.toLowerCase().includes(query)
  )
})

const openBranchModal = (branch = null) => {
  editingBranch.value = branch
  if (branch) {
    branchForm.value = { ...branch }
  } else {
    branchForm.value = {
      name: '',
      code: '',
      address: '',
      phone: '',
      email: '',
      manager: '',
      status: 'Hoạt động',
      notes: ''
    }
  }
  showBranchModal.value = true
}

const closeBranchModal = () => {
  showBranchModal.value = false
  editingBranch.value = null
  branchForm.value = {
    name: '',
    code: '',
    address: '',
    phone: '',
    email: '',
    manager: '',
    status: 'Hoạt động',
    notes: ''
  }
}

const saveBranch = () => {
  if (editingBranch.value) {
    const index = branches.value.findIndex(b => b.id === editingBranch.value.id)
    if (index !== -1) {
      branches.value[index] = {
        ...branches.value[index],
        ...branchForm.value
      }
    }
  } else {
    branches.value.push({
      id: branches.value.length + 1,
      ...branchForm.value,
      stats: {
        totalEmployees: 0,
        totalCustomers: 0,
        totalOpportunities: 0
      }
    })
  }
  closeBranchModal()
}

const deleteBranch = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa chi nhánh này?')) {
    const index = branches.value.findIndex(b => b.id === id)
    if (index !== -1) {
      branches.value.splice(index, 1)
    }
  }
}

const viewBranchDetails = (branch) => {
  selectedBranch.value = { ...branch }
  showDetailsModal.value = true
}

const closeDetailsModal = () => {
  showDetailsModal.value = false
  selectedBranch.value = null
}
</script>

