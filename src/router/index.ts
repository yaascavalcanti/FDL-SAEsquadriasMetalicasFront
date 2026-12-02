import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CadastroObrasView from '../views/CadastroObrasView.vue'
import CadastroProdutosView from '../views/CadastroProdutosView.vue'
import ListaObrasView from '@/views/ListaObrasView.vue'
import DetalheObraView from '@/views/DetalheObraView.vue'
import CadastroObrasView from '@/views/CadastroObrasView.vue'
import CadastroProdutosView from '@/views/CadastroProdutosView.vue'
import RelatoriosView from '@/views/RelatoriosView.vue'
import PendenciasView from '@/views/PendenciasView.vue'
// Caso já tenha criado a tela de login, descomente a linha abaixo:
// import LoginView from '@/views/LoginView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
      redirect: '/obras', // Se quiser que abra no Login primeiro, troque '/obras' por '/login'
    },
    // {
    //   path: '/login',
    //   name: 'login',
    //   component: LoginView,
    // },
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
      path: '/editar-obra/:id',
      name: 'editar-obra',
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
  ],
})

export default router