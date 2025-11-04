<template>
  <div>
    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200 flex justify-between items-center">
        <h2 class="text-2xl font-semibold text-gray-800">Quản Lý Khách Hàng</h2>
        <button
          @click="openCustomerModal()"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          + Thêm Khách Hàng
        </button>
      </div>

      <div class="p-6">
        <!-- Search and Filter -->
        <div class="mb-6 flex flex-col md:flex-row gap-4">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Tìm kiếm khách hàng..."
            class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            v-model="filterType"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tất cả loại</option>
            <option value="Du học sinh">Du học sinh</option>
            <option value="Xuất khẩu lao động">Xuất khẩu lao động</option>
          </select>
          <select
            v-model="filterCountry"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tất cả quốc gia</option>
            <option value="Hàn Quốc">Hàn Quốc</option>
            <option value="Nhật Bản">Nhật Bản</option>
            <option value="Úc">Úc</option>
            <option value="Canada">Canada</option>
            <option value="Mỹ">Mỹ</option>
            <option value="Đức">Đức</option>
            <option value="Anh">Anh</option>
            <option value="Singapore">Singapore</option>
            <option value="Malaysia">Malaysia</option>
          </select>
          <select
            v-model="filterStatus"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tất cả trạng thái</option>
            <option value="Mới">Mới</option>
            <option value="Đang xử lý">Đang xử lý</option>
            <option value="Đã phê duyệt">Đã phê duyệt</option>
            <option value="Đã từ chối">Đã từ chối</option>
            <option value="Đã xuất cảnh">Đã xuất cảnh</option>
          </select>
          <select
            v-model="filterBranch"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tất cả chi nhánh</option>
            <option v-for="branch in getAllBranches()" :key="branch.id" :value="branch.id">
              {{ branch.name }}
            </option>
          </select>
        </div>

        <!-- Table -->
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tên Khách Hàng
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Số Điện Thoại
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Loại
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quốc Gia
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng Thái Hồ Sơ
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày Dự Kiến
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hành Động
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="customer in filteredCustomers" :key="customer.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap">
                  <div class="flex items-center">
                    <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <span class="text-blue-600 font-semibold">{{ customer.name.charAt(0) }}</span>
                    </div>
                    <div class="text-sm font-medium text-gray-900">{{ customer.name }}</div>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ customer.email }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ customer.phone }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 py-1 text-xs font-semibold rounded-full" :class="customer.type === 'Xuất khẩu lao động' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'">
                    {{ customer.type }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ customer.targetCountry || 'N/A' }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 py-1 text-xs font-semibold rounded-full" :class="getStatusColor(customer.status)">
                    {{ customer.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ customer.expectedDate ? formatDate(customer.expectedDate) : 'N/A' }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    @click="openCustomerModal(customer)"
                    class="text-blue-600 hover:text-blue-900 mr-3"
                  >
                    Sửa
                  </button>
                  <button
                    @click="viewCustomerDetails(customer)"
                    class="text-green-600 hover:text-green-900 mr-3"
                  >
                    Chi tiết
                  </button>
                  <button
                    @click="deleteCustomer(customer.id)"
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

    <!-- Customer Modal (Create/Edit) -->
    <div
      v-if="showCustomerModal"
      class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      @click.self="closeCustomerModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-semibold text-gray-800">
            {{ editingCustomer ? 'Sửa Khách Hàng' : 'Thêm Khách Hàng Mới' }}
          </h3>
        </div>
        <form @submit.prevent="saveCustomer" class="p-6 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Tên Khách Hàng *</label>
              <input
                v-model="customerForm.name"
                type="text"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <input
                v-model="customerForm.email"
                type="email"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Số Điện Thoại *</label>
              <input
                v-model="customerForm.phone"
                type="tel"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Loại *</label>
              <select
                v-model="customerForm.type"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Du học sinh">Du học sinh</option>
                <option value="Xuất khẩu lao động">Xuất khẩu lao động</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ngày Sinh</label>
              <input
                v-model="customerForm.dateOfBirth"
                type="date"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Giới Tính</label>
              <select
                v-model="customerForm.gender"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Chọn giới tính</option>
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
                <option value="Khác">Khác</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">CMND/CCCD</label>
              <input
                v-model="customerForm.idCard"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Quốc Gia Muốn Đến *</label>
              <select
                v-model="customerForm.targetCountry"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Chọn quốc gia</option>
                <option value="Hàn Quốc">Hàn Quốc</option>
                <option value="Nhật Bản">Nhật Bản</option>
                <option value="Úc">Úc</option>
                <option value="Canada">Canada</option>
                <option value="Mỹ">Mỹ</option>
                <option value="Đức">Đức</option>
                <option value="Anh">Anh</option>
                <option value="Singapore">Singapore</option>
                <option value="Malaysia">Malaysia</option>
              </select>
            </div>
            <div v-if="customerForm.type === 'Du học sinh'">
              <label class="block text-sm font-medium text-gray-700 mb-1">Ngành Học</label>
              <input
                v-model="customerForm.major"
                type="text"
                placeholder="VD: Kinh doanh, Công nghệ thông tin..."
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div v-if="customerForm.type === 'Xuất khẩu lao động'">
              <label class="block text-sm font-medium text-gray-700 mb-1">Nghề Nghiệp</label>
              <input
                v-model="customerForm.occupation"
                type="text"
                placeholder="VD: Xây dựng, Công nhân nhà máy..."
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Loại Visa/Chương Trình</label>
              <select
                v-model="customerForm.visaType"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Chọn loại visa</option>
                <option v-if="customerForm.type === 'Du học sinh'" value="Student Visa">Student Visa</option>
                <option v-if="customerForm.type === 'Du học sinh'" value="Work and Study">Work and Study</option>
                <option v-if="customerForm.type === 'Xuất khẩu lao động'" value="E-9 Visa">E-9 Visa (Hàn Quốc)</option>
                <option v-if="customerForm.type === 'Xuất khẩu lao động'" value="Technical Intern">Technical Intern (Nhật Bản)</option>
                <option v-if="customerForm.type === 'Xuất khẩu lao động'" value="Working Holiday">Working Holiday</option>
                <option value="Skilled Worker">Skilled Worker</option>
                <option value="Other">Khác</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ngày Dự Kiến Đi</label>
              <input
                v-model="customerForm.expectedDate"
                type="date"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ngày Xuất Cảnh Thực Tế</label>
              <input
                v-model="customerForm.actualDepartureDate"
                type="date"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Trạng Thái Hồ Sơ</label>
              <select
                v-model="customerForm.status"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Mới">Mới</option>
                <option value="Đang xử lý">Đang xử lý</option>
                <option value="Đã phê duyệt">Đã phê duyệt</option>
                <option value="Đã từ chối">Đã từ chối</option>
                <option value="Đã xuất cảnh">Đã xuất cảnh</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Địa Chỉ</label>
              <input
                v-model="customerForm.address"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Chi Nhánh *</label>
              <select
                v-model="customerForm.branchId"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option v-for="branch in getAllBranches()" :key="branch.id" :value="branch.id">
                  {{ branch.name }} ({{ branch.code }})
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Trạng Thái</label>
              <select
                v-model="customerForm.status"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Hoạt động">Hoạt động</option>
                <option value="Tạm dừng">Tạm dừng</option>
                <option value="Không hoạt động">Không hoạt động</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Ghi Chú</label>
            <textarea
              v-model="customerForm.notes"
              rows="3"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <div class="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              @click="closeCustomerModal"
              class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              {{ editingCustomer ? 'Cập Nhật' : 'Tạo Mới' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Customer Details Modal -->
    <div
      v-if="showDetailsModal && selectedCustomer"
      class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      @click.self="closeDetailsModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 class="text-xl font-semibold text-gray-800">Chi Tiết Khách Hàng</h3>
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
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 class="font-semibold text-gray-700 mb-2">Thông Tin Cơ Bản</h4>
              <div class="space-y-2 text-sm">
                <p><span class="font-medium">Tên:</span> {{ selectedCustomer.name }}</p>
                <p><span class="font-medium">Email:</span> {{ selectedCustomer.email }}</p>
                <p><span class="font-medium">Điện thoại:</span> {{ selectedCustomer.phone }}</p>
                <p><span class="font-medium">Ngày sinh:</span> {{ selectedCustomer.dateOfBirth ? formatDate(selectedCustomer.dateOfBirth) : 'N/A' }}</p>
                <p><span class="font-medium">Giới tính:</span> {{ selectedCustomer.gender || 'N/A' }}</p>
                <p><span class="font-medium">CMND/CCCD:</span> {{ selectedCustomer.idCard || 'N/A' }}</p>
                <p><span class="font-medium">Loại:</span> {{ selectedCustomer.type }}</p>
                <p><span class="font-medium">Quốc gia muốn đến:</span> {{ selectedCustomer.targetCountry || 'N/A' }}</p>
                <p v-if="selectedCustomer.type === 'Du học sinh'"><span class="font-medium">Ngành học:</span> {{ selectedCustomer.major || 'N/A' }}</p>
                <p v-if="selectedCustomer.type === 'Xuất khẩu lao động'"><span class="font-medium">Nghề nghiệp:</span> {{ selectedCustomer.occupation || 'N/A' }}</p>
                <p><span class="font-medium">Loại visa:</span> {{ selectedCustomer.visaType || 'N/A' }}</p>
                <p><span class="font-medium">Ngày dự kiến đi:</span> {{ selectedCustomer.expectedDate ? formatDate(selectedCustomer.expectedDate) : 'N/A' }}</p>
                <p><span class="font-medium">Ngày xuất cảnh:</span> {{ selectedCustomer.actualDepartureDate ? formatDate(selectedCustomer.actualDepartureDate) : 'N/A' }}</p>
                <p><span class="font-medium">Địa chỉ:</span> {{ selectedCustomer.address || 'N/A' }}</p>
                <p><span class="font-medium">Trạng thái hồ sơ:</span> {{ selectedCustomer.status }}</p>
                <p><span class="font-medium">Chi nhánh:</span> {{ getBranchName(selectedCustomer.branchId) }}</p>
              </div>
            </div>
            <div>
              <h4 class="font-semibold text-gray-700 mb-2">Ghi Chú</h4>
              <p class="text-sm text-gray-600">{{ selectedCustomer.notes || 'Không có ghi chú' }}</p>
            </div>
          </div>

          <!-- Contact Notes Section -->
          <div class="border-t pt-6">
            <div class="flex justify-between items-center mb-4">
              <h4 class="font-semibold text-gray-700">Ghi Chú Liên Hệ</h4>
              <button
                @click="openNoteModal()"
                class="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
              >
                + Thêm Ghi Chú
              </button>
            </div>
            <div class="space-y-3">
              <div
                v-for="note in selectedCustomer.contactNotes"
                :key="note.id"
                class="bg-gray-50 rounded-lg p-4"
              >
                <div class="flex justify-between items-start mb-2">
                  <div>
                    <p class="font-medium text-sm text-gray-800">{{ note.title }}</p>
                    <p class="text-xs text-gray-500">{{ formatDate(note.date) }}</p>
                  </div>
                  <button
                    @click="deleteNote(note.id)"
                    class="text-red-600 hover:text-red-800 text-sm"
                  >
                    Xóa
                  </button>
                </div>
                <p class="text-sm text-gray-600">{{ note.content }}</p>
              </div>
              <p v-if="selectedCustomer.contactNotes.length === 0" class="text-sm text-gray-500 text-center py-4">
                Chưa có ghi chú liên hệ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Note Modal -->
    <div
      v-if="showNoteModal"
      class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      @click.self="closeNoteModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-lg w-full">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-semibold text-gray-800">Thêm Ghi Chú Liên Hệ</h3>
        </div>
        <form @submit.prevent="saveNote" class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tiêu Đề *</label>
            <input
              v-model="noteForm.title"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Nội Dung *</label>
            <textarea
              v-model="noteForm.content"
              rows="4"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <div class="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              @click="closeNoteModal"
              class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Lưu
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useBranch } from '../../composables/useBranch'

const { currentBranch, getAllBranches } = useBranch()

const customers = ref([
  {
    id: 1,
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    phone: '0901234567',
    type: 'Du học sinh',
    status: 'Đang xử lý',
    address: '123 Đường ABC, Quận 1, TP.HCM',
    notes: 'Khách hàng muốn du học tại Hàn Quốc',
    branchId: 1,
    dateOfBirth: '2000-05-15',
    gender: 'Nam',
    idCard: '001234567890',
    targetCountry: 'Hàn Quốc',
    major: 'Kinh doanh',
    visaType: 'Student Visa',
    expectedDate: '2024-09-01',
    contactNotes: [
      {
        id: 1,
        title: 'Tư vấn du học',
        content: 'Đã tư vấn về chương trình du học Hàn Quốc. Khách hàng quan tâm và muốn nộp hồ sơ.',
        date: new Date('2024-01-15')
      }
    ]
  },
  {
    id: 2,
    name: 'Trần Thị B',
    email: 'tranthib@example.com',
    phone: '0907654321',
    type: 'Xuất khẩu lao động',
    status: 'Đã phê duyệt',
    address: '456 Đường XYZ, Quận 3, TP.HCM',
    notes: 'Đã hoàn thành thủ tục, chờ xuất cảnh',
    branchId: 1,
    dateOfBirth: '1995-08-20',
    gender: 'Nữ',
    idCard: '001234567891',
    targetCountry: 'Nhật Bản',
    occupation: 'Công nhân nhà máy',
    visaType: 'Technical Intern',
    expectedDate: '2024-03-15',
    actualDepartureDate: '2024-03-20',
    contactNotes: []
  },
  {
    id: 3,
    name: 'Lê Văn C',
    email: 'levanc@example.com',
    phone: '0912345678',
    type: 'Du học sinh',
    status: 'Mới',
    address: '789 Đường DEF, Quận 5, TP.HCM',
    notes: 'Khách hàng mới, chưa tư vấn',
    branchId: 2,
    dateOfBirth: '2002-03-10',
    gender: 'Nam',
    idCard: '001234567892',
    targetCountry: 'Canada',
    major: 'Công nghệ thông tin',
    visaType: 'Student Visa',
    expectedDate: '2024-09-15',
    contactNotes: []
  },
  {
    id: 4,
    name: 'Phạm Thị D',
    email: 'phamthid@example.com',
    phone: '0918765432',
    type: 'Xuất khẩu lao động',
    status: 'Đang xử lý',
    address: '321 Đường GHI, Quận 7, TP.HCM',
    notes: 'Đang chuẩn bị hồ sơ',
    branchId: 2,
    dateOfBirth: '1998-11-25',
    gender: 'Nữ',
    idCard: '001234567893',
    targetCountry: 'Hàn Quốc',
    occupation: 'Xây dựng',
    visaType: 'E-9 Visa',
    expectedDate: '2024-06-01',
    contactNotes: []
  }
])

const searchQuery = ref('')
const filterType = ref('')
const filterBranch = ref('')
const filterCountry = ref('')
const filterStatus = ref('')
const showCustomerModal = ref(false)
const showDetailsModal = ref(false)
const showNoteModal = ref(false)
const editingCustomer = ref(null)
const selectedCustomer = ref(null)

const customerForm = ref({
  name: '',
  email: '',
  phone: '',
  type: 'Du học sinh',
  status: 'Mới',
  address: '',
  notes: '',
  branchId: null,
  dateOfBirth: '',
  gender: '',
  idCard: '',
  targetCountry: '',
  major: '',
  occupation: '',
  visaType: '',
  expectedDate: '',
  actualDepartureDate: ''
})

const noteForm = ref({
  title: '',
  content: ''
})

const filteredCustomers = computed(() => {
  let result = customers.value

  // Filter by current branch if no branch filter is selected
  if (!filterBranch.value && currentBranch.value) {
    result = result.filter(c => c.branchId === currentBranch.value.id)
  } else if (filterBranch.value) {
    result = result.filter(c => c.branchId === parseInt(filterBranch.value))
  }

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(c => 
      c.name.toLowerCase().includes(query) ||
      c.email.toLowerCase().includes(query) ||
      c.phone.includes(query) ||
      (c.idCard && c.idCard.includes(query))
    )
  }

  if (filterType.value) {
    result = result.filter(c => c.type === filterType.value)
  }

  if (filterCountry.value) {
    result = result.filter(c => c.targetCountry === filterCountry.value)
  }

  if (filterStatus.value) {
    result = result.filter(c => c.status === filterStatus.value)
  }

  return result
})

const openCustomerModal = (customer = null) => {
  editingCustomer.value = customer
  if (customer) {
    customerForm.value = { ...customer }
  } else {
    customerForm.value = {
      name: '',
      email: '',
      phone: '',
      type: 'Du học sinh',
      status: 'Mới',
      address: '',
      notes: '',
      branchId: currentBranch.value?.id || null,
      dateOfBirth: '',
      gender: '',
      idCard: '',
      targetCountry: '',
      major: '',
      occupation: '',
      visaType: '',
      expectedDate: '',
      actualDepartureDate: ''
    }
  }
  showCustomerModal.value = true
}

const closeCustomerModal = () => {
  showCustomerModal.value = false
  editingCustomer.value = null
  customerForm.value = {
    name: '',
    email: '',
    phone: '',
    type: 'Du học sinh',
    status: 'Mới',
    address: '',
    notes: '',
    branchId: currentBranch.value?.id || null,
    dateOfBirth: '',
    gender: '',
    idCard: '',
    targetCountry: '',
    major: '',
    occupation: '',
    visaType: '',
    expectedDate: '',
    actualDepartureDate: ''
  }
}

const saveCustomer = () => {
  if (editingCustomer.value) {
    // Update existing customer
    const index = customers.value.findIndex(c => c.id === editingCustomer.value.id)
    if (index !== -1) {
      customers.value[index] = {
        ...customers.value[index],
        ...customerForm.value
      }
    }
  } else {
    // Create new customer
    const newCustomer = {
      id: customers.value.length + 1,
      ...customerForm.value,
      contactNotes: []
    }
    customers.value.push(newCustomer)
  }
  closeCustomerModal()
}

const deleteCustomer = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa khách hàng này?')) {
    const index = customers.value.findIndex(c => c.id === id)
    if (index !== -1) {
      customers.value.splice(index, 1)
    }
  }
}

