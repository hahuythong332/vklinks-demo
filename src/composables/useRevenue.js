import { ref, computed } from 'vue'
import { useBranch } from './useBranch'

// Sample revenue data for each branch
const branchRevenues = ref({
  1: { // Hà Nội
    monthlyRevenue: {
      '2024-01': 2500000000,
      '2024-02': 3200000000,
      '2024-03': 2800000000,
      '2024-04': 3500000000,
      '2024-05': 2900000000,
      '2024-06': 3100000000
    },
    totalCustomers: 650,
    totalOpportunities: 28,
    closedDeals: 15,
    pendingDeals: 13,
    totalRevenue: 18000000000
  },
  2: { // Hải Phòng
    monthlyRevenue: {
      '2024-01': 1800000000,
      '2024-02': 2200000000,
      '2024-03': 2000000000,
      '2024-04': 2400000000,
      '2024-05': 2100000000,
      '2024-06': 2300000000
    },
    totalCustomers: 450,
    totalOpportunities: 18,
    closedDeals: 10,
    pendingDeals: 8,
    totalRevenue: 12800000000
  }
})

// Sample transactions data
const transactions = ref([
  {
    id: 1,
    branchId: 1,
    customerId: 1,
    customerName: 'Nguyễn Văn A',
    type: 'Du học sinh',
    amount: 50000000,
    date: new Date('2024-06-15'),
    status: 'Hoàn thành',
    service: 'Tư vấn du học Hàn Quốc'
  },
  {
    id: 2,
    branchId: 1,
    customerId: 2,
    customerName: 'Trần Thị B',
    type: 'Xuất khẩu lao động',
    amount: 80000000,
    date: new Date('2024-06-10'),
    status: 'Hoàn thành',
    service: 'Xuất khẩu lao động Nhật Bản'
  },
  {
    id: 3,
    branchId: 2,
    customerId: 3,
    customerName: 'Lê Văn C',
    type: 'Du học sinh',
    amount: 60000000,
    date: new Date('2024-06-12'),
    status: 'Hoàn thành',
    service: 'Tư vấn du học Canada'
  },
  {
    id: 4,
    branchId: 1,
    customerId: 4,
    customerName: 'Phạm Thị D',
    type: 'Xuất khẩu lao động',
    amount: 75000000,
    date: new Date('2024-06-08'),
    status: 'Đang xử lý',
    service: 'Xuất khẩu lao động Đài Loan'
  },
  {
    id: 5,
    branchId: 2,
    customerId: 5,
    customerName: 'Hoàng Văn E',
    type: 'Du học sinh',
    amount: 55000000,
    date: new Date('2024-06-05'),
    status: 'Hoàn thành',
    service: 'Tư vấn du học Úc'
  }
])

export function useRevenue() {
  const { getAllBranches } = useBranch()
  
  // Get all branches revenue data
  const getAllBranchesRevenue = () => {
    const branches = getAllBranches()
    return branches.map(branch => ({
      ...branch,
      revenue: branchRevenues.value[branch.id] || {
        monthlyRevenue: {},
        totalCustomers: 0,
        totalOpportunities: 0,
        closedDeals: 0,
        pendingDeals: 0,
        totalRevenue: 0
      }
    }))
  }

  // Calculate total revenue across all branches
  const getTotalRevenue = () => {
    return Object.values(branchRevenues.value).reduce((sum, branch) => {
      return sum + branch.totalRevenue
    }, 0)
  }

  // Calculate total customers across all branches
  const getTotalCustomers = () => {
    return Object.values(branchRevenues.value).reduce((sum, branch) => {
      return sum + branch.totalCustomers
    }, 0)
  }

  // Calculate total opportunities across all branches
  const getTotalOpportunities = () => {
    return Object.values(branchRevenues.value).reduce((sum, branch) => {
      return sum + branch.totalOpportunities
    }, 0)
  }

  // Calculate total closed deals across all branches
  const getTotalClosedDeals = () => {
    return Object.values(branchRevenues.value).reduce((sum, branch) => {
      return sum + branch.closedDeals
    }, 0)
  }

  // Get monthly revenue for all branches combined
  const getCombinedMonthlyRevenue = () => {
    const months = ['2024-01', '2024-02', '2024-03', '2024-04', '2024-05', '2024-06']
    return months.map(month => {
      const total = Object.values(branchRevenues.value).reduce((sum, branch) => {
        return sum + (branch.monthlyRevenue[month] || 0)
      }, 0)
      return {
        month,
        revenue: total
      }
    })
  }

  // Get revenue for current month
  const getCurrentMonthRevenue = () => {
    const currentMonth = new Date().toISOString().slice(0, 7)
    return Object.values(branchRevenues.value).reduce((sum, branch) => {
      return sum + (branch.monthlyRevenue[currentMonth] || 0)
    }, 0)
  }

  // Get revenue for previous month
  const getPreviousMonthRevenue = () => {
    const date = new Date()
    date.setMonth(date.getMonth() - 1)
    const previousMonth = date.toISOString().slice(0, 7)
    return Object.values(branchRevenues.value).reduce((sum, branch) => {
      return sum + (branch.monthlyRevenue[previousMonth] || 0)
    }, 0)
  }

  // Calculate revenue growth percentage
  const getRevenueGrowth = () => {
    const current = getCurrentMonthRevenue()
    const previous = getPreviousMonthRevenue()
    if (previous === 0) return 0
    return ((current - previous) / previous * 100).toFixed(1)
  }

  // Get recent transactions
  const getRecentTransactions = (limit = 10) => {
    return transactions.value
      .sort((a, b) => b.date - a.date)
      .slice(0, limit)
  }

  // Format currency
  const formatCurrency = (amount) => {
    if (amount >= 1000000000) {
      return (amount / 1000000000).toFixed(1) + 'B'
    } else if (amount >= 1000000) {
      return (amount / 1000000).toFixed(1) + 'M'
    } else if (amount >= 1000) {
      return (amount / 1000).toFixed(1) + 'K'
    }
    return amount.toLocaleString('vi-VN')
  }

  return {
    branchRevenues,
    transactions,
    getAllBranchesRevenue,
    getTotalRevenue,
    getTotalCustomers,
    getTotalOpportunities,
    getTotalClosedDeals,
    getCombinedMonthlyRevenue,
    getCurrentMonthRevenue,
    getPreviousMonthRevenue,
    getRevenueGrowth,
    getRecentTransactions,
    formatCurrency
  }
}

