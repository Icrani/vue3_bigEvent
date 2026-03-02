// src/stores/user.ts
import {defineStore} from 'pinia'

export const useTokenStore = defineStore('token', {
    state: () => ({
        token: '',
        username: '',
        isLoggedIn: false
    }),
    actions: {
        setToken(token: string) {
            this.token = token
            this.isLoggedIn = true
            // 可选：将 token 存储到 localStorage，以便页面刷新后仍能保持登录状态
            localStorage.setItem('token', token)
        },
        clearToken() {
            this.token = ''
            this.username = ''
            this.isLoggedIn = false
            localStorage.removeItem('token')
        }
    },

    getters: {
        getToken: (state) => state.token,
        getUsername: (state) => state.username,
        getIsLoggedIn: (state) => state.isLoggedIn
    },
    persist: true
})
