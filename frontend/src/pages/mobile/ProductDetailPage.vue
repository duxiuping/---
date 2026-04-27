<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRoute } from 'vue-router'
import { showSuccessToast } from 'vant'
import api from '../../api/client'
import { useCartStore } from '../../stores/cart'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const product = ref(null)

async function loadData() {
  const result = await api.get(`/products/${route.params.id}`)
  product.value = result.product
}

async function addToCart() {
  await cartStore.addCart(product.value.id, 1)
  showSuccessToast('已加入购物车')
}

async function buyNow() {
  await addToCart()
  router.push('/m/cart')
}

onMounted(loadData)
</script>

<template>
  <div v-if="product" class="detail-page">
    <button class="back-btn" @click="router.back()">
      <van-icon name="arrow-left" />
    </button>
    <van-swipe class="detail-swipe" indicator-color="#fff">
      <van-swipe-item v-for="item in product.album" :key="item">
        <img :src="item" :alt="product.name" />
      </van-swipe-item>
    </van-swipe>
    <div class="detail-info hero-card">
      <div class="price-line">
        <strong>¥{{ Number(product.price).toFixed(2) }}</strong>
        <del v-if="product.originalPrice">¥{{ Number(product.originalPrice).toFixed(2) }}</del>
      </div>
      <h1>{{ product.name }}</h1>
      <p>{{ product.intro }}</p>
      <div class="meta-row">
        <span>运费：¥{{ Number(product.freight).toFixed(2) }}</span>
        <span>库存：{{ product.stock }}</span>
        <span>销量：{{ product.salesCount }}</span>
      </div>
    </div>

    <div class="hero-card specs-card">
      <div class="section-title">
        <h3>商品规格</h3>
        <span>支持加入购物车</span>
      </div>
      <ul>
        <li v-for="item in product.specs" :key="item">{{ item }}</li>
      </ul>
    </div>

    <van-action-bar>
      <van-action-bar-icon icon="service-o" text="客服" />
      <van-action-bar-icon icon="shopping-cart-o" text="购物车" @click="router.push('/m/cart')" />
      <van-action-bar-button type="warning" text="加入购物车" @click="addToCart" />
      <van-action-bar-button type="danger" text="立即购买" @click="buyNow" />
    </van-action-bar>
  </div>
</template>

<style scoped>
.detail-page {
  min-height: 100vh;
  padding-bottom: 70px;
  background: #f4f7fb;
}

.back-btn {
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 3;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 999px;
  background: rgba(20, 31, 51, 0.44);
  color: #fff;
}

.detail-swipe img {
  width: 100%;
  height: 340px;
  object-fit: cover;
}

.detail-info,
.specs-card {
  margin: 14px;
  padding: 18px;
}

.price-line {
  display: flex;
  gap: 10px;
  align-items: baseline;
}

.price-line strong {
  color: var(--accent);
  font-size: 30px;
}

.price-line del {
  color: #98a2b3;
}

h1 {
  margin: 10px 0 8px;
  font-size: 24px;
}

p {
  margin: 0;
  color: var(--muted);
  line-height: 1.6;
}

.meta-row {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 14px;
  color: #475467;
  font-size: 13px;
}

ul {
  padding-left: 18px;
  margin: 0;
  color: #475467;
  line-height: 1.9;
}
</style>

