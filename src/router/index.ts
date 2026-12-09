import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import CadastroObrasView from '@/views/CadastroObrasView.vue'
import CadastroProdutosView from '@/views/CadastroProdutosView.vue'
import ListaObrasView from '@/views/ListaObrasView.vue'
import DetalheObraView from '@/views/DetalheObraView.vue'
import RelatoriosView from '@/views/RelatoriosView.vue'
import PendenciasView from '@/views/PendenciasView.vue'
import CadastroGeralView from '../views/CadastroGeralView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/obras',
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/obras',
      name: 'lista-obras',
      component: ListaObrasView,
    },
    {
      path: '/obras/:id',
      name: 'detalhe-obra',
      component: DetalheObraView,
    },
    {
      path: '/cadastro-obras',
      name: 'cadastro-obras',
      component: CadastroObrasView,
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
      path: '/cadastro-geral',
      name: 'cadastro-geral',
      component: CadastroGeralView
    }
  ],
})

export default router