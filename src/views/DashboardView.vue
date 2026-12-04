<template>
  <div class="layout-dashboard">
    <!-- MENU LATERAL PADRONIZADO -->
    <aside class="sidebar">
      <div class="logo-container">
        <img src="@/assets/logoSA.png" alt="SA Esquadrias" class="logo-img" />
        <span class="logo-text">S.A</span>
      </div>

      <nav class="sidebar-nav">
        <button
          type="button"
          class="nav-item"
          :class="{ active: isRotaAtiva('/inicio') || route.path === '/' || route.path === '/dashboard' }"
          title="Inicio"
          @click="irPara('/inicio')"
        >
          <Home :size="20" class="nav-icon" />
          <span class="nav-label">Inicio</span>
        </button>

        <button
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

        <button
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
          :class="{ active: isRotaAtiva('/equipe-externa') }"
          title="Equipe externa"
          @click="irPara('/equipe-externa')"
        >
          <Users :size="20" class="nav-icon" />
          <span class="nav-label">Equipe externa</span>
        </button>

        <button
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
    </aside>

    <!-- CONTEÚDO PRINCIPAL -->
    <main class="conteudo-principal">
      <!-- CABEÇALHO SUPERIOR -->
      <header class="topo-dashboard">
        <div class="boas-vindas">
          <div class="icone-usuario">
            <UserCircle2 :size="30" :stroke-width="1.6" />
          </div>
          <div>
            <h1>Olá, {{ nomeUsuario }}!</h1>
            <p>Aqui está um resumo atualizado das suas obras.</p>
          </div>
        </div>

        <button type="button" class="btn-registrar" @click="irPara('/cadastro-obras')">
          + Registrar obra
        </button>
      </header>

      <!-- CARDS DE RESUMO -->
      <section class="cards-resumo">
        <div class="card-status verde">
          <span class="card-titulo">Em andamento</span>
          <strong class="card-numero">{{ totalEmAndamento }}</strong>
        </div>

        <div class="card-status amarelo">
          <span class="card-titulo">Com Pendência</span>
          <strong class="card-numero">{{ totalComPendencia }}</strong>
        </div>

        <div class="card-status vermelho">
          <span class="card-titulo">Com atraso</span>
          <strong class="card-numero">{{ totalComAtraso }}</strong>
        </div>
      </section>

      <!-- TABELA ÚLTIMOS PROJETOS -->
      <section class="painel-projetos">
        <div class="painel-topo">
          <div>
            <h2>Últimos Projetos</h2>
            <p>Visão geral resumida de prazos e status atuais.</p>
          </div>

          <div class="campo-busca">
            <Search :size="18" class="icone-busca" />
            <input
              v-model="termoBusca"
              type="text"
              placeholder="Buscar por cliente, endereço, projeto"
            />
          </div>
        </div>

        <div class="tabela-wrapper">
          <table class="tabela-projetos">
            <thead>
              <tr>
                <th>PROJETO</th>
                <th>CLIENTE</th>
                <th class="texto-centro">STATUS</th>
                <th class="texto-centro">PRAZO</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="projeto in projetosFiltrados"
                :key="projeto.id"
                :class="{ 'linha-alerta': projeto.alerta }"
              >
                <td class="coluna-projeto">
                  <div class="codigo-linha">
                    <span>{{ projeto.codigo }} -</span>
                    <AlertCircle
                      v-if="projeto.alerta"
                      :size="15"
                      class="icone-alerta"
                    />
                  </div>
                  <div class="nome-projeto">{{ projeto.nome }}</div>
                </td>

                <td class="coluna-cliente">{{ projeto.cliente }}</td>

                <td class="texto-centro">
                  <span :class="['badge-status', classeBadge(projeto.status)]">
                    {{ projeto.status }}
                  </span>
                </td>

                <td
                  class="texto-centro coluna-prazo"
                  :class="{ 'prazo-atrasado': projeto.alerta }"
                >
                  {{ projeto.prazo }}
                </td>
              </tr>

              <tr v-if="projetosFiltrados.length === 0">
                <td colspan="4" class="sem-resultados">
                  Nenhum projeto encontrado para "{{ termoBusca }}".
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="painel-rodape">
          <span class="contador-rodape">
            Mostrando {{ projetosFiltrados.length }} de {{ totalProjetos }} projetos
          </span>

          <button type="button" class="link-ver-todos" @click="verTodosProjetos">
            Ver todos os projetos &gt;
          </button>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  Home,
  Calendar,
  Wrench,
  ClipboardList,
  Users,
  FileText,
  UserCircle2,
  Search,
  AlertCircle,
} from 'lucide-vue-next'

