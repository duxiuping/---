<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '../../api/client'

const categories = ref([])
const products = ref([])
const visible = ref(false)
const editingId = ref(null)
const form = reactive({
  name: '',
  categoryId: '',
  price: 0,
  originalPrice: 0,
  stock: 0,
  freight: 0,
  cover: '',
  albumText: '',
  intro: '',
  specsText: ''
})

function resetForm() {
  editingId.value = null
  form.name = ''
  form.categoryId = ''
  form.price = 0
  form.originalPrice = 0
  form.stock = 0
  form.freight = 0
  form.cover = ''
  form.albumText = ''
  form.intro = ''
  form.specsText = ''
}

async function loadData() {
  const [categoryResult, productResult] = await Promise.all([
    api.get('/admin/categories'),
    api.get('/admin/products')
  ])
  categories.value = categoryResult.categories
  products.value = productResult.products
}

function openCreate() {
  resetForm()
  visible.value = true
}

function openEdit(row) {
  editingId.value = row.id
  form.name = row.name
  form.categoryId = row.categoryId
  form.price = Number(row.price)
  form.originalPrice = Number(row.originalPrice || 0)
  form.stock = row.stock
  form.freight = Number(row.freight || 0)
  form.cover = row.cover
  form.albumText = row.album.join('\n')
  form.intro = row.intro
  form.specsText = row.specs.join('\n')
  visible.value = true
}

async function save() {
  const payload = {
    ...form,
    album: form.albumText.split('\n').map((item) => item.trim()).filter(Boolean),
    specs: form.specsText.split('\n').map((item) => item.trim()).filter(Boolean)
  }
  if (editingId.value) {
    await api.put(`/admin/products/${editingId.value}`, payload)
    ElMessage.success('商品已更新')
  } else {
    await api.post('/admin/products', payload)
    ElMessage.success('商品已新增')
  }
  visible.value = false
  await loadData()
}

async function removeProduct(row) {
  await ElMessageBox.confirm(`确认删除商品“${row.name}”吗？`, '删除提示', { type: 'warning' })
  await api.delete(`/admin/products/${row.id}`)
  ElMessage.success('商品已删除')
  await loadData()
}

onMounted(loadData)
</script>

<template>
  <div class="admin-card">
    <div class="toolbar">
      <div>
        <h2>商品管理</h2>
        <p>支持新增、编辑、删除商品；字段覆盖商品编号、名称、价格、分类、库存、简介和图片。</p>
      </div>
      <el-button type="primary" @click="openCreate">新增商品</el-button>
    </div>

    <el-table :data="products" stripe>
      <el-table-column label="图片" width="110">
        <template #default="{ row }">
          <img :src="row.cover" :alt="row.name" class="table-cover" />
        </template>
      </el-table-column>
      <el-table-column prop="name" label="商品名称" min-width="200" />
      <el-table-column prop="categoryName" label="商品分类" width="140" />
      <el-table-column label="价格" width="120">
        <template #default="{ row }">¥{{ Number(row.price).toFixed(2) }}</template>
      </el-table-column>
      <el-table-column prop="stock" label="库存" width="100" />
      <el-table-column prop="intro" label="简介" min-width="240" show-overflow-tooltip />
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
          <el-button link type="danger" @click="removeProduct(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="visible" :title="editingId ? '编辑商品' : '新增商品'" width="620px">
      <el-form label-position="top" class="product-form-grid">
        <el-form-item label="商品名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="分类名称">
          <el-select v-model="form.categoryId" placeholder="请选择分类">
            <el-option v-for="item in categories" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="商品价格"><el-input-number v-model="form.price" :min="0" :precision="2" /></el-form-item>
        <el-form-item label="划线价"><el-input-number v-model="form.originalPrice" :min="0" :precision="2" /></el-form-item>
        <el-form-item label="商品库存"><el-input-number v-model="form.stock" :min="0" /></el-form-item>
        <el-form-item label="运费"><el-input-number v-model="form.freight" :min="0" :precision="2" /></el-form-item>
        <el-form-item label="封面图 URL" class="span-2"><el-input v-model="form.cover" /></el-form-item>
        <el-form-item label="商品简介" class="span-2"><el-input v-model="form.intro" type="textarea" :rows="3" /></el-form-item>
        <el-form-item label="商品相册（每行 1 条 URL）" class="span-2">
          <el-input v-model="form.albumText" type="textarea" :rows="4" />
        </el-form-item>
        <el-form-item label="商品规格（每行 1 条）" class="span-2">
          <el-input v-model="form.specsText" type="textarea" :rows="4" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="save">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  margin-bottom: 18px;
}

.toolbar h2 {
  margin: 0 0 6px;
}

.toolbar p {
  margin: 0;
  color: var(--muted);
}

.table-cover {
  width: 72px;
  height: 72px;
  object-fit: cover;
  border-radius: 14px;
}

.product-form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 16px;
}

.span-2 {
  grid-column: span 2;
}
</style>

