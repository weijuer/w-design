import { createApp } from 'vue'
import WDesignMobile from 'w-design-mobile'
import 'w-design-mobile/style.css'
import PreviewApp from './PreviewApp.vue'

const app = createApp(PreviewApp)
app.use(WDesignMobile)
app.mount('#app')
