<template>
  <div class="max-w-7xl mx-auto px-4 py-8">
    <div class="mb-8 text-center">
      <h1 class="text-4xl font-bold text-gray-800">🌸 ร้านจัดดอกไม้</h1>
      <p class="text-gray-500 mt-2">ดอกไม้สดใหม่ จัดส่งทั่วประเทศ</p>
    </div>

    <div class="flex flex-col sm:flex-row gap-4 mb-8">
      <div class="flex-1">
        <input
          v-model="search"
          @keyup.enter="fetchProducts"
          type="text"
          placeholder="ค้นหาดอกไม้..."
          class="w-full border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
        />
      </div>
      <select v-model="category" @change="fetchProducts" class="border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300">
        <option value="">ทุกประเภท</option>
        <option value="กุหลาบ">กุหลาบ</option>
        <option value="ทานตะวัน">ทานตะวัน</option>
        <option value="ลิลลี่">ลิลลี่</option>
        <option value="ทิวลิป">ทิวลิป</option>
        <option value="เดซี่">เดซี่</option>
      </select>
    </div>

    <div v-if="loading" class="text-center py-16">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-300 border-t-transparent"></div>
      <p class="mt-2 text-gray-500">กำลังโหลด...</p>
    </div>

    <div v-else-if="products.length === 0" class="text-center py-16">
      <p class="text-6xl mb-4">🌺</p>
      <p class="text-gray-500">ไม่พบสินค้า</p>
    </div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <ProductCard v-for="product in products" :key="product.product_id" :product="product" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api'
import ProductCard from '../components/ProductCard.vue'

const route = useRoute()
const products = ref([])
const loading = ref(true)
const search = ref('')
const category = ref('')

async function fetchProducts() {
  loading.value = true
  try {
    const params = {}
    if (search.value) params.search = search.value
    if (category.value) params.category = category.value
    const { data } = await api.get('/products', { params })
    products.value = data
  } catch (error) {
    console.error('Failed to fetch products:', error)
  } finally {
    loading.value = false
  }
}

watch(() => route.query.search, (val) => {
  if (val) {
    search.value = val
    fetchProducts()
  }
})

onMounted(() => {
  if (route.query.search) {
    search.value = route.query.search
  }
  fetchProducts()
})
</script>
