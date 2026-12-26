import { createApp } from 'vue'
import WDesignMobile from 'w-design-mobile'
import 'w-design-mobile/style.css'
import App from './App.vue'

const app = createApp(App)
app.use(WDesignMobile)
app.mount('#app')
