<template>
  <nav class="bg-white shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <router-link to="/" class="flex items-center space-x-2">
          <span class="text-2xl">🌸</span>
          <span class="text-xl font-bold text-pink-600">Flower Shop</span>
        </router-link>

        <div class="hidden md:flex items-center space-x-4">
          <router-link to="/" class="text-gray-700 hover:text-pink-600 transition">หน้าแรก</router-link>

          <div class="relative">
            <input
              v-model="searchQuery"
              @keyup.enter="handleSearch"
              type="text"
              placeholder="ค้นหาดอกไม้..."
              class="border rounded-full px-4 py-1.5 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>

          <template v-if="authStore.isAuthenticated">
            <router-link to="/cart" class="relative text-gray-700 hover:text-pink-600 transition">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              <span v-if="cartStore.itemCount > 0" class="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {{ cartStore.itemCount }}
              </span>
            </router-link>
            <router-link to="/orders" class="text-gray-700 hover:text-pink-600 transition">คำสั่งซื้อ</router-link>
            <router-link to="/profile" class="text-gray-700 hover:text-pink-600 transition">
              {{ authStore.user?.fullname }}
            </router-link>
            <button v-if="authStore.isAdmin" @click="$router.push('/admin')" class="text-gray-700 hover:text-pink-600 transition">
              แอดมิน
            </button>
            <button @click="handleLogout" class="text-gray-500 hover:text-red-500 transition text-sm">
              ออกจากระบบ
            </button>
          </template>
          <template v-else>
            <router-link to="/login" class="text-gray-700 hover:text-pink-600 transition">เข้าสู่ระบบ</router-link>
            <router-link to="/register" class="bg-pink-500 text-white px-4 py-1.5 rounded-full hover:bg-pink-600 transition">
              สมัครสมาชิก
            </router-link>
          </template>
        </div>

        <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden text-gray-700">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <div v-if="mobileMenuOpen" class="md:hidden pb-4 space-y-2">
        <router-link to="/" class="block px-2 py-1 text-gray-700 hover:text-pink-600" @click="mobileMenuOpen = false">หน้าแรก</router-link>
        <template v-if="authStore.isAuthenticated">
          <router-link to="/cart" class="block px-2 py-1 text-gray-700 hover:text-pink-600" @click="mobileMenuOpen = false">ตะกร้าสินค้า ({{ cartStore.itemCount }})</router-link>
          <router-link to="/orders" class="block px-2 py-1 text-gray-700 hover:text-pink-600" @click="mobileMenuOpen = false">คำสั่งซื้อ</router-link>
          <router-link to="/profile" class="block px-2 py-1 text-gray-700 hover:text-pink-600" @click="mobileMenuOpen = false">โปรไฟล์</router-link>
          <button @click="handleLogout" class="block px-2 py-1 text-red-500">ออกจากระบบ</button>
        </template>
        <template v-else>
          <router-link to="/login" class="block px-2 py-1 text-gray-700 hover:text-pink-600" @click="mobileMenuOpen = false">เข้าสู่ระบบ</router-link>
          <router-link to="/register" class="block px-2 py-1 text-pink-600 font-bold" @click="mobileMenuOpen = false">สมัครสมาชิก</router-link>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const searchQuery = ref('')
const mobileMenuOpen = ref(false)

function handleSearch() {
  if (searchQuery.value.trim()) {
    router.push({ path: '/', query: { search: searchQuery.value.trim() } })
    mobileMenuOpen.value = false
  }
}

function handleLogout() {
  authStore.logout()
  cartStore.clearCart()
  mobileMenuOpen.value = false
  router.push('/')
}

onMounted(() => {
  if (authStore.isAuthenticated) {
    cartStore.fetchCart(authStore.user.user_id)
  }
})
</script>
