<template>
  <div>
    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200 flex justify-between items-center">
        <h2 class="text-2xl font-semibold text-gray-800">Cơ Hội Kinh Doanh</h2>
        <button
          @click="openOpportunityModal()"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          + Tạo Cơ Hội Mới
        </button>
      </div>

      <div class="p-6">
        <!-- Pipeline View -->
        <div class="mb-6">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Pipeline View</h3>
          <div class="flex space-x-4 overflow-x-auto pb-4">
            <div
              v-for="stage in pipelineStages"
              :key="stage.id"
              class="flex-shrink-0 w-64 bg-gray-50 rounded-lg p-4"
            >
              <div class="flex justify-between items-center mb-3">
                <h4 class="font-semibold text-gray-800">{{ stage.name }}</h4>
                <span class="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                  {{ getOpportunitiesByStage(stage.id).length }}
                </span>
              </div>
              <div class="space-y-2 min-h-[100px]">
                <div
                  v-for="opportunity in getOpportunitiesByStage(stage.id)"
                  :key="opportunity.id"
                  @click="viewOpportunityDetails(opportunity)"
                  class="bg-white rounded p-3 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                >
                  <p class="font-medium text-sm text-gray-800">{{ opportunity.name }}</p>
                  <p class="text-xs text-gray-500 mt-1">{{ opportunity.company }}</p>
                  <p class="text-sm font-semibold text-blue-600 mt-2">{{ formatCurrency(opportunity.value) }}</p>
                  <div class="mt-2">
                    <span class="text-xs text-gray-500">{{ opportunity.expectedCloseDate }}</span>
                  </div>
                </div>
                <div v-if="getOpportunitiesByStage(stage.id).length === 0" class="text-center text-gray-400 text-sm py-4">
                  Trống
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Detailed Table -->
        <div class="border-t pt-6">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Danh Sách Chi Tiết</h3>
          <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tên Cơ Hội
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Công Ty
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Giai Đoạn
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Giá Trị
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ngày Tạo
                  </th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hành Động
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="opp in opportunities" :key="opp.id" class="hover:bg-gray-50">
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {{ opp.name }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ opp.company }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <select
                      :value="opp.stageId"
                      @change="updateStage(opp.id, $event.target.value)"
                      class="text-xs font-semibold rounded-full px-2 py-1 border-0"
                      :class="getStageColor(opp.stageId)"
                    >
                      <option v-for="stage in pipelineStages" :key="stage.id" :value="stage.id">
                        {{ stage.name }}
                      </option>
                    </select>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {{ formatCurrency(opp.value) }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ formatDate(opp.createdDate) }}
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      @click="openOpportunityModal(opp)"
                      class="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      Sửa
                    </button>
                    <button
                      @click="viewOpportunityDetails(opp)"
                      class="text-green-600 hover:text-green-900 mr-3"
                    >
                      Chi tiết
                    </button>
                    <button
                      @click="deleteOpportunity(opp.id)"
                      class="text-red-600 hover:text-red-900"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <!-- Opportunity Modal -->
    <div
      v-if="showOpportunityModal"
      class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      @click.self="closeOpportunityModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-semibold text-gray-800">
            {{ editingOpportunity ? 'Sửa Cơ Hội' : 'Tạo Cơ Hội Mới' }}
          </h3>
        </div>
        <form @submit.prevent="saveOpportunity" class="p-6 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Tên Cơ Hội *</label>
              <input
                v-model="opportunityForm.name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Công Ty *</label>
              <input
                v-model="opportunityForm.company"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Giai Đoạn *</label>
              <select
                v-model="opportunityForm.stageId"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option v-for="stage in pipelineStages" :key="stage.id" :value="stage.id">
                  {{ stage.name }}
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Giá Trị (VNĐ) *</label>
              <input
                v-model.number="opportunityForm.value"
                type="number"
                required
                min="0"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ngày Dự Kiến Đóng *</label>
              <input
                v-model="opportunityForm.expectedCloseDate"
                type="date"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Xác Suất Thành Công (%)</label>
              <input
                v-model.number="opportunityForm.probability"
                type="number"
                min="0"
                max="100"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mô Tả</label>
            <textarea
              v-model="opportunityForm.description"
              rows="3"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <div class="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              @click="closeOpportunityModal"
              class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {{ editingOpportunity ? 'Cập Nhật' : 'Tạo Mới' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Opportunity Details Modal -->
    <div
      v-if="showDetailsModal && selectedOpportunity"
      class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      @click.self="closeDetailsModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 class="text-xl font-semibold text-gray-800">Chi Tiết Cơ Hội</h3>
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
              <h4 class="font-semibold text-gray-700 mb-2">Thông Tin Cơ Hội</h4>
              <div class="space-y-2 text-sm">
                <p><span class="font-medium">Tên:</span> {{ selectedOpportunity.name }}</p>
                <p><span class="font-medium">Công ty:</span> {{ selectedOpportunity.company }}</p>
                <p><span class="font-medium">Giai đoạn:</span> {{ getStageName(selectedOpportunity.stageId) }}</p>
                <p><span class="font-medium">Giá trị:</span> {{ formatCurrency(selectedOpportunity.value) }}</p>
                <p><span class="font-medium">Xác suất:</span> {{ selectedOpportunity.probability || 0 }}%</p>
                <p><span class="font-medium">Ngày dự kiến đóng:</span> {{ formatDate(selectedOpportunity.expectedCloseDate) }}</p>
                <p><span class="font-medium">Ngày tạo:</span> {{ formatDate(selectedOpportunity.createdDate) }}</p>
              </div>
            </div>
            <div>
              <h4 class="font-semibold text-gray-700 mb-2">Mô Tả</h4>
              <p class="text-sm text-gray-600">{{ selectedOpportunity.description || 'Không có mô tả' }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const pipelineStages = ref([
  { id: 1, name: 'Liên Hệ', order: 1 },
  { id: 2, name: 'Đề Xuất', order: 2 },
  { id: 3, name: 'Đàm Phán', order: 3 },
  { id: 4, name: 'Ký Hợp Đồng', order: 4 }
])

const opportunities = ref([
  {
    id: 1,
    name: 'Nộp hồ sơ du học Nhật Bản',
    company: 'Trung tâm Tư vấn Du học Sakura',
    stageId: 1,
    value: 300000000,
    probability: 40,
    expectedCloseDate: '2024-05-20',
    createdDate: new Date('2024-03-01'),
    description: 'Học sinh muốn đăng ký học đại học tại Tokyo, Nhật Bản'
  },
  {
    id: 2,
    name: 'Du học Hàn Quốc kỳ Thu 2024',
    company: 'Công ty Du học K-Study',
    stageId: 2,
    value: 200000000,
    probability: 55,
    expectedCloseDate: '2024-07-10',
    createdDate: new Date('2024-03-11'),
    description: 'Xử lý hồ sơ du học trường Đại học Yonsei, Hàn Quốc'
  },
  {
    id: 3,
    name: 'Xuất khẩu lao động Nhật Bản',
    company: 'Công ty Xuất khẩu Lao động Mekong',
    stageId: 3,
    value: 150000000,
    probability: 70,
    expectedCloseDate: '2024-04-25',
    createdDate: new Date('2024-02-20'),
    description: 'Tuyển sinh ngành Điều dưỡng làm việc tại Nhật Bản'
  },
  {
    id: 4,
    name: 'Chương trình thực tập sinh Hàn Quốc',
    company: 'Trung tâm Xuất khẩu Lao động Vina',
    stageId: 2,
    value: 120000000,
    probability: 60,
    expectedCloseDate: '2024-06-01',
    createdDate: new Date('2024-03-05'),
    description: 'Tuyển thực tập sinh kỹ thuật sang làm việc tại Hàn Quốc'
  }
])

const showOpportunityModal = ref(false)
const showDetailsModal = ref(false)
const editingOpportunity = ref(null)
const selectedOpportunity = ref(null)

const opportunityForm = ref({
  name: '',
  company: '',
  stageId: 1,
  value: 0,
  probability: 0,
  expectedCloseDate: '',
  description: ''
})

const getOpportunitiesByStage = (stageId) => {
  return opportunities.value.filter(opp => opp.stageId === stageId)
}

const getStageName = (stageId) => {
  const stage = pipelineStages.value.find(s => s.id === stageId)
  return stage ? stage.name : ''
}

const getStageColor = (stageId) => {
  const colors = {
    1: 'bg-blue-100 text-blue-800',
    2: 'bg-yellow-100 text-yellow-800',
    3: 'bg-orange-100 text-orange-800',
    4: 'bg-green-100 text-green-800'
  }
  return colors[stageId] || 'bg-gray-100 text-gray-800'
}

const openOpportunityModal = (opportunity = null) => {
  editingOpportunity.value = opportunity
  if (opportunity) {
    opportunityForm.value = {
      name: opportunity.name,
      company: opportunity.company,
      stageId: opportunity.stageId,
      value: opportunity.value,
      probability: opportunity.probability || 0,
      expectedCloseDate: opportunity.expectedCloseDate,
      description: opportunity.description || ''
    }
  } else {
    opportunityForm.value = {
      name: '',
      company: '',
      stageId: 1,
      value: 0,
      probability: 0,
      expectedCloseDate: '',
      description: ''
    }
  }
  showOpportunityModal.value = true
}

const closeOpportunityModal = () => {
  showOpportunityModal.value = false
  editingOpportunity.value = null
}

const saveOpportunity = () => {
  if (editingOpportunity.value) {
    // Update existing opportunity
    const index = opportunities.value.findIndex(o => o.id === editingOpportunity.value.id)
    if (index !== -1) {
      opportunities.value[index] = {
        ...opportunities.value[index],
        ...opportunityForm.value
      }
    }
  } else {
    // Create new opportunity
    const newOpportunity = {
      id: opportunities.value.length + 1,
      ...opportunityForm.value,
      createdDate: new Date()
    }
    opportunities.value.push(newOpportunity)
  }
  closeOpportunityModal()
}

const updateStage = (opportunityId, newStageId) => {
  const index = opportunities.value.findIndex(o => o.id === opportunityId)
  if (index !== -1) {
    opportunities.value[index].stageId = parseInt(newStageId)
  }
}

const deleteOpportunity = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa cơ hội này?')) {
    const index = opportunities.value.findIndex(o => o.id === id)
    if (index !== -1) {
      opportunities.value.splice(index, 1)
    }
  }
}

const viewOpportunityDetails = (opportunity) => {
  selectedOpportunity.value = { ...opportunity }
  showDetailsModal.value = true
}

const closeDetailsModal = () => {
  showDetailsModal.value = false
  selectedOpportunity.value = null
}

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount)
}

const formatDate = (date) => {
  if (date instanceof Date) {
    return date.toLocaleDateString('vi-VN')
  }
  return new Date(date).toLocaleDateString('vi-VN')
}
</script>
