import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/alunos', component: () => import('../views/AlunosView.vue') },
    { path: '/pagamentos', component: () => import('../views/PagamentosView.vue') },
    { path: '/treinos', component: () => import('../views/TreinosView.vue') },
  ],
})

export default router