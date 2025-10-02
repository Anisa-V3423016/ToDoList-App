import { createRouter, createWebHistory } from 'vue-router'
import Home from '../home.vue'
import Login from '../login.vue'
import Register from '../register.vue'
import AddToDo from '../addtodo.vue'
import Dashboard from '../dashboard.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },
  { path: '/addtodo', name: 'AddToDo', component: AddToDo },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard, meta: { requiresAuth: true } }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Middleware untuk proteksi route
router.beforeEach((to, _, next) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true'

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router 
