<template>
  <div>
    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b border-gray-200 flex justify-between items-center">
        <h2 class="text-2xl font-semibold text-gray-800">Ghi Chú / Lịch Hẹn</h2>
        <div class="flex space-x-2">
          <button
            @click="openNoteModal()"
            class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            + Thêm Ghi Chú
          </button>
          <button
            @click="openAppointmentModal()"
            class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            + Tạo Lịch Hẹn
          </button>
        </div>
      </div>

      <div class="p-6">
        <!-- Tabs -->
        <div class="border-b border-gray-200 mb-6">
          <nav class="flex space-x-8">
            <button
              @click="activeTab = 'notes'"
              :class="[
                'py-4 px-1 border-b-2 font-medium text-sm',
                activeTab === 'notes'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              Ghi Chú
            </button>
            <button
              @click="activeTab = 'appointments'"
              :class="[
                'py-4 px-1 border-b-2 font-medium text-sm',
                activeTab === 'appointments'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              Lịch Hẹn
            </button>
            <button
              @click="activeTab = 'reminders'"
              :class="[
                'py-4 px-1 border-b-2 font-medium text-sm',
                activeTab === 'reminders'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              Nhắc Nhở
            </button>
          </nav>
        </div>

        <!-- Notes Tab -->
        <div v-if="activeTab === 'notes'">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="note in notes"
              :key="note.id"
              class="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div class="flex justify-between items-start mb-2">
                <h4 class="font-semibold text-gray-800">{{ note.title }}</h4>
                <button
                  @click="deleteNote(note.id)"
                  class="text-red-600 hover:text-red-800 text-sm"
                >
                  Xóa
                </button>
              </div>
              <p class="text-sm text-gray-600 mb-2">{{ note.content }}</p>
              <div class="flex items-center justify-between text-xs text-gray-500">
                <span>{{ formatDateTime(note.createdDate) }}</span>
                <span v-if="note.relatedTo" class="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {{ note.relatedTo }}
                </span>
              </div>
            </div>
            <div v-if="notes.length === 0" class="col-span-full text-center text-gray-500 py-8">
              Chưa có ghi chú nào
            </div>
          </div>
        </div>

        <!-- Appointments Tab -->
        <div v-if="activeTab === 'appointments'">
          <div class="space-y-4">
            <div
              v-for="appointment in appointments"
              :key="appointment.id"
              class="bg-gray-50 rounded-lg p-4 border border-gray-200"
            >
              <div class="flex justify-between items-start">
                <div class="flex-1">
                  <div class="flex items-center space-x-3 mb-2">
                    <h4 class="font-semibold text-gray-800">{{ appointment.title }}</h4>
                    <span
                      class="px-2 py-1 text-xs font-semibold rounded-full"
                      :class="getAppointmentStatusColor(appointment.status)"
                    >
                      {{ appointment.status }}
                    </span>
                  </div>
                  <p class="text-sm text-gray-600 mb-2">{{ appointment.description }}</p>
                  <div class="flex items-center space-x-4 text-sm text-gray-500">
                    <span>📅 {{ formatDateTime(appointment.date) }}</span>
                    <span v-if="appointment.location">📍 {{ appointment.location }}</span>
                    <span v-if="appointment.relatedTo">👤 {{ appointment.relatedTo }}</span>
                  </div>
                </div>
                <div class="flex space-x-2">
                  <button
                    @click="openAppointmentModal(appointment)"
                    class="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Sửa
                  </button>
                  <button
                    @click="deleteAppointment(appointment.id)"
                    class="text-red-600 hover:text-red-800 text-sm"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
            <div v-if="appointments.length === 0" class="text-center text-gray-500 py-8">
              Chưa có lịch hẹn nào
            </div>
          </div>
        </div>

        <!-- Reminders Tab -->
        <div v-if="activeTab === 'reminders'">
          <div class="space-y-4">
            <div
              v-for="reminder in reminders"
              :key="reminder.id"
              class="bg-gray-50 rounded-lg p-4 border border-gray-200"
            >
              <div class="flex justify-between items-start">
                <div class="flex-1">
                  <div class="flex items-center space-x-3 mb-2">
                    <h4 class="font-semibold text-gray-800">{{ reminder.title }}</h4>
                    <span
                      v-if="reminder.isCompleted"
                      class="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800"
                    >
                      Đã hoàn thành
                    </span>
                    <span
                      v-else
                      class="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800"
                    >
                      Chưa hoàn thành
                    </span>
                  </div>
                  <p class="text-sm text-gray-600 mb-2">{{ reminder.description }}</p>
                  <div class="flex items-center space-x-4 text-sm text-gray-500">
                    <span>⏰ Nhắc nhở: {{ formatDateTime(reminder.reminderDate) }}</span>
                    <span v-if="reminder.relatedTo">👤 {{ reminder.relatedTo }}</span>
                  </div>
                </div>
                <div class="flex space-x-2">
                  <button
                    v-if="!reminder.isCompleted"
                    @click="completeReminder(reminder.id)"
                    class="text-green-600 hover:text-green-800 text-sm"
                  >
                    Hoàn thành
                  </button>
                  <button
                    @click="openReminderModal(reminder)"
                    class="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Sửa
                  </button>
                  <button
                    @click="deleteReminder(reminder.id)"
                    class="text-red-600 hover:text-red-800 text-sm"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
            <div v-if="reminders.length === 0" class="text-center text-gray-500 py-8">
              Chưa có nhắc nhở nào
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
          <h3 class="text-xl font-semibold text-gray-800">
            {{ editingNote ? 'Sửa Ghi Chú' : 'Thêm Ghi Chú' }}
          </h3>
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
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Liên Quan Đến</label>
            <input
              v-model="noteForm.relatedTo"
              type="text"
              placeholder="VD: Khách hàng ABC, Cơ hội XYZ..."
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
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
              {{ editingNote ? 'Cập Nhật' : 'Lưu' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Appointment Modal -->
    <div
      v-if="showAppointmentModal"
      class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      @click.self="closeAppointmentModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-lg w-full">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-semibold text-gray-800">
            {{ editingAppointment ? 'Sửa Lịch Hẹn' : 'Tạo Lịch Hẹn' }}
          </h3>
        </div>
        <form @submit.prevent="saveAppointment" class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tiêu Đề *</label>
            <input
              v-model="appointmentForm.title"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mô Tả</label>
            <textarea
              v-model="appointmentForm.description"
              rows="3"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ngày Giờ *</label>
              <input
                v-model="appointmentForm.date"
                type="datetime-local"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Địa Điểm</label>
              <input
                v-model="appointmentForm.location"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Liên Quan Đến</label>
            <input
              v-model="appointmentForm.relatedTo"
              type="text"
              placeholder="VD: Khách hàng ABC, Cơ hội XYZ..."
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Trạng Thái</label>
            <select
              v-model="appointmentForm.status"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Đã lên lịch">Đã lên lịch</option>
              <option value="Đã hoàn thành">Đã hoàn thành</option>
              <option value="Đã hủy">Đã hủy</option>
            </select>
          </div>
          <div class="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              @click="closeAppointmentModal"
              class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              {{ editingAppointment ? 'Cập Nhật' : 'Tạo Lịch Hẹn' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Reminder Modal -->
    <div
      v-if="showReminderModal"
      class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      @click.self="closeReminderModal"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-lg w-full">
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-semibold text-gray-800">
            {{ editingReminder ? 'Sửa Nhắc Nhở' : 'Tạo Nhắc Nhở' }}
          </h3>
        </div>
        <form @submit.prevent="saveReminder" class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Tiêu Đề *</label>
            <input
              v-model="reminderForm.title"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Mô Tả</label>
            <textarea
              v-model="reminderForm.description"
              rows="3"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Ngày Giờ Nhắc Nhở *</label>
            <input
              v-model="reminderForm.reminderDate"
              type="datetime-local"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Liên Quan Đến</label>
            <input
              v-model="reminderForm.relatedTo"
              type="text"
              placeholder="VD: Khách hàng ABC, Cơ hội XYZ..."
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div class="flex justify-end space-x-3 pt-4 border-t">
            <button
              type="button"
              @click="closeReminderModal"
              class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
            >
              {{ editingReminder ? 'Cập Nhật' : 'Tạo Nhắc Nhở' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('notes')

const notes = ref([
  {
    id: 1,
    title: 'Gọi điện cho khách hàng ABC',
    content: 'Cần gọi lại để xác nhận thông tin đơn hàng',
    createdDate: new Date('2024-01-15T10:00:00'),
    relatedTo: 'Khách hàng ABC'
  },
  {
    id: 2,
    title: 'Ghi chú cuộc họp',
    content: 'Khách hàng quan tâm đến sản phẩm mới, cần gửi báo giá chi tiết',
    createdDate: new Date('2024-01-14T14:30:00'),
    relatedTo: 'Cơ hội XYZ'
  }
])

const appointments = ref([
  {
    id: 1,
    title: 'Họp với Công ty ABC',
    description: 'Thảo luận về hợp đồng dự án',
    date: '2024-01-20T09:00:00',
    location: 'Văn phòng Công ty ABC',
    status: 'Đã lên lịch',
    relatedTo: 'Khách hàng ABC'
  },
  {
    id: 2,
    title: 'Demo sản phẩm',
    description: 'Demo sản phẩm cho khách hàng tiềm năng',
    date: '2024-01-22T14:00:00',
    location: 'Online',
    status: 'Đã lên lịch',
    relatedTo: 'Cơ hội XYZ'
  }
])

const reminders = ref([
  {
    id: 1,
    title: 'Gọi lại khách hàng',
    description: 'Gọi lại khách hàng ABC để xác nhận đơn hàng',
    reminderDate: '2024-01-18T10:00:00',
    isCompleted: false,
    relatedTo: 'Khách hàng ABC'
  },
  {
    id: 2,
    title: 'Gửi báo giá',
    description: 'Gửi báo giá chi tiết cho cơ hội XYZ',
    reminderDate: '2024-01-19T09:00:00',
    isCompleted: false,
    relatedTo: 'Cơ hội XYZ'
  }
])

const showNoteModal = ref(false)
const showAppointmentModal = ref(false)
const showReminderModal = ref(false)
const editingNote = ref(null)
const editingAppointment = ref(null)
const editingReminder = ref(null)

const noteForm = ref({
  title: '',
  content: '',
  relatedTo: ''
})

const appointmentForm = ref({
  title: '',
  description: '',
  date: '',
  location: '',
  status: 'Đã lên lịch',
  relatedTo: ''
})

const reminderForm = ref({
  title: '',
  description: '',
  reminderDate: '',
  relatedTo: ''
})

const openNoteModal = (note = null) => {
  editingNote.value = note
  if (note) {
    noteForm.value = { ...note }
  } else {
    noteForm.value = { title: '', content: '', relatedTo: '' }
  }
  showNoteModal.value = true
}

const closeNoteModal = () => {
  showNoteModal.value = false
  editingNote.value = null
  noteForm.value = { title: '', content: '', relatedTo: '' }
}

const saveNote = () => {
  if (editingNote.value) {
    const index = notes.value.findIndex(n => n.id === editingNote.value.id)
    if (index !== -1) {
      notes.value[index] = {
        ...notes.value[index],
        ...noteForm.value
      }
    }
  } else {
    notes.value.push({
      id: Date.now(),
      ...noteForm.value,
      createdDate: new Date()
    })
  }
  closeNoteModal()
}

const deleteNote = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa ghi chú này?')) {
    const index = notes.value.findIndex(n => n.id === id)
    if (index !== -1) {
      notes.value.splice(index, 1)
    }
  }
}

const openAppointmentModal = (appointment = null) => {
  editingAppointment.value = appointment
  if (appointment) {
    appointmentForm.value = {
      ...appointment,
      date: appointment.date.substring(0, 16)
    }
  } else {
    appointmentForm.value = {
      title: '',
      description: '',
      date: '',
      location: '',
      status: 'Đã lên lịch',
      relatedTo: ''
    }
  }
  showAppointmentModal.value = true
}

const closeAppointmentModal = () => {
  showAppointmentModal.value = false
  editingAppointment.value = null
  appointmentForm.value = {
    title: '',
    description: '',
    date: '',
    location: '',
    status: 'Đã lên lịch',
    relatedTo: ''
  }
}

const saveAppointment = () => {
  if (editingAppointment.value) {
    const index = appointments.value.findIndex(a => a.id === editingAppointment.value.id)
    if (index !== -1) {
      appointments.value[index] = {
        ...appointments.value[index],
        ...appointmentForm.value,
        date: appointmentForm.value.date
      }
    }
  } else {
    appointments.value.push({
      id: Date.now(),
      ...appointmentForm.value,
      date: appointmentForm.value.date
    })
  }
  closeAppointmentModal()
}

const deleteAppointment = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa lịch hẹn này?')) {
    const index = appointments.value.findIndex(a => a.id === id)
    if (index !== -1) {
      appointments.value.splice(index, 1)
    }
  }
}

const openReminderModal = (reminder = null) => {
  editingReminder.value = reminder
  if (reminder) {
    reminderForm.value = {
      ...reminder,
      reminderDate: reminder.reminderDate.substring(0, 16)
    }
  } else {
    reminderForm.value = {
      title: '',
      description: '',
      reminderDate: '',
      relatedTo: ''
    }
  }
  showReminderModal.value = true
}

const closeReminderModal = () => {
  showReminderModal.value = false
  editingReminder.value = null
  reminderForm.value = {
    title: '',
    description: '',
    reminderDate: '',
    relatedTo: ''
  }
}

const saveReminder = () => {
  if (editingReminder.value) {
    const index = reminders.value.findIndex(r => r.id === editingReminder.value.id)
    if (index !== -1) {
      reminders.value[index] = {
        ...reminders.value[index],
        ...reminderForm.value,
        reminderDate: reminderForm.value.reminderDate,
        isCompleted: reminders.value[index].isCompleted
      }
    }
  } else {
    reminders.value.push({
      id: Date.now(),
      ...reminderForm.value,
      reminderDate: reminderForm.value.reminderDate,
      isCompleted: false
    })
  }
  closeReminderModal()
}

const deleteReminder = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa nhắc nhở này?')) {
    const index = reminders.value.findIndex(r => r.id === id)
    if (index !== -1) {
      reminders.value.splice(index, 1)
    }
  }
}

const completeReminder = (id) => {
  const index = reminders.value.findIndex(r => r.id === id)
  if (index !== -1) {
    reminders.value[index].isCompleted = true
  }
}

const getAppointmentStatusColor = (status) => {
  const colors = {
    'Đã lên lịch': 'bg-blue-100 text-blue-800',
    'Đã hoàn thành': 'bg-green-100 text-green-800',
    'Đã hủy': 'bg-red-100 text-red-800'
  }
  return colors[status] || 'bg-gray-100 text-gray-800'
}

const formatDateTime = (date) => {
  if (typeof date === 'string') {
    date = new Date(date)
  }
  return date.toLocaleString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