interface ProjetoResumo {
  id: number
  codigo: string
  nome: string
  cliente: string
  status: string
  prazo: string
  alerta?: boolean
}

const route = useRoute()
const router = useRouter()

const API_URL = 'http://localhost:5006'

const nomeUsuario = ref('Ana Carolina')
const termoBusca = ref('')

// Contadores dos 3 cards superiores (alimentados pela API)
const totalEmAndamento = ref(0)
const totalComPendencia = ref(0)
const totalComAtraso = ref(0)
const totalProjetos = ref(0)

// Lista de obras vinda de GET /api/Obras
const projetos = ref<ProjetoResumo[]>([])

const isRotaAtiva = (prefixo: string) => route.path.startsWith(prefixo)

const isRotaObras = computed(() => {
  return (
    route.path.startsWith('/obras') ||
    route.path.startsWith('/cadastro-obras') ||
    route.path.startsWith('/editar-obra') ||
    route.path.startsWith('/cadastro-produtos')
  )
})

const irPara = (rota: string) => {
  const existe = router.getRoutes().some((r) => r.path === rota)
  if (existe) {
    router.push(rota)
  } else {
    router.push('/obras')
  }
}

const calcularDiasRestantes = (prazoIso?: string) => {
  if (!prazoIso) return { texto: '-', atrasado: false }

  const dataPrazo = new Date(prazoIso)
  if (isNaN(dataPrazo.getTime())) return { texto: String(prazoIso), atrasado: false }

  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  dataPrazo.setHours(0, 0, 0, 0)

  const diffDias = Math.ceil((dataPrazo.getTime() - hoje.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDias < 0) {
    return { texto: `${Math.abs(diffDias)} dias`, atrasado: true }
  }
  return { texto: `${diffDias} dias`, atrasado: false }
}

const carregarDadosApi = async () => {
  const token = localStorage.getItem('token')
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }

  try {
    const [resObras, resPendencias] = await Promise.all([
      fetch(`${API_URL}/api/Obras`, { headers }),
      fetch(`${API_URL}/api/Pendencia`, { headers }),
    ])

    let listaObras: any[] = []
    let listaPendencias: any[] = []

    if (resObras.ok) {
      const dadosObras = await resObras.json()
      listaObras = Array.isArray(dadosObras) ? dadosObras : []
    } else {
      console.error('Erro ao buscar /api/Obras:', resObras.status)
    }

    if (resPendencias.ok) {
      const dadosPend = await resPendencias.json()
      listaPendencias = Array.isArray(dadosPend) ? dadosPend : []
    }

    totalProjetos.value = listaObras.length

    // Card Verde: Em andamento / Em instalação
    totalEmAndamento.value = listaObras.filter((o) => {
      const s = String(o.status || '').toLowerCase()
      return (
        s.includes('andamento') ||
        s.includes('instala') ||
        s.includes('execu') ||
        s.includes('aberta')
      )
    }).length

    // Card Amarelo: Pendências abertas (de /api/Pendencia ou obras com status pendência)
    const pendenciasAbertas = listaPendencias.filter((p) => {
      const s = String(p.status || '').toLowerCase()
      return !s.includes('conclu') && !s.includes('resolvid') && !s.includes('fechad')
    })

    totalComPendencia.value =
      pendenciasAbertas.length > 0
        ? pendenciasAbertas.length
        : listaObras.filter((o) => String(o.status || '').toLowerCase().includes('pend')).length

    // Card Vermelho: Obras com prazo vencido ou status atrasado
    totalComAtraso.value = listaObras.filter((o) => {
      const s = String(o.status || '').toLowerCase()
      const { atrasado } = calcularDiasRestantes(o.prazo)
      return s.includes('atras') || atrasado
    }).length

    // Monta as linhas da tabela com os últimos registros cadastrados
    projetos.value = listaObras
      .slice()
      .reverse()
      .slice(0, 6)
      .map((obra) => {
        const nomeCliente = obra.cliente?.nome || 'Cliente não informado'
        const localObra = obra.rua
          ? `${obra.rua}${obra.numero ? ', ' + obra.numero : ''}`
          : obra.bairro || obra.cidade || nomeCliente

        const infoPrazo = calcularDiasRestantes(obra.prazo)
        const statusTexto = obra.status || 'Em andamento'
        const emAlerta =
          infoPrazo.atrasado || String(statusTexto).toLowerCase().includes('atras')

        return {
          id: obra.id,
          codigo: `#${String(obra.id).padStart(6, '0')}`,
          nome: localObra,
          cliente: nomeCliente,
          status: statusTexto,
          prazo: infoPrazo.texto,
          alerta: emAlerta,
        }
      })
  } catch (erro) {
    console.error('Erro ao conectar com a API:', erro)
  }
}

