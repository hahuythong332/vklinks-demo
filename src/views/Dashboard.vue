<template>
  <div>
    <h1 class="text-3xl font-bold text-gray-800 mb-6">Dashboard - Báo Cáo Tổng Quan</h1>
    
    <!-- Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Tổng Khách Hàng</p>
            <p class="text-2xl font-bold text-gray-800 mt-2">{{ formatNumber(totalCustomers) }}</p>
            <p class="text-xs text-gray-500 mt-1">Tất cả chi nhánh</p>
          </div>
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Cơ Hội Kinh Doanh</p>
            <p class="text-2xl font-bold text-gray-800 mt-2">{{ formatNumber(totalOpportunities) }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ totalClosedDeals }} đã ký hợp đồng</p>
          </div>
          <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Doanh Thu Tháng Này</p>
            <p class="text-2xl font-bold text-gray-800 mt-2">{{ formatCurrency(currentMonthRevenue) }}</p>
            <p class="text-xs text-green-600 mt-1" v-if="parseFloat(revenueGrowth) > 0">
              ↑ {{ revenueGrowth }}% so với tháng trước
            </p>
            <p class="text-xs text-red-600 mt-1" v-else-if="parseFloat(revenueGrowth) < 0">
              ↓ {{ Math.abs(parseFloat(revenueGrowth)) }}% so với tháng trước
            </p>
          </div>
          <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-gray-600 text-sm">Tổng Doanh Thu</p>
            <p class="text-2xl font-bold text-gray-800 mt-2">{{ formatCurrency(totalRevenue) }}</p>
            <p class="text-xs text-gray-500 mt-1">Tất cả chi nhánh</p>
          </div>
          <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Revenue Chart and Branch Comparison -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- Revenue Chart -->
      <div class="bg-white rounded-lg shadow p-6 flex flex-col">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">Doanh Thu Theo Tháng (Tất cả Chi Nhánh)</h2>
        <div class="flex-1 min-h-0 relative" style="height: 300px;">
          <BarChart
            :labels="monthlyLabels"
            :datasets="monthlyChartData"
          />
        </div>
      </div>

      <!-- Branch Comparison -->
      <div class="bg-white rounded-lg shadow p-6 flex flex-col">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">Phân Bổ Doanh Thu Theo Chi Nhánh</h2>
        <div class="flex-1 min-h-0 relative" style="height: 300px;">
          <DoughnutChart
            :labels="branchLabels"
            :data="branchRevenueData"
            :backgroundColor="branchColors"
          />
        </div>
        <div class="mt-4 space-y-2 border-t pt-4">
          <div v-for="(branch, index) in branchesRevenue" :key="branch.id" class="flex items-center justify-between text-sm">
            <div class="flex items-center">
              <div
                class="w-4 h-4 rounded mr-2"
                :style="{ backgroundColor: branchColors[index] }"
              ></div>
              <span class="text-gray-700">{{ branch.name }}</span>
            </div>
            <span class="font-semibold text-gray-800">{{ formatCurrency(branch.revenue.totalRevenue) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Line Chart for Branch Comparison Over Time -->
    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <h2 class="text-xl font-semibold text-gray-800 mb-4">So Sánh Doanh Thu Theo Tháng - Từng Chi Nhánh</h2>
      <div class="relative" style="height: 400px;">
        <LineChart
          :labels="monthlyLabels"
          :datasets="branchComparisonData"
          :fill="true"
        />
      </div>
    </div>

    <!-- Statistics Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <!-- Customers by Branch -->
      <div class="bg-white rounded-lg shadow p-6 flex flex-col">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">Phân Bổ Khách Hàng Theo Chi Nhánh</h2>
        <div class="flex-1 min-h-0 relative" style="height: 300px;">
          <DoughnutChart
            :labels="branchLabels"
            :data="branchCustomersData"
            :backgroundColor="branchColors"
          />
        </div>
      </div>

      <!-- Opportunities by Branch -->
      <div class="bg-white rounded-lg shadow p-6 flex flex-col">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">Cơ Hội Kinh Doanh Theo Chi Nhánh</h2>
        <div class="flex-1 min-h-0 relative" style="height: 300px;">
          <BarChart
            :labels="branchLabels"
            :datasets="branchOpportunitiesChartData"
          />
        </div>
      </div>
    </div>

    <!-- Branch Statistics Table -->
    <div class="bg-white rounded-lg shadow p-6 mb-6">
      <h2 class="text-xl font-semibold text-gray-800 mb-4">Thống Kê Chi Tiết Theo Chi Nhánh</h2>
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Chi Nhánh
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tổng Khách Hàng
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cơ Hội Kinh Doanh
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Đã Ký Hợp Đồng
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Đang Xử Lý
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tổng Doanh Thu
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Doanh Thu Tháng Này
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="branch in branchesRevenue" :key="branch.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">{{ branch.name }}</div>
                <div class="text-xs text-gray-500">{{ branch.code }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatNumber(branch.revenue.totalCustomers) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatNumber(branch.revenue.totalOpportunities) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                  {{ branch.revenue.closedDeals }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">
                  {{ branch.revenue.pendingDeals }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                {{ formatCurrency(branch.revenue.totalRevenue) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-blue-600">
                {{ formatCurrency(getBranchCurrentMonthRevenue(branch.id)) }}
              </td>
            </tr>
            <!-- Total Row -->
            <tr class="bg-gray-50 font-semibold">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">TỔNG CỘNG</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatNumber(totalCustomers) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatNumber(totalOpportunities) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatNumber(totalClosedDeals) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatNumber(totalOpportunities - totalClosedDeals) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatCurrency(totalRevenue) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                {{ formatCurrency(currentMonthRevenue) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Recent Transactions and Quick Access -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">Giao Dịch Gần Đây</h2>
        <div class="space-y-4">
          <div
            v-for="transaction in recentTransactions"
            :key="transaction.id"
            class="flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div class="flex-1">
              <p class="text-sm font-medium text-gray-800">{{ transaction.customerName }}</p>
              <p class="text-xs text-gray-500 mt-1">{{ transaction.service }}</p>
              <p class="text-xs text-gray-400 mt-1">{{ formatDate(transaction.date) }}</p>
            </div>
            <div class="text-right">
              <p class="text-sm font-semibold text-gray-900">{{ formatCurrency(transaction.amount) }}</p>
              <span
                class="text-xs px-2 py-1 rounded-full mt-1 inline-block"
                :class="transaction.status === 'Hoàn thành' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'"
              >
                {{ transaction.status }}
              </span>
            </div>
          </div>
          <div v-if="recentTransactions.length === 0" class="text-center text-gray-400 text-sm py-4">
            Không có giao dịch nào
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">Truy Cập Nhanh</h2>
        <div class="space-y-3">
          <router-link
            to="/crm"
            class="block p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <p class="font-medium text-blue-800">Module CRM</p>
            <p class="text-sm text-blue-600">Quản lý khách hàng và cơ hội kinh doanh</p>
          </router-link>
          <router-link
            to="/crm/reports"
            class="block p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
          >
            <p class="font-medium text-green-800">Báo Cáo CRM</p>
            <p class="text-sm text-green-600">Xem báo cáo chi tiết và phân tích</p>
          </router-link>
          <router-link
            to="/branches"
            class="block p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
          >
            <p class="font-medium text-purple-800">Quản Lý Chi Nhánh</p>
            <p class="text-sm text-purple-600">Quản lý các chi nhánh trong hệ thống</p>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRevenue } from '../composables/useRevenue'
import BarChart from '../components/charts/BarChart.vue'
import DoughnutChart from '../components/charts/DoughnutChart.vue'
import LineChart from '../components/charts/LineChart.vue'

const {
  getAllBranchesRevenue,
  getTotalRevenue,
  getTotalCustomers,
  getTotalOpportunities,
  getTotalClosedDeals,
  getCombinedMonthlyRevenue,
  getCurrentMonthRevenue,
  getRevenueGrowth,
  getRecentTransactions,
  formatCurrency
} = useRevenue()

const branchesRevenue = computed(() => getAllBranchesRevenue())
const totalRevenue = computed(() => getTotalRevenue())
const totalCustomers = computed(() => getTotalCustomers())
const totalOpportunities = computed(() => getTotalOpportunities())
const totalClosedDeals = computed(() => getTotalClosedDeals())
const monthlyRevenueData = computed(() => getCombinedMonthlyRevenue())
const currentMonthRevenue = computed(() => getCurrentMonthRevenue())
const revenueGrowth = computed(() => getRevenueGrowth())
const recentTransactions = computed(() => getRecentTransactions(5))

// Chart data for monthly revenue (Bar Chart)
const monthlyLabels = computed(() => {
  return monthlyRevenueData.value.map(d => formatMonth(d.month))
})

const monthlyChartData = computed(() => {
  return [
    {
      label: 'Doanh Thu (VNĐ)',
      data: monthlyRevenueData.value.map(d => d.revenue),
      backgroundColor: 'rgba(59, 130, 246, 0.8)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 1
    }
  ]
})

// Chart data for branch comparison (Doughnut Chart)
const branchLabels = computed(() => {
  return branchesRevenue.value.map(b => b.name)
})

const branchRevenueData = computed(() => {
  return branchesRevenue.value.map(b => b.revenue.totalRevenue)
})

const branchColors = [
  'rgba(59, 130, 246, 0.8)',   // blue
  'rgba(16, 185, 129, 0.8)',   // green
  'rgba(251, 191, 36, 0.8)',   // yellow
  'rgba(239, 68, 68, 0.8)',    // red
  'rgba(139, 92, 246, 0.8)',   // purple
  'rgba(236, 72, 153, 0.8)'    // pink
]

// Chart data for branch comparison over time (Line Chart)
const branchComparisonData = computed(() => {
  const colors = [
    { bg: 'rgba(59, 130, 246, 0.2)', border: 'rgba(59, 130, 246, 1)' },
    { bg: 'rgba(16, 185, 129, 0.2)', border: 'rgba(16, 185, 129, 1)' },
    { bg: 'rgba(251, 191, 36, 0.2)', border: 'rgba(251, 191, 36, 1)' },
    { bg: 'rgba(239, 68, 68, 0.2)', border: 'rgba(239, 68, 68, 1)' }
  ]

  return branchesRevenue.value.map((branch, index) => {
    const months = ['2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06']
    const color = colors[index % colors.length]
    
    return {
      label: branch.name,
      data: months.map(month => branch.revenue.monthlyRevenue[month] || 0),
      backgroundColor: color.bg,
      borderColor: color.border,
      borderWidth: 2,
      fill: true
    }
  })
})

// Chart data for customers by branch
const branchCustomersData = computed(() => {
  return branchesRevenue.value.map(b => b.revenue.totalCustomers)
})

// Chart data for opportunities by branch
const branchOpportunitiesChartData = computed(() => {
  return [
    {
      label: 'Tổng Cơ Hội',
      data: branchesRevenue.value.map(b => b.revenue.totalOpportunities),
      backgroundColor: 'rgba(16, 185, 129, 0.8)',
      borderColor: 'rgba(16, 185, 129, 1)',
      borderWidth: 1
    },
    {
      label: 'Đã Ký Hợp Đồng',
      data: branchesRevenue.value.map(b => b.revenue.closedDeals),
      backgroundColor: 'rgba(59, 130, 246, 0.8)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 1
    },
    {
      label: 'Đang Xử Lý',
      data: branchesRevenue.value.map(b => b.revenue.pendingDeals),
      backgroundColor: 'rgba(251, 191, 36, 0.8)',
      borderColor: 'rgba(251, 191, 36, 1)',
      borderWidth: 1
    }
  ]
})

const getBranchCurrentMonthRevenue = (branchId) => {
  const currentMonth = new Date().toISOString().slice(0, 7)
  const branch = branchesRevenue.value.find(b => b.id === branchId)
  if (!branch) return 0
  return branch.revenue.monthlyRevenue[currentMonth] || 0
}

const formatNumber = (num) => {
  return num.toLocaleString('vi-VN')
}

const formatMonth = (monthStr) => {
  const [year, month] = monthStr.split('-')
  const monthNames = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12']
  return monthNames[parseInt(month) - 1] || month
}

const formatDate = (date) => {
  if (date instanceof Date) {
    return date.toLocaleDateString('vi-VN')
  }
  return new Date(date).toLocaleDateString('vi-VN')
}
</script>

