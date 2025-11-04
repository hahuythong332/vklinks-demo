import { ref } from 'vue'

// Global branch state
const currentBranch = ref(null)
const branches = ref([
  {
    id: 1,
    name: 'Chi Nhánh Hà Nội',
    code: 'HN',
    address: '123 Đường ABC, Quận Hoàn Kiếm, Hà Nội',
    phone: '0241234567',
    email: 'hanoi@company.com',
    manager: 'Nguyễn Văn A',
    status: 'Hoạt động'
  },
  {
    id: 2,
    name: 'Chi Nhánh Hải Phòng',
    code: 'HP',
    address: '456 Đường XYZ, Quận Hải An, Hải Phòng',
    phone: '0225123456',
    email: 'haiphong@company.com',
    manager: 'Trần Thị B',
    status: 'Hoạt động'
  }
])

// Initialize with first branch
if (!currentBranch.value && branches.value.length > 0) {
  currentBranch.value = branches.value[0]
}

export function useBranch() {
  const setCurrentBranch = (branch) => {
    currentBranch.value = branch
    // Save to localStorage
    localStorage.setItem('currentBranch', JSON.stringify(branch))
  }

  const getCurrentBranch = () => {
    // Try to load from localStorage first
    const saved = localStorage.getItem('currentBranch')
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        // Verify it still exists in branches
        const exists = branches.value.find(b => b.id === parsed.id)
        if (exists) {
          currentBranch.value = exists
          return currentBranch.value
        }
      } catch (e) {
        console.error('Error parsing saved branch:', e)
      }
    }
    
    // Default to first branch
    if (!currentBranch.value && branches.value.length > 0) {
      currentBranch.value = branches.value[0]
    }
    
    return currentBranch.value
  }

  const getAllBranches = () => {
    return branches.value
  }

  return {
    currentBranch,
    branches,
    setCurrentBranch,
    getCurrentBranch,
    getAllBranches
  }
}

