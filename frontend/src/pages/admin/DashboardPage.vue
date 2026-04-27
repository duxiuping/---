<script setup>
import { onMounted, ref } from 'vue'
import api from '../../api/client'

const dashboard = ref({
  stats: [],
  latestProducts: []
})

async function loadData() {
  dashboard.value = await api.get('/admin/dashboard')
}

onMounted(loadData)
</script>

<template>
  <div class="dashboard-page">
    <div class="stat-grid">
      <div v-for="item in dashboard.stats" :key="item.label" class="admin-card stat-card">
        <span>{{ item.label }}</span>
        <strong>{{ item.value }}</strong>
        <p>{{ item.tip }}</p>
      </div>
    </div>

    <div class="admin-card dashboard-table">
      <div class="section-title">
        <h3>最新上架商品</h3>
        <span>与首页推荐联动</span>
      </div>
      <el-table :data="dashboard.latestProducts" stripe>
        <el-table-column prop="name" label="商品名称" min-width="180" />
        <el-table-column prop="categoryName" label="分类" width="140" />
        <el-table-column prop="price" label="价格" width="120">
          <template #default="{ row }">¥{{ Number(row.price).toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="stock" label="库存" width="100" />
        <el-table-column prop="salesCount" label="销量" width="100" />
      </el-table>
    </div>
  </div>
</template>

<style scoped>
.dashboard-page {
  display: grid;
  gap: 20px;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.stat-card {
  background:
    linear-gradient(180deg, rgba(22, 119, 210, 0.08), rgba(22, 119, 210, 0)),
    #fff;
}

.stat-card span,
.stat-card p {
  color: var(--muted);
}

.stat-card strong {
  display: block;
  margin: 14px 0 8px;
  font-size: 30px;
}

@media (max-width: 1080px) {
  .stat-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>

