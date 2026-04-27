<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showSuccessToast } from 'vant'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

function logout() {
  authStore.logout()
  showSuccessToast('已退出登录')
  router.push('/login')
}

onMounted(() => authStore.fetchProfile())
</script>

<template>
  <div class="page-block">
    <div class="hero-card profile-header">
      <img :src="authStore.user?.avatarUrl" alt="avatar" />
      <div>
        <p>当前登录用户</p>
        <h2>{{ authStore.user?.username }}</h2>
        <span>{{ authStore.user?.bio }}</span>
      </div>
    </div>

    <div class="hero-card profile-menu">
      <van-cell title="用户名" :value="authStore.user?.username" />
      <van-cell title="手机号" :value="authStore.user?.phone" />
      <van-cell title="收货地址" :value="authStore.user?.address" />
      <van-cell title="后台管理" is-link @click="router.push('/admin/login')" />
    </div>

    <van-button block round type="danger" class="logout-btn" @click="logout">退出</van-button>
  </div>
</template>

<style scoped>
.profile-header {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 18px;
}

.profile-header img {
  width: 78px;
  height: 78px;
  border-radius: 999px;
  object-fit: cover;
}

.profile-header p,
.profile-header span {
  margin: 0;
  color: var(--muted);
}

.profile-header h2 {
  margin: 8px 0 6px;
}

.profile-menu {
  margin-top: 16px;
  overflow: hidden;
}

.logout-btn {
  margin-top: 22px;
}
</style>
