<template>
  <router-link :to="`/product/${product.product_id}`" class="block bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden group">
    <div class="aspect-square bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center overflow-hidden">
      <img
        v-if="product.image"
        :src="`/images/${product.image}`"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        @error="handleImgError"
      />
      <span v-else class="text-6xl">🌸</span>
    </div>
    <div class="p-4">
      <h3 class="font-semibold text-gray-800 text-lg">{{ product.name }}</h3>
      <p class="text-sm text-gray-500 mt-1 line-clamp-2">{{ product.description }}</p>
      <div class="flex justify-between items-center mt-3">
        <span class="text-pink-600 font-bold text-xl">฿{{ product.price.toLocaleString() }}</span>
        <span class="text-xs text-gray-400">คงเหลือ {{ product.stock }}</span>
      </div>
    </div>
  </router-link>
</template>

<script setup>
defineProps({
  product: { type: Object, required: true }
})

function handleImgError(e) {
  e.target.style.display = 'none'
}
</script>
