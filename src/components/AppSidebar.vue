<template>
  <aside class="sidebar">
    <div class="logo-container">
      <img src="@/assets/logoSA.png" alt="SA Esquadrias" class="logo-img" />
      <span class="logo-text">S.A</span>
    </div>

    <nav class="sidebar-nav">
<<<<<<< HEAD
      <!-- Aparece apenas para CLIENTE -->
      <button
        v-if="isCliente"
        type="button"
        class="nav-item"
        :class="{ active: isRotaAtiva('/acompanhamento-obra') }"
        title="Acompanhamento de Obra"
        @click="irPara('/acompanhamento-obra')"
      >
        <Eye :size="20" class="nav-icon" />
        <span class="nav-label">Acompanhamento</span>
      </button>

=======
>>>>>>> 8ccdc6438beb6b810facee2019772d24fd4f1d4e
      <button
        v-if="isGestao"
        type="button"
        class="nav-item"
        :class="{ active: isRotaInicio }"
        title="Inicio"
        @click="irPara('/inicio')"
      >
        <Home :size="20" class="nav-icon" />
        <span class="nav-label">Inicio</span>
      </button>

      <button
        v-if="isGestao"
        type="button"
        class="nav-item"
        :class="{ active: isRotaAtiva('/projetos') }"
        title="Projetos"
        @click="irPara('/projetos')"
      >
        <Calendar :size="20" class="nav-icon" />
        <span class="nav-label">Projetos</span>
      </button>

      <button
        type="button"
        class="nav-item"
        :class="{ active: isRotaObras }"
        title="Obras"
        @click="irPara('/obras')"
      >
        <Wrench :size="20" class="nav-icon" />
        <span class="nav-label">Obras</span>
      </button>

<<<<<<< HEAD
=======
      <button
        type="button"
        class="nav-item"
        :class="{ active: isRotaAtiva('/acompanhamento-obra') }"
        title="Acompanhamento de Obra"
        @click="irPara('/acompanhamento-obra')"
      >
        <Activity :size="20" class="nav-icon" />
        <span class="nav-label">Acompanhamento</span>
      </button>

>>>>>>> 8ccdc6438beb6b810facee2019772d24fd4f1d4e
      <button
        v-if="isGestao"
        type="button"
        class="nav-item"
        :class="{ active: isRotaAtiva('/pendencias') }"
        title="Pendências"
        @click="irPara('/pendencias')"
      >
        <ClipboardList :size="20" class="nav-icon" />
        <span class="nav-label">Pendências</span>
      </button>

      <button
        type="button"
        class="nav-item"
        :class="{ active: isRotaAtiva('/registro-campo') }"
        title="Equipe externa"
        @click="irPara('/registro-campo')"
      >
        <Users :size="20" class="nav-icon" />
        <span class="nav-label">Equipe externa</span>
      </button>

      <button
        v-if="isGestao"
        type="button"
        class="nav-item"
        :class="{ active: isRotaAtiva('/cadastro-geral') }"
        title="Cadastro"
        @click="irPara('/cadastro-geral')"
      >
        <UserPlus :size="20" class="nav-icon" />
        <span class="nav-label">Cadastro</span>
      </button>

      <button
        v-if="isGestao"
        type="button"
        class="nav-item"
        :class="{ active: isRotaAtiva('/relatorios') }"
        title="Relatórios"
        @click="irPara('/relatorios')"
      >
        <FileText :size="20" class="nav-icon" />
        <span class="nav-label">Relatórios</span>
      </button>
    </nav>

    <div class="sidebar-footer">
      <button
        type="button"
        class="nav-item btn-logout"
        title="Sair"
        @click="deslogar"
      >
        <LogOut :size="20" class="nav-icon" />
        <span class="nav-label">Sair</span>
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
<<<<<<< HEAD
import { Home, Calendar, Wrench, ClipboardList, Users, UserPlus, FileText, Eye, LogOut } from 'lucide-vue-next'
=======
import {
  Home,
  Calendar,
  Wrench,
  Activity,
  ClipboardList,
  Users,
  UserPlus,
  FileText,
  LogOut
} from 'lucide-vue-next'
>>>>>>> 8ccdc6438beb6b810facee2019772d24fd4f1d4e

