<script setup>
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import api from '../../api/client'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()
const avatarForm = reactive({
  avatarUrl: authStore.user?.avatarUrl || ''
})
const passwordForm = reactive({
  password: '',
  confirmPassword: ''
})

function chooseAvatar() {
  avatarForm.avatarUrl = 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=300&q=80'
}

async function uploadAvatar() {
  await api.post('/profile/avatar', avatarForm)
  await authStore.fetchProfile()
  ElMessage.success('头像已更新')
}

async function updatePassword() {
  if (passwordForm.password !== passwordForm.confirmPassword) {
    ElMessage.error('两次输入的密码不一致')
    return
  }
  await api.post('/profile/password', { password: passwordForm.password })
  ElMessage.success('密码已修改')
  passwordForm.password = ''
  passwordForm.confirmPassword = ''
}

function resetPasswordForm() {
  passwordForm.password = ''
  passwordForm.confirmPassword = ''
}
</script>

<template>
  <div class="profile-grid">
    <div class="admin-card">
      <h2>左侧模块</h2>
      <p class="intro">用于修改用户头像信息，支持“选择头像”和“上传头像”两个操作。</p>
      <div class="avatar-box">
        <img :src="avatarForm.avatarUrl || authStore.user?.avatarUrl" alt="avatar" />
        <div>
          <div class="name">{{ authStore.user?.username }}</div>
          <div class="bio">{{ authStore.user?.bio }}</div>
        </div>
      </div>
      <el-form label-position="top">
        <el-form-item label="头像 URL">
          <el-input v-model="avatarForm.avatarUrl" placeholder="请输入头像地址" />
        </el-form-item>
        <div class="btn-row">
          <el-button @click="chooseAvatar">选择头像</el-button>
          <el-button type="primary" @click="uploadAvatar">上传头像</el-button>
        </div>
      </el-form>
    </div>

    <div class="admin-card">
      <h2>右侧模块</h2>
      <p class="intro">用于修改个人账户密码，支持“提交”和“重置”两个按钮。</p>
      <el-form label-position="top">
        <el-form-item label="新密码">
          <el-input v-model="passwordForm.password" type="password" show-password />
        </el-form-item>
        <el-form-item label="确认密码">
          <el-input v-model="passwordForm.confirmPassword" type="password" show-password />
        </el-form-item>
        <div class="btn-row">
          <el-button type="primary" @click="updatePassword">提交</el-button>
          <el-button @click="resetPasswordForm">重置</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<style scoped>
.profile-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.intro {
  color: var(--muted);
  line-height: 1.6;
}

.avatar-box {
  display: flex;
  gap: 16px;
  align-items: center;
  margin: 22px 0;
}

.avatar-box img {
  width: 96px;
  height: 96px;
  border-radius: 999px;
  object-fit: cover;
}

.name {
  font-size: 22px;
  font-weight: 700;
}

.bio {
  margin-top: 8px;
  color: var(--muted);
}

.btn-row {
  display: flex;
  gap: 12px;
}

@media (max-width: 980px) {
  .profile-grid {
    grid-template-columns: 1fr;
  }
}
</style>
