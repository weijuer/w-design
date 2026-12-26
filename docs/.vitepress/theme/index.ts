import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import { VuePreview } from './components'

import 'w-design-vue/style.css'
import 'w-design-mobile/style.css'
import './styles/vue-preview.css'
import './styles/custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  NotFound: () => 'custom 404',
  enhanceApp({ app }) {
    app.component('VuePreview', VuePreview)
  }
} satisfies Theme
