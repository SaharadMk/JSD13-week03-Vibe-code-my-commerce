<template>
  <div class="flex items-center gap-4 py-4 border-b">
    <div class="w-20 h-20 bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
      <img v-if="item.image" :src="`/images/${item.image}`" class="w-full h-full object-cover rounded-lg" @error="(e) => e.target.style.display='none'" />
      <span v-else class="text-2xl">🌸</span>
    </div>
    <div class="flex-1 min-w-0">
      <h4 class="font-medium text-gray-800 truncate">{{ item.name }}</h4>
      <p class="text-pink-600 font-bold">฿{{ (item.price * item.quantity).toLocaleString() }}</p>
    </div>
    <div class="flex items-center gap-2">
      <button @click="$emit('update', item.product_id, item.quantity - 1)" class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">-</button>
      <span class="w-8 text-center font-medium">{{ item.quantity }}</span>
      <button @click="$emit('update', item.product_id, item.quantity + 1)" class="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">+</button>
    </div>
    <button @click="$emit('remove', item.product_id)" class="text-red-400 hover:text-red-600 transition ml-2">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    </button>
  </div>
</template>

<script setup>
defineProps({
  item: { type: Object, required: true }
})

defineEmits(['update', 'remove'])
</script>
