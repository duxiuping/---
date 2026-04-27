import { defineStore } from 'pinia'
import api from '../api/client'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('wm_token') || '',
    user: JSON.parse(localStorage.getItem('wm_user') || 'null')
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.token),
    isAdmin: (state) => state.user?.role === 'admin'
  },
  actions: {
    setSession(payload) {
      this.token = payload.token
      this.user = payload.user
      localStorage.setItem('wm_token', payload.token)
      localStorage.setItem('wm_user', JSON.stringify(payload.user))
    },
    clearSession() {
      this.token = ''
      this.user = null
      localStorage.removeItem('wm_token')
      localStorage.removeItem('wm_user')
    },
    async login(payload) {
      const result = await api.post('/auth/login', payload)
      this.setSession(result)
      return result
    },
    async fetchProfile() {
      if (!this.token) {
        return null
      }
      const result = await api.get('/profile')
      this.user = result.user
      localStorage.setItem('wm_user', JSON.stringify(result.user))
      return result.user
    },
    logout() {
      this.clearSession()
    }
  }
})

