<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">คำสั่งซื้อของฉัน</h1>

    <div v-if="loading" class="text-center py-16">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-300 border-t-transparent"></div>
    </div>

    <div v-else-if="orders.length === 0" class="text-center py-16">
      <p class="text-6xl mb-4">📦</p>
      <p class="text-gray-500 text-lg">ยังไม่มีคำสั่งซื้อ</p>
      <router-link to="/" class="mt-4 inline-block bg-pink-500 text-white px-6 py-2 rounded-full hover:bg-pink-600 transition">
        เลือกซื้อสินค้า
      </router-link>
    </div>

    <div v-else class="space-y-4">
      <div v-for="order in orders" :key="order.orders_id" class="bg-white rounded-2xl shadow-md p-6">
        <div class="flex flex-wrap justify-between items-start gap-4 mb-4">
          <div>
            <p class="text-sm text-gray-500">คำสั่งซื้อ #{{ order.orders_id.slice(-8) }}</p>
            <p class="text-sm text-gray-500">{{ new Date(order.order_date).toLocaleDateString('th-TH') }}</p>
          </div>
          <span :class="statusClass(order.status)" class="px-3 py-1 rounded-full text-sm font-medium">
            {{ order.status }}
          </span>
        </div>

        <div class="space-y-2 mb-4">
          <div v-for="item in order.items" :key="item.product.product_id" class="flex justify-between text-sm">
            <span class="text-gray-600">{{ item.product.name }} x{{ item.quantity }}</span>
            <span>฿{{ item.subtotal.toLocaleString() }}</span>
          </div>
        </div>

        <div class="border-t pt-3 flex justify-between font-bold">
          <span>รวมทั้งหมด</span>
          <span class="text-pink-600">฿{{ order.total_price.toLocaleString() }}</span>
        </div>

        <div class="mt-3 text-sm text-gray-500">
          <p>จัดส่งไปที่: {{ order.shipping_address.address_line }} {{ order.shipping_address.province }} {{ order.shipping_address.postal_code }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import api from '../api'

const authStore = useAuthStore()
const orders = ref([])
const loading = ref(true)

function statusClass(status) {
  const classes = {
    'รอชำระเงิน': 'bg-yellow-100 text-yellow-700',
    'ชำระเงินแล้ว': 'bg-blue-100 text-blue-700',
    'กำลังจัดส่ง': 'bg-purple-100 text-purple-700',
    'จัดส่งแล้ว': 'bg-green-100 text-green-700',
    'ยกเลิก': 'bg-red-100 text-red-700'
  }
  return classes[status] || 'bg-gray-100 text-gray-700'
}

onMounted(async () => {
  try {
    const { data } = await api.get(`/orders/${authStore.user.user_id}`)
    orders.value = data
  } catch (error) {
    console.error('Failed to fetch orders:', error)
  } finally {
    loading.value = false
  }
})
</script>