const viewCustomerDetails = (customer) => {
  selectedCustomer.value = { ...customer }
  showDetailsModal.value = true
}

const closeDetailsModal = () => {
  showDetailsModal.value = false
  selectedCustomer.value = null
}

const openNoteModal = () => {
  noteForm.value = { title: '', content: '' }
  showNoteModal.value = true
}

const closeNoteModal = () => {
  showNoteModal.value = false
  noteForm.value = { title: '', content: '' }
}

const saveNote = () => {
  if (selectedCustomer.value) {
    const newNote = {
      id: Date.now(),
      title: noteForm.value.title,
      content: noteForm.value.content,
      date: new Date()
    }
    
    if (!selectedCustomer.value.contactNotes) {
      selectedCustomer.value.contactNotes = []
    }
    
    selectedCustomer.value.contactNotes.push(newNote)
    
    // Update in customers array
    const index = customers.value.findIndex(c => c.id === selectedCustomer.value.id)
    if (index !== -1) {
      customers.value[index].contactNotes = selectedCustomer.value.contactNotes
    }
    
    closeNoteModal()
  }
}

const deleteNote = (noteId) => {
  if (selectedCustomer.value && selectedCustomer.value.contactNotes) {
    selectedCustomer.value.contactNotes = selectedCustomer.value.contactNotes.filter(n => n.id !== noteId)
    
    // Update in customers array
    const index = customers.value.findIndex(c => c.id === selectedCustomer.value.id)
    if (index !== -1) {
      customers.value[index].contactNotes = selectedCustomer.value.contactNotes
    }
  }
}

const formatDate = (date) => {
  if (!date) return 'N/A'
  if (typeof date === 'string' && date.includes('T')) {
    return new Date(date).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  return new Date(date).toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const getStatusColor = (status) => {
  const colors = {
    'Mới': 'bg-blue-100 text-blue-800',
    'Đang xử lý': 'bg-yellow-100 text-yellow-800',
    'Đã phê duyệt': 'bg-green-100 text-green-800',
    'Đã từ chối': 'bg-red-100 text-red-800',
    'Đã xuất cảnh': 'bg-purple-100 text-purple-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

const getBranchName = (branchId) => {
  const branch = getAllBranches().find(b => b.id === branchId)
  return branch ? branch.name : 'N/A'
}

onMounted(() => {
  if (currentBranch.value) {
    customerForm.value.branchId = currentBranch.value.id
  }
  // Set default values
  customerForm.value.status = 'Mới'
  customerForm.value.type = 'Du học sinh'
})
</script>
