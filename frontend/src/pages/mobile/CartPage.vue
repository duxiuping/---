<script setup>
import { onMounted } from 'vue'
import { showSuccessToast } from 'vant'
import { useCartStore } from '../../stores/cart'

const cartStore = useCartStore()

async function increase(item) {
  await cartStore.updateItem(item.id, { quantity: item.quantity + 1, checked: item.checked })
}

async function decrease(item) {
  if (item.quantity <= 1) {
    return
  }
  await cartStore.updateItem(item.id, { quantity: item.quantity - 1, checked: item.checked })
}

async function toggle(item, checked) {
  await cartStore.updateItem(item.id, { quantity: item.quantity, checked })
}

async function remove(item) {
  await cartStore.removeItem(item.id)
}

function submit() {
  showSuccessToast(`结算 ${cartStore.checkedCount} 件商品，合计 ¥${cartStore.totalAmount.toFixed(2)}`)
}

onMounted(() => cartStore.fetchCart())
</script>

<template>
  <div class="page-block">
    <div class="section-title">
      <h3>购物车</h3>
      <span>已选 {{ cartStore.checkedCount }} 件</span>
    </div>
    <div class="hero-card cart-panel">
      <div v-for="item in cartStore.items" :key="item.id" class="cart-row">
        <van-checkbox :model-value="item.checked" @update:model-value="toggle(item, $event)" />
        <img :src="item.cover" :alt="item.name" />
        <div class="cart-body">
          <div class="cart-head">
            <strong>{{ item.name }}</strong>
            <button class="delete-btn" @click="remove(item)">删除</button>
          </div>
          <p>{{ item.intro }}</p>
          <div class="cart-foot">
            <span>¥{{ Number(item.price).toFixed(2) }}</span>
            <div class="stepper">
              <button @click="decrease(item)">-</button>
              <b>{{ item.quantity }}</b>
              <button @click="increase(item)">+</button>
            </div>
          </div>
        </div>
      </div>
      <van-empty v-if="!cartStore.items.length" description="购物车空空如也" />
    </div>
    <van-submit-bar
      class="cart-submit-bar"
      :price="Math.round(cartStore.totalAmount * 100)"
      :button-text="`结算(${cartStore.checkedCount})`"
      safe-area-inset-bottom
      @submit="submit"
    />
  </div>
</template>

<style scoped>
.cart-panel {
  padding: 12px;
  margin-bottom: 126px;
}

.cart-row {
  display: grid;
  grid-template-columns: auto 86px 1fr;
  gap: 10px;
  padding: 10px 0;
  align-items: center;
  border-bottom: 1px solid var(--line);
}

.cart-row:last-child {
  border-bottom: 0;
}

.cart-row img {
  width: 86px;
  height: 86px;
  border-radius: 18px;
  object-fit: cover;
}

.cart-head,
.cart-foot {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
}

.cart-body p {
  margin: 8px 0 10px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.6;
}

.cart-foot span {
  color: var(--accent);
  font-weight: 700;
}

.delete-btn,
.stepper button {
  border: 0;
  background: #eef4fb;
  color: #364152;
  border-radius: 10px;
  padding: 6px 10px;
}

.stepper {
  display: flex;
  align-items: center;
  gap: 8px;
}

:deep(.cart-submit-bar) {
  left: 50%;
  width: min(430px, 100vw);
  transform: translateX(-50%);
  bottom: 50px;
  z-index: 4;
}
</style>
