import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
<<<<<<< HEAD
import DashboardView from '@/views/DashboardView.vue'
=======
>>>>>>> 0720f2d1e8fa733597e5b62ce0435683a4a4a6f6
import CadastroObrasView from '@/views/CadastroObrasView.vue'
import CadastroProdutosView from '@/views/CadastroProdutosView.vue'
import ListaObrasView from '@/views/ListaObrasView.vue'
import DetalheObraView from '@/views/DetalheObraView.vue'
import RelatoriosView from '@/views/RelatoriosView.vue'
import PendenciasView from '@/views/PendenciasView.vue'
import CadastroGeralView from '../views/CadastroGeralView.vue'

export type PerfilUsuario = 'ADM' | 'VENDEDOR' | 'CLIENTE' | 'EQUIPE_EXTERNA'

export const HOME_POR_PERFIL: Record<PerfilUsuario, string> = {
  ADM: '/inicio',
  VENDEDOR: '/inicio',
  EQUIPE_EXTERNA: '/obras',
  CLIENTE: '/andamento-obra', // Rota futura
}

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
      meta: { public: true },
    },
    {
<<<<<<< HEAD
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
=======
      path: '/obras',
      name: 'lista-obras',
      component: ListaObrasView,
    },
    {
      path: '/obras/:id',
      name: 'detalhe-obra',
      component: DetalheObraView,
>>>>>>> 0720f2d1e8fa733597e5b62ce0435683a4a4a6f6
    },
    {
      path: '/cadastro-obras',
      name: 'cadastro-obras',
      component: CadastroObrasView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
<<<<<<< HEAD
      path: '/editar-obra/:id',
      name: 'editar-obra',
      component: CadastroObrasView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
      path: '/detalhe-obra/:id?',
      name: 'detalhe-obra',
      component: DetalheObraView,
      meta: { roles: ['ADM', 'VENDEDOR'] },
    },
    {
=======
>>>>>>> 0720f2d1e8fa733597e5b62ce0435683a4a4a6f6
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
<<<<<<< HEAD
      path: '/registro-campo/:id?',
      name: 'registro-campo',
      component: RegistroCampoView,
      meta: { roles: ['ADM', 'VENDEDOR', 'EQUIPE_EXTERNA'] },
    },
  ],
})

router.beforeEach((to, _from, next) => {
  const token = localStorage.getItem('token')
  const userRole = localStorage.getItem('userRole') as PerfilUsuario | null

  if (to.meta.public) {
    return next()
  }

  if (!token || !userRole) {
    return next({ name: 'login' })
  }

  const allowedRoles = to.meta.roles as PerfilUsuario[] | undefined
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    const destino = HOME_POR_PERFIL[userRole] || '/'

    // Se for CLIENTE e a rota ainda não existir no router, volta pro login sem travar
    if (to.path === destino || !router.resolve(destino).matched.length) {
      return next('/')
    }

    return next(destino)
  }

  return next()
})
=======
      path: '/cadastro-geral',
      name: 'cadastro-geral',
      component: CadastroGeralView
    }
  ],
})
>>>>>>> 0720f2d1e8fa733597e5b62ce0435683a4a4a6f6

export default router