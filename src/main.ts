import { createApp, watchEffect } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { createAppRouter } from './router'
import { locale } from './i18n'
import './assets/main.css'

const app = createApp(App)
const pinia = createPinia()
const router = createAppRouter()

app.use(pinia)
app.use(router)

watchEffect(() => {
  document.documentElement.lang = locale.value
})

router.isReady().then(() => app.mount('#app'))
