import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import MobileLayout from '../layouts/MobileLayout.vue'
import AdminLayout from '../layouts/AdminLayout.vue'
import LoginPage from '../pages/mobile/LoginPage.vue'
import HomePage from '../pages/mobile/HomePage.vue'
import CategoryPage from '../pages/mobile/CategoryPage.vue'
import ProductDetailPage from '../pages/mobile/ProductDetailPage.vue'
import MessagesPage from '../pages/mobile/MessagesPage.vue'
import CartPage from '../pages/mobile/CartPage.vue'
import ProfilePage from '../pages/mobile/ProfilePage.vue'
import AdminLoginPage from '../pages/admin/AdminLoginPage.vue'
import DashboardPage from '../pages/admin/DashboardPage.vue'
import CategoriesPage from '../pages/admin/CategoriesPage.vue'
import ProductsPage from '../pages/admin/ProductsPage.vue'
import AdminProfilePage from '../pages/admin/AdminProfilePage.vue'

const routes = [
  {
    path: '/',
    redirect: '/m/home'
  },
  {
    path: '/login',
    component: LoginPage
  },
  {
    path: '/m',
    component: MobileLayout,
    children: [
      { path: '', redirect: '/m/home' },
      { path: 'home', component: HomePage },
      { path: 'category', component: CategoryPage },
      { path: 'messages', component: MessagesPage, meta: { requiresAuth: true } },
      { path: 'cart', component: CartPage, meta: { requiresAuth: true } },
      { path: 'profile', component: ProfilePage, meta: { requiresAuth: true } }
    ]
  },
  {
    path: '/m/product/:id',
    component: ProductDetailPage
  },
  {
    path: '/admin/login',
    component: AdminLoginPage
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, adminOnly: true },
    children: [
      { path: '', redirect: '/admin/home' },
      { path: 'home', component: DashboardPage },
      { path: 'categories', component: CategoriesPage },
      { path: 'products', component: ProductsPage },
      { path: 'profile', component: AdminProfilePage }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore()

  if (authStore.token && !authStore.user) {
    try {
      await authStore.fetchProfile()
    } catch (error) {
      authStore.clearSession()
    }
  }

  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    return to.meta.adminOnly ? '/admin/login' : `/login?redirect=${encodeURIComponent(to.fullPath)}`
  }

  if (to.meta.adminOnly && !authStore.isAdmin) {
    return '/admin/login'
  }

  return true
})

export default router

