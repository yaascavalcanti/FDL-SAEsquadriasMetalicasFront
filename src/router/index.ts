import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import dashboardView from '@/views/DashboardView.vue'
import CadastroObrasView from '@/views/CadastroObrasView.vue'
import CadastroProdutosView from '@/views/CadastroProdutosView.vue'
import ListaObrasView from '@/views/ListaObrasView.vue'
import DetalheObraView from '@/views/DetalheObraView.vue'
import RelatoriosView from '@/views/RelatoriosView.vue'
import RegistroCampoView from '@/views/RegistroCampoView.vue'
import PendenciasView from '@/views/PendenciasView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/inicio',
      name: 'dashboard',
      component: dashboardView,
    },
    {
      path: '/obras',
      name: 'obras',
      component: ListaObrasView,
    },
    {
      path: '/cadastro-obras',
      name: 'cadastro-obras',
      component: CadastroObrasView,
    },
    {
      path: '/editar-obra/:id',
      name: 'editar-obra',
      component: CadastroObrasView,
      path: '/detalhe-obra/:id?',
      name: 'detalhe-obra',
      component: DetalheObraView,
    },
    {
      path: '/cadastro-produtos',
      name: 'cadastro-produtos',
      component: CadastroProdutosView,
    },
    {
      path: '/relatorios',
      name: 'relatorios',
      component: RelatoriosView,
    },
    {
      path: '/pendencias',
      name: 'pendencias',
      component: PendenciasView,
    },
    {
  
      path: '/registro-campo',
      name: 'registro-campo',
      component: RegistroCampoView,
    }
  ],
})  

export default router