import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import PrivacyView from '@/views/PrivacyView.vue'
import SupportView from '@/views/SupportView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { titleKey: 'meta.homeTitle' }
  },
  {
    path: '/privacy',
    alias: '/privacy/',
    name: 'privacy',
    component: PrivacyView,
    meta: { titleKey: 'meta.privacyTitle' }
  },
  {
    path: '/support',
    alias: '/support/',
    name: 'support',
    component: SupportView,
    meta: { titleKey: 'meta.supportTitle' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

export default router
