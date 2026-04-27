<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../../api/client'

const router = useRouter()
const keyword = ref('')
const homeData = reactive({
  banners: [],
  shortcuts: [],
  weeklyNew: [],
  popular: []
})

async function loadData() {
  const result = await api.get('/mobile/home')
  homeData.banners = result.banners
  homeData.shortcuts = result.shortcuts
  homeData.weeklyNew = result.weeklyNew
  homeData.popular = result.popular
}

function search() {
  router.push({ path: '/m/category', query: keyword.value ? { q: keyword.value } : {} })
}

onMounted(loadData)
</script>

<template>
  <div class="page-block">
    <van-search
      v-model="keyword"
      shape="round"
      show-action
      placeholder="请输入搜索关键词"
      @search="search"
    >
      <template #action>
        <div @click="search">搜索</div>
      </template>
    </van-search>

    <div class="hero-card banner-card">
      <van-swipe :autoplay="2500" lazy-render indicator-color="#fff">
        <van-swipe-item v-for="item in homeData.banners" :key="item.id">
          <div class="banner-slide">
            <div>
              <p>{{ item.subtitle }}</p>
              <h2>{{ item.title }}</h2>
            </div>
            <img :src="item.imageUrl" :alt="item.title" />
          </div>
        </van-swipe-item>
      </van-swipe>
    </div>

    <div class="hero-card shortcut-panel">
      <div class="shortcut-grid">
        <button
          v-for="item in homeData.shortcuts"
          :key="item.id"
          class="shortcut-item"
          @click="router.push('/m/category')"
        >
          <span class="shortcut-icon" :style="{ background: item.iconColor }">
            <van-icon :name="item.iconName" />
          </span>
          <span>{{ item.name }}</span>
        </button>
      </div>
    </div>

    <div class="section-title">
      <h3>每周上新</h3>
      <span>精选 4 款好物</span>
    </div>
    <div class="weekly-grid">
      <button
        v-for="item in homeData.weeklyNew"
        :key="item.id"
        class="panel-card weekly-card"
        @click="router.push(`/m/product/${item.id}`)"
      >
        <img :src="item.cover" :alt="item.name" />
        <strong>{{ item.name }}</strong>
        <span>¥{{ Number(item.price).toFixed(2) }}</span>
      </button>
    </div>

    <div class="section-title">
      <h3>人气推荐</h3>
      <span>TOP 榜单</span>
    </div>
    <div class="hero-card popular-list">
      <button
        v-for="(item, index) in homeData.popular"
        :key="item.id"
        class="popular-item"
        @click="router.push(`/m/product/${item.id}`)"
      >
        <span class="rank-tag">TOP{{ index + 1 }}</span>
        <img :src="item.cover" :alt="item.name" />
        <div class="popular-body">
          <strong>{{ item.name }}</strong>
          <p>{{ item.intro }}</p>
          <div class="price-row">
            <span>¥{{ Number(item.price).toFixed(2) }}</span>
            <del v-if="item.originalPrice">¥{{ Number(item.originalPrice).toFixed(2) }}</del>
          </div>
        </div>
      </button>
    </div>
  </div>
</template>

<style scoped>
.banner-card {
  overflow: hidden;
  margin-top: 10px;
}

.banner-slide {
  min-height: 182px;
  padding: 22px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #fff;
  background: linear-gradient(135deg, #7a39ff 0%, #ff7a45 100%);
}

.banner-slide p {
  margin: 0 0 8px;
  opacity: 0.78;
}

.banner-slide h2 {
  margin: 0;
  font-size: 26px;
  line-height: 1.2;
}

.banner-slide img {
  width: 138px;
  height: 138px;
  object-fit: cover;
  border-radius: 28px;
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.22);
}

.shortcut-panel {
  margin-top: 16px;
  padding: 14px 10px;
}

.shortcut-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px 6px;
}

.shortcut-item {
  border: 0;
  background: transparent;
  display: grid;
  gap: 8px;
  place-items: center;
  font-size: 12px;
  color: #465166;
}

.shortcut-icon {
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #fff;
  font-size: 18px;
}

.weekly-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.weekly-card {
  border: 0;
  padding: 12px;
  text-align: left;
  display: grid;
  gap: 8px;
}

.weekly-card img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 18px;
}

.weekly-card strong {
  font-size: 16px;
}

.weekly-card span {
  color: var(--accent);
  font-weight: 700;
}

.popular-list {
  padding: 8px 12px;
}

.popular-item {
  width: 100%;
  border: 0;
  background: transparent;
  padding: 12px 0;
  display: grid;
  grid-template-columns: auto 88px 1fr;
  gap: 12px;
  border-bottom: 1px solid var(--line);
  text-align: left;
  align-items: start;
}

.popular-item:last-child {
  border-bottom: 0;
}

.rank-tag {
  margin-top: 4px;
  padding: 4px 7px;
  border-radius: 999px;
  background: linear-gradient(90deg, #ff8a00 0%, #ff512f 100%);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
}

.popular-item img {
  width: 88px;
  height: 88px;
  border-radius: 18px;
  object-fit: cover;
}

.popular-body strong {
  display: block;
  margin-bottom: 6px;
  font-size: 15px;
}

.popular-body p {
  margin: 0 0 8px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.5;
}

.price-row {
  display: flex;
  gap: 8px;
  align-items: baseline;
  color: var(--accent);
  font-weight: 700;
}

.price-row del {
  color: #a7afbf;
  font-size: 12px;
}
</style>

