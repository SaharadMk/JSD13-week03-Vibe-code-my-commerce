<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <h1 class="text-2xl font-bold text-gray-800 mb-6">ตะกร้าสินค้า</h1>

    <div v-if="loading" class="text-center py-16">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-300 border-t-transparent"></div>
    </div>

    <div v-else-if="cartItems.length === 0" class="text-center py-16">
      <p class="text-6xl mb-4">🛒</p>
      <p class="text-gray-500 text-lg">ตะกร้าสินค้าว่างเปล่า</p>
      <router-link to="/" class="mt-4 inline-block bg-pink-500 text-white px-6 py-2 rounded-full hover:bg-pink-600 transition">
        เลือกซื้อสินค้า
      </router-link>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2">
        <CartItem
          v-for="item in cartItems"
          :key="item.product_id"
          :item="item"
          @update="handleUpdate"
          @remove="handleRemove"
        />
      </div>

      <div class="bg-white rounded-2xl shadow-md p-6 h-fit sticky top-24">
        <h2 class="text-lg font-semibold mb-4">สรุปคำสั่งซื้อ</h2>
        <div class="space-y-2 text-sm">
          <div class="flex justify-between">
            <span class="text-gray-600">จำนวนสินค้า</span>
            <span>{{ cartStore.itemCount }} ชิ้น</span>
          </div>
          <div class="flex justify-between text-lg font-bold pt-2 border-t">
            <span>รวมทั้งหมด</span>
            <span class="text-pink-600">฿{{ cartStore.totalPrice.toLocaleString() }}</span>
          </div>
        </div>
        <router-link
          to="/checkout"
          class="mt-6 block w-full bg-pink-500 text-white py-3 rounded-full text-center font-semibold hover:bg-pink-600 transition"
        >
          ดำเนินการชำระเงิน
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'
import api from '../api'
import CartItem from '../components/CartItem.vue'

const authStore = useAuthStore()
const cartStore = useCartStore()
const loading = ref(true)
const products = ref([])

const cartItems = computed(() => {
  return cartStore.items.map(item => {
    const product = products.value.find(p => p.product_id === item.product_id)
    return {
      ...item,
      name: product?.name || 'ไม่พบสินค้า',
      price: product?.price || 0,
      image: product?.image || ''
    }
  })
})

async function fetchCartData() {
  try {
    await cartStore.fetchCart(authStore.user.user_id)
    if (cartStore.items.length > 0) {
      const ids = cartStore.items.map(i => i.product_id)
      const { data } = await api.get('/products')
      products.value = data.filter(p => ids.includes(p.product_id))
    }
  } catch (error) {
    console.error('Failed to fetch cart:', error)
  } finally {
    loading.value = false
  }
}

async function handleUpdate(productId, quantity) {
  if (quantity <= 0) {
    await handleRemove(productId)
    return
  }
  await cartStore.updateQuantity(productId, quantity)
  await fetchCartData()
}

async function handleRemove(productId) {
  await cartStore.removeItem(productId)
  await fetchCartData()
}

onMounted(fetchCartData)
</script>
