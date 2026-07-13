<template>
  <footer class="bg-gray-800 text-gray-300 mt-16">
    <div class="max-w-7xl mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <span class="text-2xl">🌸</span>
            <span class="text-xl font-bold text-white">Flower Shop</span>
          </div>
          <p class="text-sm">ร้านจัดดอกไม้ออนไลน์ ดอกไม้สดใหม่ จัดส่งทั่วประเทศ</p>
        </div>
        <div>
          <h3 class="font-semibold text-white mb-3">ลิงก์ด่วน</h3>
          <div class="space-y-2 text-sm">
            <router-link to="/" class="block hover:text-pink-400 transition">หน้าแรก</router-link>
            <router-link to="/cart" class="block hover:text-pink-400 transition">ตะกร้าสินค้า</router-link>
            <router-link to="/orders" class="block hover:text-pink-400 transition">คำสั่งซื้อ</router-link>
          </div>
        </div>
        <div>
          <h3 class="font-semibold text-white mb-3">ติดต่อเรา</h3>
          <div class="space-y-2 text-sm">
            <p>📞 081-234-5678</p>
            <p>📧 info@flowershop.com</p>
            <p>📍 กรุงเทพมหานคร, ประเทศไทย</p>
          </div>
        </div>
      </div>
      <div class="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
        <p>&copy; 2026 Flower Shop. สงวนลิขสิทธิ์ทุกประการ</p>
      </div>
    </div>
  </footer>
</template>
