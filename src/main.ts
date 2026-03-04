import { createApp, VueElement } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// 引入Element Plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// 引入图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 引入axios
import axios from 'axios'

// 引入vue-router
import VueRouter from 'vue-router'

// import './output.css'

// 设置axios请求后端的全局基础路径
axios.defaults.baseURL = 'http://localhost:8088/'

// 将axios挂载到全局属性
const app = createApp(App)
app.config.globalProperties.$http = axios


app.use(store).use(router).use(ElementPlus).use(router)

// 全局注册所有图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.mount('#app')
