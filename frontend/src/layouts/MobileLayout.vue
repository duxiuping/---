<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const tabbar = [
  { label: '首页', path: '/m/home', icon: 'home-o' },
  { label: '分类', path: '/m/category', icon: 'apps-o' },
  { label: '消息', path: '/m/messages', icon: 'chat-o' },
  { label: '购物车', path: '/m/cart', icon: 'shopping-cart-o' },
  { label: '我的', path: '/m/profile', icon: 'manager-o' }
]

const active = computed(() => {
  const current = tabbar.findIndex((item) => route.path.startsWith(item.path))
  return current === -1 ? 0 : current
})
</script>

<template>
  <div class="mobile-shell">
    <main class="mobile-main">
      <router-view />
    </main>
    <van-tabbar :model-value="active" fixed active-color="#ff7a45">
      <van-tabbar-item
        v-for="(item, index) in tabbar"
        :key="item.path"
        :icon="item.icon"
        :badge="item.path === '/m/cart' && cartStore.badge ? String(cartStore.badge) : ''"
        @click="router.push(item.path)"
      >
        {{ item.label }}
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

