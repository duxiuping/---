<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '../../api/client'

const categories = ref([])
const visible = ref(false)
const editingId = ref(null)
const form = reactive({
  name: '',
  level: 1,
  code: '',
  iconName: 'apps-o',
  iconColor: '#1677d2'
})

function resetForm() {
  editingId.value = null
  form.name = ''
  form.level = 1
  form.code = ''
  form.iconName = 'apps-o'
  form.iconColor = '#1677d2'
}

async function loadData() {
  const result = await api.get('/admin/categories')
  categories.value = result.categories
}

function openCreate() {
  resetForm()
  visible.value = true
}

function openEdit(row) {
  editingId.value = row.id
  form.name = row.name
  form.level = row.level
  form.code = row.code
  form.iconName = row.iconName
  form.iconColor = row.iconColor
  visible.value = true
}

async function save() {
  if (editingId.value) {
    await api.put(`/admin/categories/${editingId.value}`, form)
    ElMessage.success('分类已更新')
  } else {
    await api.post('/admin/categories', form)
    ElMessage.success('分类已新增')
  }
  visible.value = false
  await loadData()
}

async function removeCategory(row) {
  await ElMessageBox.confirm(`确认删除分类“${row.name}”吗？`, '删除提示', { type: 'warning' })
  await api.delete(`/admin/categories/${row.id}`)
  ElMessage.success('分类已删除')
  await loadData()
}

onMounted(loadData)
</script>

<template>
  <div class="admin-card">
    <div class="toolbar">
      <div>
        <h2>分类管理</h2>
        <p>支持新增、编辑、删除分类，并同步到商城端左侧菜单和首页功能区。</p>
      </div>
      <el-button type="primary" @click="openCreate">新增分类</el-button>
    </div>

    <el-table :data="categories" stripe>
      <el-table-column prop="name" label="分类名称" min-width="160" />
      <el-table-column prop="level" label="级别" width="100" />
      <el-table-column prop="code" label="分类编号" width="140" />
      <el-table-column label="图标/颜色" width="180">
        <template #default="{ row }">
          <div class="icon-preview">
            <span :style="{ background: row.iconColor }" />
            <b>{{ row.iconName }}</b>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="{ row }">
          <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
          <el-button link type="danger" @click="removeCategory(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog v-model="visible" :title="editingId ? '编辑分类' : '新增分类'" width="460px">
      <el-form label-position="top">
        <el-form-item label="分类名称"><el-input v-model="form.name" /></el-form-item>
        <el-form-item label="分类级别"><el-input-number v-model="form.level" :min="1" :max="3" /></el-form-item>
        <el-form-item label="分类编号"><el-input v-model="form.code" /></el-form-item>
        <el-form-item label="Vant 图标名"><el-input v-model="form.iconName" /></el-form-item>
        <el-form-item label="图标颜色"><el-input v-model="form.iconColor" /></el-form-item>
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

.icon-preview {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon-preview span {
  width: 18px;
  height: 18px;
  border-radius: 999px;
}
</style>

