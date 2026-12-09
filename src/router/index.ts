import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import DashboardView from '@/views/DashboardView.vue'
import CadastroObrasView from '@/views/CadastroObrasView.vue'
import CadastroProdutosView from '@/views/CadastroProdutosView.vue'
import ListaObrasView from '@/views/ListaObrasView.vue'
import DetalheObraView from '@/views/DetalheObraView.vue'
import RelatoriosView from '@/views/RelatoriosView.vue'
import RegistroCampoView from '@/views/RegistroCampoView.vue'
import PendenciasView from '@/views/PendenciasView.vue'
import CadastroGeralView from '@/views/CadastroGeralView.vue'
import AcompanhamentoObraView from '@/views/AcompanhamentoObraView.vue' // <-- 1. Importe a view

export type PerfilUsuario = 'ADM' | 'VENDEDOR' | 'CLIENTE' | 'EQUIPE_EXTERNA'

export const HOME_POR_PERFIL: Record<PerfilUsuario, string> = {
  ADM: '/inicio',
  VENDEDOR: '/inicio',
  EQUIPE_EXTERNA: '/obras',
  CLIENTE: '/acompanhamento-obra', // <-- 2. Atualize a rota inicial do cliente
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
      meta: { public: true },
    },
    {
      path: '/login',
      redirect: '/',
    },
    {
      path: '/inicio',
      name: 'dashboard',
      component: DashboardView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
      path: '/obras',
      name: 'obras',
      component: ListaObrasView,
      meta: { roles: ['ADM', 'VENDEDOR', 'EQUIPE_EXTERNA'] },
    },
    {
      path: '/obras/:id',
      name: 'detalhe-obra-id',
      component: DetalheObraView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
      path: '/detalhe-obra/:id?',
      name: 'detalhe-obra',
      component: DetalheObraView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
      path: '/cadastro-obras',
      name: 'cadastro-obras',
      component: CadastroObrasView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
      path: '/editar-obra/:id',
      name: 'editar-obra',
      component: CadastroObrasView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
      path: '/cadastro-produtos',
      name: 'cadastro-produtos',
      component: CadastroProdutosView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
      path: '/relatorios',
      name: 'relatorios',
      component: RelatoriosView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
      path: '/pendencias',
      name: 'pendencias',
      component: PendenciasView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
      path: '/registro-campo/:id?',
      name: 'registro-campo',
      component: RegistroCampoView,
      meta: { roles: ['ADM', 'VENDEDOR', 'EQUIPE_EXTERNA'] },
    },
    {
      path: '/cadastro-geral',
      name: 'cadastro-geral',
      component: CadastroGeralView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    // <-- 3. Nova rota exclusiva para o CLIENTE
    {
      path: '/acompanhamento-obra',
      name: 'acompanhamento-obra',
      component: AcompanhamentoObraView,
      meta: { roles: ['CLIENTE'] },
    },
    // <-- 4. Redireciona qualquer URL digitada errada para o login (ou home do perfil)
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const token = localStorage.getItem('token')
  const userRole = (localStorage.getItem('userRole') || '').toUpperCase() as PerfilUsuario | ''

  if (to.meta.public) {
    // Se já estiver logado e tentar acessar o login, manda direto para a home do perfil
    if (token && userRole && HOME_POR_PERFIL[userRole]) {
      return next(HOME_POR_PERFIL[userRole])
    }
    return next()
  }

  if (!token || !userRole) {
    return next({ name: 'login' })
  }

  const allowedRoles = to.meta.roles as PerfilUsuario[] | undefined
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    const destino = HOME_POR_PERFIL[userRole] || '/'

    if (to.path === destino || !router.resolve(destino).matched.length) {
      return next('/')
    }

    return next(destino)
  }

  return next()
})

export default router