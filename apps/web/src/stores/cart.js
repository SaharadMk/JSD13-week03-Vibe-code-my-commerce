import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../api'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const loading = ref(false)

  const itemCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const totalPrice = computed(() => items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0))

  async function fetchCart(userId) {
    loading.value = true
    try {
      const { data } = await api.get(`/cart/${userId}`)
      items.value = data.items || []
    } catch (error) {
      console.error('Failed to fetch cart:', error)
    } finally {
      loading.value = false
    }
  }

  async function addToCart(productId, quantity = 1) {
    const { data } = await api.post('/cart', { product_id: productId, quantity })
    items.value = data.items || []
  }

  async function updateQuantity(productId, quantity) {
    const { data } = await api.put('/cart/1', { product_id: productId, quantity })
    items.value = data.items || []
  }

  async function removeItem(productId) {
    const { data } = await api.delete(`/cart/1/${productId}`)
    items.value = data.items || []
  }

  async function clearCart() {
    items.value = []
  }

  function setCartWithProducts(cartItems, products) {
    items.value = cartItems.map(item => {
      const product = products.find(p => p.product_id === item.product_id)
      return {
        ...item,
        name: product?.name || '',
        price: product?.price || 0,
        image: product?.image || ''
      }
    })
  }

  return { items, loading, itemCount, totalPrice, fetchCart, addToCart, updateQuantity, removeItem, clearCart, setCartWithProducts }
})
