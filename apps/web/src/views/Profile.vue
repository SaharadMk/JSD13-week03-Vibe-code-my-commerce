<template>
  <div class="max-w-2xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">โปรไฟล์</h1>

    <div class="bg-white rounded-2xl shadow-md p-6 mb-6">
      <h2 class="text-lg font-semibold mb-4">ข้อมูลส่วนตัว</h2>
      <form @submit.prevent="handleUpdateProfile" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อ-นามสกุล</label>
          <input v-model="form.fullname" type="text" class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">เบอร์โทรศัพท์</label>
          <input v-model="form.phone" type="tel" class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">อีเมล</label>
          <input :value="authStore.user?.email" type="email" disabled class="w-full border rounded-lg px-4 py-2 bg-gray-100 text-gray-500" />
        </div>
        <p v-if="message" class="text-green-600 text-sm">{{ message }}</p>
        <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>
        <button type="submit" :disabled="saving" class="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition disabled:opacity-50">
          {{ saving ? 'กำลังบันทึก...' : 'บันทึก' }}
        </button>
      </form>
    </div>

    <div class="bg-white rounded-2xl shadow-md p-6">
      <h2 class="text-lg font-semibold mb-4">ที่อยู่จัดส่ง</h2>
      <div v-if="authStore.user?.addresses?.length" class="space-y-3">
        <div v-for="(addr, index) in authStore.user.addresses" :key="index" class="border rounded-lg p-4">
          <div class="flex justify-between items-start">
            <div>
              <span class="font-medium">{{ addr.label }}</span>
              <span v-if="addr.is_default" class="ml-2 text-xs bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full">ค่าเริ่มต้น</span>
              <p class="text-sm text-gray-600 mt-1">{{ addr.address_line }} {{ addr.street }}</p>
              <p class="text-sm text-gray-600">{{ addr.district }} {{ addr.province }} {{ addr.postal_code }}</p>
            </div>
          </div>
        </div>
      </div>
      <p v-else class="text-gray-500 text-sm">ยังไม่มีที่อยู่จัดส่ง</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()

const form = ref({ fullname: '', phone: '' })
const saving = ref(false)
const message = ref('')
const error = ref('')

onMounted(() => {
  form.value.fullname = authStore.user?.fullname || ''
  form.value.phone = authStore.user?.phone || ''
})

async function handleUpdateProfile() {
  saving.value = true
  message.value = ''
  error.value = ''
  try {
    await authStore.updateProfile(form.value)
    message.value = 'บันทึกสำเร็จ!'
  } catch (err) {
    error.value = err.response?.data?.message || 'บันทึกไม่สำเร็จ'
  } finally {
    saving.value = false
  }
}
</script>
