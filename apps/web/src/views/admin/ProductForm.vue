<template>
  <div class="max-w-2xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">{{ isEdit ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่' }}</h1>

    <div class="bg-white rounded-2xl shadow-md p-6">
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อสินค้า</label>
          <input v-model="form.name" type="text" required class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">รายละเอียด</label>
          <textarea v-model="form.description" rows="3" class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"></textarea>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">ราคา (฿)</label>
            <input v-model.number="form.price" type="number" min="0" required class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">สต็อก</label>
            <input v-model.number="form.stock" type="number" min="0" class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ประเภท</label>
          <select v-model="form.category" class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300">
            <option value="ทั่วไป">ทั่วไป</option>
            <option value="กุหลาบ">กุหลาบ</option>
            <option value="ทานตะวัน">ทานตะวัน</option>
            <option value="ลิลลี่">ลิลลี่</option>
            <option value="ทิวลิป">ทิวลิป</option>
            <option value="เดซี่">เดซี่</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อไฟล์รูปภาพ</label>
          <input v-model="form.image" type="text" class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" placeholder="例: rose.jpg" />
        </div>
        <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>
        <div class="flex gap-3 pt-4">
          <button type="submit" :disabled="saving" class="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition disabled:opacity-50">
            {{ saving ? 'กำลังบันทึก...' : 'บันทึก' }}
          </button>
          <router-link to="/admin" class="border px-6 py-2 rounded-lg hover:bg-gray-50 transition">ยกเลิก</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../../api'

const route = useRoute()
const router = useRouter()

const isEdit = computed(() => !!route.params.id)
const saving = ref(false)
const error = ref('')

const form = ref({
  name: '',
  description: '',
  price: 0,
  stock: 0,
  image: '',
  category: 'ทั่วไป'
})

onMounted(async () => {
  if (isEdit.value) {
    try {
      const { data } = await api.get(`/products/${route.params.id}`)
      form.value = {
        name: data.name,
        description: data.description,
        price: data.price,
        stock: data.stock,
        image: data.image,
        category: data.category || 'ทั่วไป'
      }
    } catch (err) {
      error.value = 'ไม่พบสินค้า'
    }
  }
})

async function handleSubmit() {
  saving.value = true
  error.value = ''

  try {
    if (isEdit.value) {
      await api.put(`/products/${route.params.id}`, form.value)
    } else {
      await api.post('/products', form.value)
    }
    router.push('/admin')
  } catch (err) {
    error.value = err.response?.data?.message || 'บันทึกไม่สำเร็จ'
  } finally {
    saving.value = false
  }
}
</script>
