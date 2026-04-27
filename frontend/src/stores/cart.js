import { defineStore } from 'pinia'
import api from '../api/client'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: []
  }),
  getters: {
    totalAmount: (state) =>
      state.items
        .filter((item) => item.checked)
        .reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
    checkedCount: (state) =>
      state.items
        .filter((item) => item.checked)
        .reduce((sum, item) => sum + item.quantity, 0),
    badge: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0)
  },
  actions: {
    async fetchCart() {
      const result = await api.get('/cart')
      this.items = result.items
      return result.items
    },
    async addCart(productId, quantity = 1) {
      await api.post('/cart/add', { productId, quantity })
      await this.fetchCart()
    },
    async updateItem(id, payload) {
      await api.patch(`/cart/${id}`, payload)
      await this.fetchCart()
    },
    async removeItem(id) {
      await api.delete(`/cart/${id}`)
      await this.fetchCart()
    }
  }
})

