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
          <!-- Revenue Line Chart -->
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Doanh Thu Theo Tháng</h3>
            <div class="relative" style="height: 300px;">
              <LineChart
                :labels="revenueLabels"
                :datasets="revenueChartData"
                :fill="true"
              />
            </div>
          </div>

          <!-- Conversion Rate Chart -->
          <div class="bg-white rounded-lg shadow p-6">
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

        <!-- Additional Line Charts -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <!-- Customers Trend -->
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Xu Hướng Khách Hàng Theo Tháng</h3>
            <div class="relative" style="height: 300px;">
              <LineChart
                :labels="monthlyLabels"
                :datasets="customersTrendData"
                :fill="true"
              />
            </div>
          </div>

          <!-- Opportunities Trend -->
          <div class="bg-white rounded-lg shadow p-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Xu Hướng Cơ Hội Kinh Doanh</h3>
            <div class="relative" style="height: 300px;">
              <LineChart
                :labels="monthlyLabels"
                :datasets="opportunitiesTrendData"
                :fill="true"
              />
            </div>
          </div>
        </div>

        <!-- Pipeline Stages Over Time -->
        <div class="bg-white rounded-lg shadow p-6 mb-6">
          <h3 class="text-lg font-semibold text-gray-800 mb-4">Cơ Hội Theo Giai Đoạn Theo Tháng</h3>
          <div class="relative" style="height: 350px;">
            <LineChart
              :labels="monthlyLabels"
              :datasets="pipelineStagesData"
              :fill="false"
            />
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
import { ref, computed } from 'vue'
import LineChart from '../../components/charts/LineChart.vue'
import { useRevenue } from '../../composables/useRevenue'

const { getCombinedMonthlyRevenue, formatCurrency } = useRevenue()

// Monthly labels
const monthlyLabels = computed(() => {
  const months = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6']
  return months
})

// Revenue chart data
const revenueLabels = computed(() => monthlyLabels.value)
const revenueChartData = computed(() => {
  const monthlyData = getCombinedMonthlyRevenue()
  return [
    {
      label: 'Doanh Thu (VNĐ)',
      data: monthlyData.map(d => d.revenue),
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4
    }
  ]
})

// Customers trend data
const customersTrendData = computed(() => {
  // Sample data - in real app, this would come from actual customer data
  const newCustomers = [45, 52, 38, 61, 48, 55]
  const closedCustomers = [28, 35, 22, 42, 30, 38]
  
  return [
    {
      label: 'Khách Hàng Mới',
      data: newCustomers,
      backgroundColor: 'rgba(16, 185, 129, 0.2)',
      borderColor: 'rgba(16, 185, 129, 1)',
      borderWidth: 2,
      fill: true,
      tension: 0.4
    },
    {
      label: 'Khách Hàng Đã Đóng',
      data: closedCustomers,
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 2,
      fill: true,
      tension: 0.4
    }
  ]
})

// Opportunities trend data
const opportunitiesTrendData = computed(() => {
  // Sample data
  const newOpportunities = [12, 15, 18, 14, 16, 20]
  const closedOpportunities = [8, 10, 12, 9, 11, 14]
  
  return [
    {
      label: 'Cơ Hội Mới',
      data: newOpportunities,
      backgroundColor: 'rgba(251, 191, 36, 0.2)',
      borderColor: 'rgba(251, 191, 36, 1)',
      borderWidth: 2,
      fill: true,
      tension: 0.4
    },
    {
      label: 'Cơ Hội Đã Đóng',
      data: closedOpportunities,
      backgroundColor: 'rgba(16, 185, 129, 0.2)',
      borderColor: 'rgba(16, 185, 129, 1)',
      borderWidth: 2,
      fill: true,
      tension: 0.4
    }
  ]
})

// Pipeline stages data
const pipelineStagesData = computed(() => {
  // Sample data for each stage over time
  const stages = [
    {
      name: 'Liên Hệ',
      data: [15, 18, 12, 20, 16, 22],
      color: 'rgba(59, 130, 246, 1)',
      bgColor: 'rgba(59, 130, 246, 0.2)'
    },
    {
      name: 'Đề Xuất',
      data: [10, 12, 8, 14, 11, 15],
      color: 'rgba(251, 191, 36, 1)',
      bgColor: 'rgba(251, 191, 36, 0.2)'
    },
    {
      name: 'Đàm Phán',
      data: [6, 8, 5, 9, 7, 10],
      color: 'rgba(249, 115, 22, 1)',
      bgColor: 'rgba(249, 115, 22, 0.2)'
    },
    {
      name: 'Ký Hợp Đồng',
      data: [4, 5, 3, 6, 4, 7],
      color: 'rgba(16, 185, 129, 1)',
      bgColor: 'rgba(16, 185, 129, 0.2)'
    }
  ]
  
  return stages.map(stage => ({
    label: stage.name,
    data: stage.data,
    backgroundColor: stage.bgColor,
    borderColor: stage.color,
    borderWidth: 2,
    fill: false,
    tension: 0.4
  }))
})
</script>