const route = useRoute()
const router = useRouter()

const userRole = ref((localStorage.getItem('userRole') || '').trim().toUpperCase())

watch(
  () => route.path,
  () => {
    userRole.value = (localStorage.getItem('userRole') || '').trim().toUpperCase()
  }
)

const isGestao = computed(() => ['ADM', 'VENDEDOR'].includes(userRole.value))

const isRotaInicio = computed(() => route.path.startsWith('/inicio'))

const isRotaAtiva = (prefixo: string) => route.path.startsWith(prefixo)

const isRotaObras = computed(() => {
  return (
    route.path.startsWith('/obras') ||
    route.path.startsWith('/cadastro-obras') ||
    route.path.startsWith('/editar-obra') ||
    route.path.startsWith('/cadastro-produtos')
  )
})

const irPara = async (rota: string) => {
  try {
    await router.push(rota)
  } catch (erro) {
    console.error('Erro ao navegar para:', rota, erro)
  }
}

const deslogar = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('usuario')
  localStorage.removeItem('userRole')
  sessionStorage.clear()

  userRole.value = ''
  router.push('/')
}
</script>

<style scoped>
.sidebar {
  width: 84px;
  min-width: 84px;
  max-width: 84px;
  height: 100vh;
  background-color: #071126;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 24px 16px;
  flex-shrink: 0;
  z-index: 100;
  overflow: hidden;
  transition:
    width 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    min-width 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    max-width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 2px 0 12px rgba(7, 17, 38, 0.14);
}

.sidebar:hover {
  width: 235px;
  min-width: 235px;
  max-width: 235px;
}

.logo-container {
  margin-bottom: 36px;
  display: flex;
  align-items: center;
  gap: 14px;
  padding-left: 3px;
  width: 100%;
  white-space: nowrap;
}

.logo-img {
  width: 46px;
  height: auto;
  object-fit: contain;
  flex-shrink: 0;
}

.logo-text {
  font-size: 22px;
  font-weight: 400;
  letter-spacing: 3px;
  color: #ffffff;
  opacity: 0;
  transform: translateX(-8px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
  pointer-events: none;
}

.sidebar:hover .logo-text {
  opacity: 1;
  transform: translateX(0);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
}

.sidebar-footer {
  margin-top: auto;
  width: 100%;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.nav-item {
  width: 100%;
  background: transparent;
  border: none;
  color: #cbd5e1;
  cursor: pointer;
  padding: 11px 16px;
  border-radius: 8px;
  transition:
    background-color 0.2s,
    color 0.2s;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 16px;
  white-space: nowrap;
}

.nav-icon {
  flex-shrink: 0;
}

.nav-label {
  font-size: 14px;
  font-weight: 500;
  color: #f8fafc;
  opacity: 0;
  transform: translateX(-8px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
  pointer-events: none;
}

.sidebar:hover .nav-label {
  opacity: 1;
  transform: translateX(0);
}

.nav-item:hover,
.nav-item.active {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.08);
}

.btn-logout:hover {
  color: #fca5a5;
  background-color: rgba(239, 68, 68, 0.14);
}

.btn-logout:hover .nav-label {
  color: #fca5a5;
}

/* Responsividade Mobile: barra inferior fixa */
@media (max-width: 768px) {
  .sidebar,
  .sidebar:hover {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    min-width: 100%;
    max-width: 100%;
    height: 60px;
    flex-direction: row;
    align-items: center;
    justify-content: space-around;
    padding: 0 12px;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.15);
    z-index: 100;
  }

  .logo-container,
  .nav-label {
    display: none;
  }

  .sidebar-nav {
    flex-direction: row;
    justify-content: space-around;
    gap: 4px;
    width: auto;
    flex: 1;
  }

  .sidebar-footer {
    margin-top: 0;
    width: auto;
    padding-top: 0;
    border-top: none;
  }

  .nav-item {
    width: auto;
    justify-content: center;
    padding: 10px;
  }
}
</style>