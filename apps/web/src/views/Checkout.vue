<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">ชำระเงิน</h1>

    <div v-if="cartStore.items.length === 0" class="text-center py-16">
      <p class="text-gray-500">ตะกร้าสินค้าว่างเปล่า</p>
      <router-link to="/" class="mt-4 inline-block text-pink-500 hover:text-pink-600">เลือกซื้อสินค้า</router-link>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-white rounded-2xl shadow-md p-6">
          <h2 class="text-lg font-semibold mb-4">ที่อยู่จัดส่ง</h2>
          <form class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อผู้รับ</label>
                <input v-model="form.fullname" type="text" required class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">เบอร์โทร</label>
                <input v-model="form.phone" type="tel" required class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">ที่อยู่</label>
              <input v-model="form.address_line" type="text" required class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" placeholder="บ้านเลขที่ / หมู่" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">ถนน</label>
              <input v-model="form.street" type="text" class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
            </div>
            <div class="grid grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">แขวง/ตำบล</label>
                <input v-model="form.district" type="text" class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">จังหวัด</label>
                <input v-model="form.province" type="text" required class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">รหัสไปรษณีย์</label>
                <input v-model="form.postal_code" type="text" required class="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300" />
              </div>
            </div>
          </form>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-md p-6 h-fit sticky top-24">
        <h2 class="text-lg font-semibold mb-4">สรุปคำสั่งซื้อ</h2>
        <div class="space-y-3 mb-4">
          <div v-for="item in cartItems" :key="item.product_id" class="flex justify-between text-sm">
            <span class="text-gray-600">{{ item.name }} x{{ item.quantity }}</span>
            <span>฿{{ (item.price * item.quantity).toLocaleString() }}</span>
          </div>
        </div>
        <div class="border-t pt-3">
          <div class="flex justify-between text-lg font-bold">
            <span>รวมทั้งหมด</span>
            <span class="text-pink-600">฿{{ cartStore.totalPrice.toLocaleString() }}</span>
          </div>
        </div>
        <p v-if="error" class="mt-4 text-red-500 text-sm">{{ error }}</p>
        <button
          @click="handleOrder"
          :disabled="ordering"
          class="mt-6 block w-full bg-pink-500 text-white py-3 rounded-full text-center font-semibold hover:bg-pink-600 transition disabled:opacity-50"
        >
          {{ ordering ? 'กำลังดำเนินการ...' : 'สั่งซื้อ' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'
import api from '../api'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const ordering = ref(false)
const error = ref('')
const products = ref([])

const form = ref({
  fullname: '',
  phone: '',
  address_line: '',
  street: '',
  district: '',
  province: '',
  postal_code: ''
})

const cartItems = computed(() => {
  return cartStore.items.map(item => {
    const product = products.value.find(p => p.product_id === item.product_id)
    return {
      ...item,
      name: product?.name || '',
      price: product?.price || 0
    }
  })
})

onMounted(async () => {
  form.value.fullname = authStore.user?.fullname || ''
  form.value.phone = authStore.user?.phone || ''

  if (authStore.user?.addresses?.length) {
    const addr = authStore.user.addresses.find(a => a.is_default) || authStore.user.addresses[0]
    form.value.address_line = addr.address_line || ''
    form.value.street = addr.street || ''
    form.value.district = addr.district || ''
    form.value.province = addr.province || ''
    form.value.postal_code = addr.postal_code || ''
  }

  await cartStore.fetchCart(authStore.user.user_id)
  if (cartStore.items.length > 0) {
    const { data } = await api.get('/products')
    products.value = data
  }
})

async function handleOrder() {
  if (!form.value.address_line || !form.value.province || !form.value.postal_code) {
    error.value = 'กรุณากรอกที่อยู่ให้ครบถ้วน'
    return
  }

  ordering.value = true
  error.value = ''

  try {
    await api.post('/orders', {
      shipping_address: {
        label: 'บ้าน',
        ...form.value
      }
    })
    cartStore.clearCart()
    router.push('/orders')
  } catch (err) {
    error.value = err.response?.data?.message || 'สั่งซื้อไม่สำเร็จ'
  } finally {
    ordering.value = false
  }
}
</script>
