import { createApp } from 'vue'
import { createPinia } from 'pinia'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import './style.css'
import App from './App.vue'
const app=createApp(App)
const pinia=createPinia()
//createApp(App).mount('#app')
app.use(pinia)
app.mount('#app')