<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { showFailToast, showSuccessToast } from 'vant'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = reactive({
  username: 'user',
  password: '123456'
})

async function submit() {
  try {
    await authStore.login({ ...form, role: 'customer' })
    showSuccessToast('登录成功')
    router.push(route.query.redirect || '/m/home')
  } catch (error) {
    showFailToast(error.message || '登录失败')
  }
}

function reset() {
  form.username = ''
  form.password = ''
}
</script>

<template>
  <div class="login-page">
    <div class="login-panel hero-card">
      <p class="eyebrow">“微商城” 登录页分析</p>
      <h1>移动端用户登录</h1>
      <p class="desc">输入正确的用户名和密码即可登录，支持“登录”和“重置”两种操作。</p>
      <van-form @submit="submit">
        <van-cell-group inset>
          <van-field v-model="form.username" name="username" label="用户名" placeholder="请输入用户名" />
          <van-field
            v-model="form.password"
            name="password"
            type="password"
            label="密码"
            placeholder="请输入密码"
          />
        </van-cell-group>
        <div class="login-actions">
          <van-button round block type="primary" native-type="submit">登录</van-button>
          <van-button round block plain type="primary" @click="reset">重置</van-button>
        </div>
      </van-form>
      <div class="login-tips">
        <span>测试账号：`user / 123456`</span>
        <span @click="router.push('/admin/login')">进入后台管理</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 20px;
  background:
    radial-gradient(circle at top right, rgba(255, 122, 69, 0.22), transparent 26%),
    linear-gradient(180deg, #edf5ff 0%, #ffffff 100%);
}

.login-panel {
  width: 100%;
  padding: 28px 18px;
}

.eyebrow {
  color: var(--brand);
  font-weight: 700;
  margin: 0 0 12px;
}

h1 {
  margin: 0 0 8px;
  font-size: 28px;
}

.desc {
  margin: 0 0 18px;
  color: var(--muted);
  line-height: 1.6;
}

.login-actions {
  padding: 20px 16px 0;
  display: grid;
  gap: 12px;
}

.login-tips {
  margin-top: 16px;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  color: var(--muted);
}
</style>

