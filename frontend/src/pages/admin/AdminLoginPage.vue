<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  username: 'admin',
  password: '123456'
})

async function submit() {
  try {
    await authStore.login({ ...form, role: 'admin' })
    ElMessage.success('登录成功')
    router.push('/admin/home')
  } catch (error) {
    ElMessage.error(error.message || '登录失败')
  }
}

function reset() {
  form.username = ''
  form.password = ''
}
</script>

<template>
  <div class="admin-login">
    <div class="admin-login-card admin-card">
      <p class="title-tip">“微商城” 后台登录页</p>
      <h1>商品与分类统一管理</h1>
      <p class="sub-tip">支持输入用户名、密码登录；支持重置按钮清空当前表单。</p>
      <el-form label-position="top" :model="form">
        <el-form-item label="用户名">
          <el-input v-model="form.username" placeholder="请输入管理员账号" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" show-password placeholder="请输入密码" />
        </el-form-item>
        <div class="action-row">
          <el-button type="primary" size="large" @click="submit">登录</el-button>
          <el-button size="large" @click="reset">重置</el-button>
          <el-button link @click="router.push('/m/home')">返回商城主页</el-button>
        </div>
      </el-form>
      <div class="default-user">默认管理员：`admin / 123456`</div>
    </div>
  </div>
</template>

<style scoped>
.admin-login {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  background:
    radial-gradient(circle at top left, rgba(22, 119, 210, 0.18), transparent 24%),
    linear-gradient(135deg, #eef6ff 0%, #f7fbff 100%);
}

.admin-login-card {
  width: min(480px, 100%);
}

.title-tip {
  margin: 0 0 10px;
  color: var(--brand);
  font-weight: 700;
}

h1 {
  margin: 0 0 8px;
}

.sub-tip {
  margin: 0 0 22px;
  color: var(--muted);
  line-height: 1.6;
}

.action-row {
  display: flex;
  gap: 12px;
  align-items: center;
}

.default-user {
  margin-top: 16px;
  color: var(--muted);
}
</style>
