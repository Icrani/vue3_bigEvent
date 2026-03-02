import {createApp} from 'vue'


import App from './App.vue'

import ElementPlus from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import 'element-plus/dist/index.css'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import {createPinia} from 'pinia'

import router from "@/router";

const app = createApp(App)

const pinia = createPinia()

pinia.use(piniaPluginPersistedstate)


app.use(pinia)
app.use(ElementPlus, {locale: zhCn})
app.use(router)

app.mount('#app')
