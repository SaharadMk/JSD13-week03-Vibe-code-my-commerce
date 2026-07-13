<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <div v-if="loading" class="text-center py-16">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-300 border-t-transparent"></div>
    </div>

    <div v-else-if="!product" class="text-center py-16">
      <p class="text-6xl mb-4">😢</p>
      <p class="text-gray-500 text-lg">ไม่พบสินค้า</p>
      <router-link to="/" class="mt-4 inline-block text-pink-500 hover:text-pink-600">กลับไปหน้าแรก</router-link>
    </div>

    <div v-else class="bg-white rounded-2xl shadow-md overflow-hidden">
      <div class="md:flex">
        <div class="md:w-1/2 aspect-square bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
          <img
            v-if="product.image"
            :src="`/images/${product.image}`"
            :alt="product.name"
            class="w-full h-full object-cover"
            @error="(e) => e.target.style.display='none'"
          />
          <span v-else class="text-8xl">🌸</span>
        </div>
        <div class="md:w-1/2 p-8">
          <h1 class="text-3xl font-bold text-gray-800">{{ product.name }}</h1>
          <p class="text-gray-500 mt-4">{{ product.description }}</p>
          <div class="mt-6">
            <span class="text-3xl font-bold text-pink-600">฿{{ product.price.toLocaleString() }}</span>
          </div>
          <div class="mt-4 flex items-center gap-2">
            <span class="text-sm text-gray-500">คงเหลือ:</span>
            <span :class="product.stock > 0 ? 'text-green-600' : 'text-red-500'" class="font-medium">
              {{ product.stock > 0 ? `${product.stock} ชิ้น` : 'หมดสินค้า' }}
            </span>
          </div>

          <div class="mt-8 flex items-center gap-4">
            <div class="flex items-center border rounded-full">
              <button @click="quantity = Math.max(1, quantity - 1)" class="px-4 py-2 hover:bg-gray-100 transition rounded-l-full">-</button>
              <span class="px-4 py-2 font-medium">{{ quantity }}</span>
              <button @click="quantity++" class="px-4 py-2 hover:bg-gray-100 transition rounded-r-full">+</button>
            </div>
            <button
              @click="handleAddToCart"
              :disabled="product.stock <= 0 || adding"
              class="flex-1 bg-pink-500 text-white py-3 rounded-full font-semibold hover:bg-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ adding ? 'กำลังเพิ่ม...' : 'เพิ่มลงตะกร้า' }}
            </button>
          </div>

          <p v-if="message" class="mt-4 text-green-600 text-sm">{{ message }}</p>
          <p v-if="error" class="mt-4 text-red-500 text-sm">{{ error }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'
import api from '../api'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const product = ref(null)
const loading = ref(true)
const quantity = ref(1)
const adding = ref(false)
const message = ref('')
const error = ref('')

async function fetchProduct() {
  try {
    const { data } = await api.get(`/products/${route.params.id}`)
    product.value = data
  } catch (err) {
    product.value = null
  } finally {
    loading.value = false
  }
}

async function handleAddToCart() {
  if (!authStore.isAuthenticated) {
    router.push({ name: 'Login', query: { redirect: `/product/${route.params.id}` } })
    return
  }

  adding.value = true
  message.value = ''
  error.value = ''

  try {
    await cartStore.addToCart(route.params.id, quantity.value)
    message.value = 'เพิ่มลงตะกร้าเรียบร้อย!'
    cartStore.fetchCart(authStore.user.user_id)
  } catch (err) {
    error.value = 'ไม่สามารถเพิ่มลงตะกร้าได้'
  } finally {
    adding.value = false
  }
}

onMounted(fetchProduct)
</script>
