import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/pages/LoginPage.vue'
import Register from '@/pages/RegisterPage.vue'
import Outgoing from '@/pages/OutgoingPage.vue'
import Income from '@/pages/IncomePage.vue'
import Dashboard from '@/pages/Dashboard.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'outgoing',
      component: Outgoing,
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/register',
      name: 'register',
      component: Register,
    },
    {
      path: '/income',
      name: 'income',
      component: Income,
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: Dashboard,
    },
  ],
})

export default router
