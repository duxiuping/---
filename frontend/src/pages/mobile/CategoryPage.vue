<script setup>
import BScroll from 'better-scroll'
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../../api/client'

const route = useRoute()
const router = useRouter()
const keyword = ref(route.query.q || '')
const categories = ref([])
const activeIndex = ref(0)
const leftMenuRef = ref(null)
const rightWrapperRef = ref(null)
const sectionRefs = ref([])
const sectionTops = ref([])

let rightScroll = null

function setSectionRef(el, index) {
  if (el) {
    sectionRefs.value[index] = el
  }
}

async function loadData() {
  sectionRefs.value = []
  activeIndex.value = 0
  const result = await api.get('/categories', {
    params: keyword.value ? { q: keyword.value } : {}
  })
  categories.value = result.categories
  await nextTick()
  createScroll()
}

function createScroll() {
  if (rightScroll) {
    rightScroll.destroy()
  }
  sectionTops.value = sectionRefs.value.map((element) => element.offsetTop)
  rightScroll = new BScroll(rightWrapperRef.value, {
    scrollY: true,
    click: true,
    probeType: 3,
    bounce: false
  })
  rightScroll.on('scroll', (position) => {
    const distance = Math.abs(position.y)
    for (let index = 0; index < sectionTops.value.length; index += 1) {
      const current = sectionTops.value[index]
      const next = sectionTops.value[index + 1] ?? Number.MAX_SAFE_INTEGER
      if (distance >= current && distance < next) {
        activeIndex.value = index
        break
      }
    }
  })
}

function scrollToCategory(index) {
  activeIndex.value = index
  const targetTop = sectionTops.value[index] ?? 0
  rightScroll?.scrollTo(0, -targetTop, 500)
}

watch(
  () => route.query.q,
  (value) => {
    keyword.value = value || ''
    loadData()
  }
)

onMounted(loadData)
onUnmounted(() => rightScroll?.destroy())
</script>

<template>
  <div class="category-page">
    <div class="category-search">
      <van-search v-model="keyword" placeholder="请输入搜索关键词" shape="round" @search="router.push({ query: keyword ? { q: keyword } : {} })" />
    </div>
    <div class="category-content">
      <aside ref="leftMenuRef" class="left-menu hero-card">
        <button
          v-for="(item, index) in categories"
          :key="item.id"
          class="left-menu-item"
          :class="{ active: activeIndex === index }"
          @click="scrollToCategory(index)"
        >
          {{ item.name }}
        </button>
      </aside>
      <section ref="rightWrapperRef" class="right-wrapper hero-card">
        <div class="right-content">
          <div
            v-for="(category, index) in categories"
            :key="category.id"
            :ref="(el) => setSectionRef(el, index)"
            class="category-section"
          >
            <div class="section-head">
              <h3>{{ category.name }}</h3>
              <span>{{ category.code }}</span>
            </div>
            <div class="product-list">
              <button
                v-for="product in category.products"
                :key="product.id"
                class="product-row"
                @click="router.push(`/m/product/${product.id}`)"
              >
                <img :src="product.cover" :alt="product.name" />
                <div>
                  <strong>{{ product.name }}</strong>
                  <p>{{ product.intro }}</p>
                  <span>¥{{ Number(product.price).toFixed(2) }}</span>
                </div>
              </button>
              <div v-if="!category.products.length" class="empty-text">当前分类暂无匹配商品</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.category-page {
  padding: 12px 12px 20px;
}

.category-search {
  margin-bottom: 10px;
}

.category-content {
  display: grid;
  grid-template-columns: 104px 1fr;
  gap: 10px;
  height: calc(100vh - 132px);
}

.left-menu {
  padding: 10px 0;
  overflow-y: auto;
}

.left-menu-item {
  width: 100%;
  border: 0;
  background: transparent;
  padding: 14px 12px;
  text-align: left;
  color: #566074;
  transition: 0.2s ease;
}

.left-menu-item.active {
  color: var(--brand);
  background: rgba(22, 119, 210, 0.08);
  font-weight: 700;
  border-left: 3px solid var(--brand);
}

.right-wrapper {
  overflow: hidden;
  padding: 0 0 16px;
}

.right-content {
  padding: 14px;
}

.category-section + .category-section {
  margin-top: 18px;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 10px;
}

.section-head h3 {
  margin: 0;
  font-size: 18px;
}

.section-head span {
  color: var(--muted);
  font-size: 12px;
}

.product-list {
  display: grid;
  gap: 10px;
}

.product-row {
  border: 0;
  width: 100%;
  padding: 10px;
  border-radius: 18px;
  background: #f8fbff;
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 10px;
  text-align: left;
}

.product-row img {
  width: 84px;
  height: 84px;
  object-fit: cover;
  border-radius: 16px;
}

.product-row strong {
  display: block;
  margin-bottom: 6px;
}

.product-row p {
  margin: 0 0 8px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.5;
}

.product-row span {
  color: var(--accent);
  font-weight: 700;
}

.empty-text {
  padding: 20px 0;
  text-align: center;
  color: var(--muted);
}
</style>
