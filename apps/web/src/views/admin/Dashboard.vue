<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">แอดมิน - จัดการสินค้า</h1>
      <div class="flex gap-3">
        <router-link to="/admin/orders" class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition text-sm">
          ดูคำสั่งซื้อ
        </router-link>
        <router-link to="/admin/products/new" class="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition text-sm">
          + เพิ่มสินค้า
        </router-link>
      </div>
    </div>

    <div v-if="loading" class="text-center py-16">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-300 border-t-transparent"></div>
    </div>

    <div v-else class="bg-white rounded-2xl shadow-md overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-50">
          <tr>
            <th class="text-left px-6 py-3 font-medium text-gray-600">สินค้า</th>
            <th class="text-left px-6 py-3 font-medium text-gray-600">ราคา</th>
            <th class="text-left px-6 py-3 font-medium text-gray-600">สต็อก</th>
            <th class="text-right px-6 py-3 font-medium text-gray-600">จัดการ</th>
          </tr>
        </thead>
        <tbody class="divide-y">
          <tr v-for="product in products" :key="product.product_id" class="hover:bg-gray-50">
            <td class="px-6 py-4">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span class="text-xl">🌸</span>
                </div>
                <div>
                  <p class="font-medium">{{ product.name }}</p>
                  <p class="text-xs text-gray-500 truncate max-w-[200px]">{{ product.description }}</p>
                </div>
              </div>
            </td>
            <td class="px-6 py-4 font-medium text-pink-600">฿{{ product.price.toLocaleString() }}</td>
            <td class="px-6 py-4">
              <span :class="product.stock > 0 ? 'text-green-600' : 'text-red-500'">{{ product.stock }}</span>
            </td>
            <td class="px-6 py-4 text-right">
              <router-link :to="`/admin/products/${product.product_id}/edit`" class="text-blue-500 hover:text-blue-700 mr-3">แก้ไข</router-link>
              <button @click="handleDelete(product.product_id)" class="text-red-500 hover:text-red-700">ลบ</button>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="products.length === 0" class="text-center text-gray-500 py-8">ยังไม่มีสินค้า</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../api'

const products = ref([])
const loading = ref(true)

async function fetchProducts() {
  try {
    const { data } = await api.get('/products')
    products.value = data
  } catch (error) {
    console.error('Failed to fetch products:', error)
  } finally {
    loading.value = false
  }
}

async function handleDelete(productId) {
  if (!confirm('ต้องการลบสินค้านี้?')) return
  try {
    await api.delete(`/products/${productId}`)
    products.value = products.value.filter(p => p.product_id !== productId)
  } catch (error) {
    alert('ลบสินค้าไม่สำเร็จ')
  }
}

onMounted(fetchProducts)
</script>
