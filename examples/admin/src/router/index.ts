import { createRouter, createWebHashHistory } from 'vue-router'
import { routes } from './routes'

const router = createRouter({
  history: createWebHashHistory(),
  routes: routes as any,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach(to => {
  const title = (to.meta?.title as string) || 'W.Design Admin'
  if (title && !title.includes('menu.')) {
    document.title = `${title} - W.Design Admin`
  } else {
    document.title = 'W.Design Admin'
  }
})

export default router
