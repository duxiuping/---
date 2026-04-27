<script setup>
import { onMounted, ref } from 'vue'
import api from '../../api/client'

const messages = ref([])

async function loadData() {
  const result = await api.get('/messages')
  messages.value = result.items
}

onMounted(loadData)
</script>

<template>
  <div class="page-block">
    <div class="section-title">
      <h3>消息中心</h3>
      <span>群组消息 / 客服记录</span>
    </div>
    <div class="hero-card message-panel">
      <button v-for="item in messages" :key="item.id" class="message-card">
        <div class="message-top">
          <strong>{{ item.title }}</strong>
          <span>{{ item.updatedAt }}</span>
        </div>
        <p>{{ item.subtitle }}</p>
        <div class="message-footer">
          <span class="type-tag">{{ item.type }}</span>
          <span class="unread">{{ item.unreadCount }} 条未读</span>
        </div>
      </button>
    </div>
  </div>
</template>

<style scoped>
.message-panel {
  padding: 8px 14px;
}

.message-card {
  width: 100%;
  border: 0;
  background: transparent;
  padding: 16px 0;
  text-align: left;
  border-bottom: 1px solid var(--line);
}

.message-card:last-child {
  border-bottom: 0;
}

.message-top,
.message-footer {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
}

.message-card p {
  margin: 10px 0;
  color: var(--muted);
  line-height: 1.6;
}

.type-tag {
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(22, 119, 210, 0.1);
  color: var(--brand);
  font-size: 12px;
}

.unread {
  color: var(--accent);
  font-size: 12px;
}
</style>

