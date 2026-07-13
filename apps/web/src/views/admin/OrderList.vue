<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">แอดมิน - คำสั่งซื้อ</h1>
      <router-link to="/admin" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition text-sm">
        กลับ
      </router-link>
    </div>

    <div v-if="loading" class="text-center py-16">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-300 border-t-transparent"></div>
    </div>

    <div v-else-if="orders.length === 0" class="text-center py-16">
      <p class="text-gray-500">ยังไม่มีคำสั่งซื้อ</p>
    </div>

    <div v-else class="space-y-4">
      <div v-for="order in orders" :key="order.orders_id" class="bg-white rounded-2xl shadow-md p-6">
        <div class="flex flex-wrap justify-between items-start gap-4 mb-4">
          <div>
            <p class="font-medium">คำสั่งซื้อ #{{ order.orders_id.slice(-8) }}</p>
            <p class="text-sm text-gray-500">{{ order.customer.fullname }} - {{ order.customer.email }}</p>
            <p class="text-sm text-gray-500">{{ new Date(order.order_date).toLocaleDateString('th-TH') }}</p>
          </div>
          <div class="flex items-center gap-3">
            <select
              :value="order.status"
              @change="updateStatus(order.orders_id, $event.target.value)"
              class="border rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-pink-300"
            >
              <option>รอชำระเงิน</option>
              <option>ชำระเงินแล้ว</option>
              <option>กำลังจัดส่ง</option>
              <option>จัดส่งแล้ว</option>
              <option>ยกเลิก</option>
            </select>
          </div>
        </div>

        <div class="space-y-2 mb-3">
          <div v-for="item in order.items" :key="item.product.product_id" class="flex justify-between text-sm">
            <span class="text-gray-600">{{ item.product.name }} x{{ item.quantity }}</span>
            <span>฿{{ item.subtotal.toLocaleString() }}</span>
          </div>
        </div>

        <div class="border-t pt-3 flex justify-between font-bold text-sm">
          <span>จัดส่งไปที่: {{ order.shipping_address.address_line }} {{ order.shipping_address.province }} {{ order.shipping_address.postal_code }}</span>
          <span class="text-pink-600">฿{{ order.total_price.toLocaleString() }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../api'

const orders = ref([])
const loading = ref(true)

async function fetchOrders() {
  try {
    const { data } = await api.get('/orders')
    orders.value = data
  } catch (error) {
    console.error('Failed to fetch orders:', error)
  } finally {
    loading.value = false
  }
}

async function updateStatus(orderId, status) {
  try {
    await api.put(`/orders/${orderId}/status`, { status })
    const order = orders.value.find(o => o.orders_id === orderId)
    if (order) order.status = status
  } catch (error) {
    alert('อัพเดทสถานะไม่สำเร็จ')
  }
}

onMounted(fetchOrders)
</script>