onMounted(() => {
  const usuarioSalvo = localStorage.getItem('usuario')
  if (usuarioSalvo) {
    try {
      const dados = JSON.parse(usuarioSalvo)
      if (dados.nome) {
        nomeUsuario.value = dados.nome
      }
    } catch {
      // mantém o nome padrão se não houver usuário salvo
    }
  }

  carregarDadosApi()
})

const projetosFiltrados = computed(() => {
  const busca = termoBusca.value.trim().toLowerCase()
  if (!busca) return projetos.value

  return projetos.value.filter(
    (p) =>
      p.codigo.toLowerCase().includes(busca) ||
      p.nome.toLowerCase().includes(busca) ||
      p.cliente.toLowerCase().includes(busca) ||
      p.status.toLowerCase().includes(busca)
  )
})

const classeBadge = (status: string) => {
  const s = status.toLowerCase()
  if (s.includes('pendência') || s.includes('pendencia')) return 'badge-amarelo'
  if (s.includes('aberta') || s.includes('atraso')) return 'badge-vermelho'
  if (s.includes('instalação') || s.includes('instalacao') || s.includes('andamento')) {
    return 'badge-verde'
  }
  return 'badge-amarelo'
}

const verTodosProjetos = () => {
  const existeProjetos = router.getRoutes().some((r) => r.path === '/projetos')
  router.push(existeProjetos ? '/projetos' : '/obras')
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

.layout-dashboard {
  display: flex;
  min-height: 100vh;
  width: 100%;
  background-color: #f3f4f6;
  font-family: 'Inter', sans-serif;
  color: #111827;
}


.sidebar {
  width: 84px;
  background-color: #071126;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 24px 16px;
  flex-shrink: 0;
  z-index: 30;
  overflow: hidden;
  transition: width 0.25s ease;
  box-shadow: 2px 0 12px rgba(7, 17, 38, 0.14);
}

.sidebar:hover {
  width: 235px;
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
  gap: 18px;
  width: 100%;
}

.nav-item {
  width: 100%;
  background: transparent;
  border: none;
  color: #cbd5e1;
  cursor: pointer;
  padding: 11px 16px;
  border-radius: 8px;
  transition: all 0.2s;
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

.conteudo-principal {
  flex: 1;
  padding: 28px 44px 48px;
  overflow-x: hidden;
}

.topo-dashboard {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 34px;
}

.boas-vindas {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.icone-usuario {
  color: #111827;
  margin-top: 2px;
}

.boas-vindas h1 {
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 2px;
}

.boas-vindas p {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
}

.btn-registrar {
  background-color: #314b59;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 11px 22px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.1s ease;
  white-space: nowrap;
}

.btn-registrar:hover {
  background-color: #263c48;
}

.btn-registrar:active {
  transform: scale(0.99);
}


.cards-resumo {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 36px;
  max-width: 1120px;
  margin: 0 auto 38px;
}

.card-status {
  border-radius: 14px;
  padding: 28px 32px;
  min-height: 158px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

.card-titulo {
  font-size: 20px;
  font-weight: 500;
  color: #111827;
}

.card-numero {
  font-size: 38px;
  font-weight: 700;
  line-height: 1.1;
}

.card-status.verde {
  background-color: #c1f1b3;
}
.card-status.verde .card-numero {
  color: #166534;
}

.card-status.amarelo {
  background-color: #f9eccb;
}
.card-status.amarelo .card-numero {
  color: #c26d06;
}

.card-status.vermelho {
  background-color: #f5c6c6;
}
.card-status.vermelho .card-numero {
  color: #991b1b;
}


.painel-projetos {
  background-color: #ffffff;
  border-radius: 14px;
  max-width: 1120px;
  min-height: 460px;
  margin: 0 auto;
  padding: 34px 0 26px;
  box-shadow: 0 3px 10px rgba(15, 23, 42, 0.05);
}

.painel-topo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 0 36px 28px;
  flex-wrap: wrap;
}

.painel-topo h2 {
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 4px;
}

.painel-topo p {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

.campo-busca {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  padding: 0 14px;
  height: 44px;
  width: 320px;
  transition: border-color 0.2s ease;
}

.campo-busca:focus-within {
  border-color: #314b59;
  background-color: #ffffff;
}

.icone-busca {
  color: #9ca3af;
  flex-shrink: 0;
}

.campo-busca input {
  border: none;
  outline: none;
  background: transparent;
  width: 100%;
  font-size: 13px;
  color: #111827;
}

.campo-busca input::placeholder {
  color: #9ca3af;
}

.tabela-wrapper {
  width: 100%;
  overflow-x: auto;
}

.tabela-projetos {
  width: 100%;
  border-collapse: collapse;
}

.tabela-projetos thead {
  background-color: #f3f4f6;
}

.tabela-projetos th {
  font-size: 13px;
  font-weight: 600;
  color: #8b8f97;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  padding: 16px 36px;
  text-align: left;
}

.tabela-projetos th.texto-centro,
.tabela-projetos td.texto-centro {
  text-align: center;
}

.tabela-projetos tbody tr {
  border-bottom: 1px solid #f1f5f9;
  transition: background-color 0.15s ease;
}

.tabela-projetos tbody tr:hover {
  background-color: #f8fafc;
}

.tabela-projetos tbody tr.linha-alerta {
  background-color: #fdf2f2;
}

.tabela-projetos td {
  padding: 18px 36px;
  font-size: 14px;
  color: #111827;
  vertical-align: middle;
}

.codigo-linha {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
}

.icone-alerta {
  color: #dc2626;
}

.nome-projeto {
  font-weight: 500;
  color: #111827;
  margin-top: 2px;
}

.coluna-cliente {
  font-weight: 500;
}

.badge-status {
  display: inline-block;
  min-width: 126px;
  padding: 7px 16px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  text-align: center;
}

.badge-amarelo {
  background-color: #fdf0c9;
  color: #374151;
}

.badge-vermelho {
  background-color: #f8c2c2;
  color: #1f2937;
}

.badge-verde {
  background-color: #c5f7b4;
  color: #1f2937;
}

.coluna-prazo {
  font-weight: 500;
}

.prazo-atrasado {
  color: #dc2626;
  font-weight: 600;
}

.sem-resultados {
  text-align: center;
  color: #6b7280;
  padding: 32px;
}


.painel-rodape {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 22px 36px 4px;
  gap: 16px;
}

.contador-rodape {
  font-size: 13px;
  color: #374151;
  margin-left: auto;
  margin-right: auto;
}

.link-ver-todos {
  background: transparent;
  border: none;
  color: #2563eb;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

.link-ver-todos:hover {
  text-decoration: underline;
}


@media (max-width: 900px) {
  .conteudo-principal {
    padding: 20px 18px 80px;
  }

  .cards-resumo {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

@media (max-width: 768px) {
  .sidebar,
  .sidebar:hover {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    width: 100%;
    height: 60px;
    flex-direction: row;
    align-items: center;
    justify-content: space-around;
    padding: 0 12px;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.15);
    z-index: 40;
  }

  .logo-container,
  .nav-label {
    display: none;
  }

  .sidebar-nav {
    flex-direction: row;
    justify-content: space-around;
    gap: 4px;
  }

  .nav-item {
    width: auto;
    justify-content: center;
    padding: 10px;
  }
}
</style>