<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowDown } from '@element-plus/icons-vue'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const menuItems = [
  { label: '首页', path: '/admin/home' },
  { label: '分类管理', path: '/admin/categories' },
  { label: '商品管理', path: '/admin/products' },
  { label: '个人中心', path: '/admin/profile' }
]

const activePath = computed(() => route.path)

function goTo(path) {
  router.push(path)
}

function handleCommand(command) {
  if (command === 'profile') {
    router.push('/admin/profile')
    return
  }
  authStore.logout()
  ElMessage.success('已退出登录')
  router.push('/admin/login')
}
</script>

<template>
  <div class="admin-shell">
    <aside class="admin-sidebar">
      <div class="brand-block">“微商城” 后台管理系统</div>
      <nav class="admin-nav">
        <button
          v-for="item in menuItems"
          :key="item.path"
          class="admin-nav-item"
          :class="{ active: activePath === item.path }"
          @click="goTo(item.path)"
        >
          {{ item.label }}
        </button>
      </nav>
    </aside>
    <section class="admin-content">
      <header class="admin-header">
        <div class="admin-header-title">{{ menuItems.find((item) => item.path === activePath)?.label || '管理后台' }}</div>
        <el-dropdown @command="handleCommand">
          <span class="admin-user">
            <img :src="authStore.user?.avatarUrl" alt="avatar" />
            <span>{{ authStore.user?.username || 'user' }}</span>
            <el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">个人中心</el-dropdown-item>
              <el-dropdown-item command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </header>
      <main class="admin-main">
        <router-view />
      </main>
    </section>
  </div>
</template>

