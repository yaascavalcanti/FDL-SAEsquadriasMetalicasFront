<template>
  <div class="app-container">
    <AppSidebar />

    <main class="main-content">
      <header class="page-header">
        <h1 class="page-title">Pendências</h1>

        <div class="search-box">
          <Search :size="18" color="#9CA3AF" class="search-icon" />
          <input
            v-model="termoBusca"
            type="text"
            placeholder="Buscar por cliente, endereço, projeto"
          />
        </div>
      </header>

      <div class="table-scroll-area">
        <div class="table-wrapper">
          <div class="table-card">
            <table class="pendencias-table">
              <thead>
                <tr>
                  <th>Projeto</th>
                  <th>Descrição</th>
                  <th>Responsável</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in pendenciasFiltradas" :key="item.id">
                  <td class="col-projeto">{{ item.numeroProjeto }}</td>
                  <td>{{ item.descricao }}</td>
                  <td>{{ item.responsavel }}</td>
                  <td>
                    <span class="status-pill" :class="classeStatus(item.status)">
                      {{ item.status }}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      class="btn-action-eye"
                      title="Visualizar detalhes da pendência"
                      @click="abrirDetalhes(item)"
                    >
                      <Eye :size="18" />
                    </button>
                  </td>
                </tr>

                <tr v-if="pendenciasFiltradas.length === 0">
                  <td colspan="5" class="empty-row">
                    Nenhuma pendência encontrada.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>

    <!-- Modal de Detalhes / Atualização de Status da Pendência -->
    <div v-if="pendenciaSelecionada" class="modal-overlay" @click.self="fecharDetalhes">
      <div class="modal-card">
        <header class="modal-header">
          <div>
            <span class="modal-tag">Detalhes da Pendência</span>
            <h2 class="modal-title">
              {{ pendenciaSelecionada.numeroProjeto }}
              <span v-if="pendenciaSelecionada.cliente"> - {{ pendenciaSelecionada.cliente }}</span>
            </h2>
          </div>

          <button type="button" class="btn-close-modal" @click="fecharDetalhes">
            <X :size="20" />
          </button>
        </header>

        <div class="modal-body">
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">Responsável</span>
              <strong>{{ pendenciaSelecionada.responsavel }}</strong>
            </div>

            <div class="info-item" v-if="pendenciaSelecionada.endereco">
              <span class="info-label">Endereço</span>
              <strong>{{ pendenciaSelecionada.endereco }}</strong>
            </div>
          </div>

          <div class="modal-section">
            <label class="info-label">Descrição da Pendência</label>
            <div class="descricao-box">
              {{ pendenciaSelecionada.descricao }}
            </div>
          </div>

          <div class="modal-section">
            <label for="select-status-pendencia" class="info-label">Status</label>
            <select
              id="select-status-pendencia"
              v-model="statusEditado"
              class="status-select"
            >
              <option value="Aberta">Aberta</option>
              <option value="Em resolução">Em resolução</option>
              <option value="Resolvido">Resolvido</option>
            </select>
          </div>
        </div>

        <footer class="modal-footer">
          <button type="button" class="btn-secondary" @click="fecharDetalhes">Fechar</button>

          <button
            v-if="pendenciaSelecionada.obraId"
            type="button"
            class="btn-outline"
            @click="irParaObra(pendenciaSelecionada.obraId)"
          >
            <span>Abrir Obra</span>
            <ExternalLink :size="14" />
          </button>

          <button type="button" class="btn-primary" @click="salvarStatusPendencia">
            Salvar Status
          </button>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Search, Eye, X, ExternalLink } from 'lucide-vue-next'
import AppSidebar from '@/components/AppSidebar.vue'

const API_URL = 'http://localhost:5006/api'
const STORAGE_PENDENCIAS_KEY = 'sa_esquadrias_pendencias'

const router = useRouter()

type StatusPendencia = 'Aberta' | 'Em resolução' | 'Resolvido'

interface Pendencia {
  id: number | string
  obraId?: number | string
  numeroProjeto: string
  cliente?: string
  endereco?: string
  descricao: string
  responsavel: string
  status: StatusPendencia
}

const termoBusca = ref('')
const pendencias = ref<Pendencia[]>([])
const pendenciaSelecionada = ref<Pendencia | null>(null)
const statusEditado = ref<StatusPendencia>('Aberta')

const pendenciasFiltradas = computed(() => {
  const termo = termoBusca.value.trim().toLowerCase()
  if (!termo) return pendencias.value

  return pendencias.value.filter(
    (p) =>
      p.numeroProjeto.toLowerCase().includes(termo) ||
      p.descricao.toLowerCase().includes(termo) ||
      p.responsavel.toLowerCase().includes(termo) ||
      (p.cliente && p.cliente.toLowerCase().includes(termo)) ||
      (p.endereco && p.endereco.toLowerCase().includes(termo)),
  )
})

const classeStatus = (status: StatusPendencia) => {
  if (status === 'Aberta') return 'pill-aberta'
  if (status === 'Em resolução') return 'pill-resolucao'
  return 'pill-resolvido'
}

const normalizarStatus = (valor: string): StatusPendencia => {
  const s = (valor || '').toLowerCase()
  if (s.includes('resolvido') || s.includes('conclu')) return 'Resolvido'
  if (s.includes('resolu') || s.includes('andamento')) return 'Em resolução'
  return 'Aberta'
}

const abrirDetalhes = (item: Pendencia) => {
  pendenciaSelecionada.value = item
  statusEditado.value = item.status
}

const fecharDetalhes = () => {
  pendenciaSelecionada.value = null
}

const irParaObra = (obraId: number | string) => {
  fecharDetalhes()
  router.push(`/obras/${obraId}`)
}

const salvarStatusPendencia = async () => {
  if (!pendenciaSelecionada.value) return

  const alvo = pendencias.value.find((p) => p.id === pendenciaSelecionada.value?.id)
  if (alvo) {
    alvo.status = statusEditado.value
  }

  localStorage.setItem(STORAGE_PENDENCIAS_KEY, JSON.stringify(pendencias.value))

  try {
    await fetch(`${API_URL}/Pendencias/${pendenciaSelecionada.value.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...pendenciaSelecionada.value, status: statusEditado.value }),
    })
  } catch {
    // Mantém atualização salva localmente caso o endpoint ainda não esteja ativo
  }

  fecharDetalhes()
}

onMounted(async () => {
  // 1. Carrega pendências salvas localmente, se houver
  try {
    const localRaw = localStorage.getItem(STORAGE_PENDENCIAS_KEY)
    if (localRaw) {
      const lista = JSON.parse(localRaw)
      if (Array.isArray(lista)) {
        pendencias.value = lista
      }
    }
  } catch {
    // ignora erro de parse
  }

  // 2. Busca pendências na API ASP.NET Core (GET /api/Pendencias)
  try {
    const resp = await fetch(`${API_URL}/Pendencias`)
    if (resp.ok) {
      const dados = await resp.json()
      if (Array.isArray(dados)) {
        pendencias.value = dados.map((item: any, idx: number) => ({
          id: item.id ?? idx + 1,
          obraId: item.obraId ?? item.obra?.id,
          numeroProjeto:
            item.numeroProjeto ??
            item.obra?.numeroProjeto ??
            `#${String(item.obraId ?? idx + 1).padStart(4, '0')}`,
          cliente: item.clienteNome ?? item.obra?.cliente?.nome ?? '',
          endereco: item.endereco ?? item.obra?.rua ?? '',
          descricao: item.descricao ?? item.observacoes ?? 'Pendência registrada',
          responsavel: item.responsavel ?? item.vendedor?.nome ?? 'Vendedor',
          status: normalizarStatus(item.status),
        }))
        return
      }
    }
  } catch {
    // Se /api/Pendencias não existir ainda, tenta listar obras marcadas com status "Pendência"
  }

  // 3. Fallback: busca obras com status "Pendência" em /api/Obras caso /api/Pendencias não esteja disponível
  if (pendencias.value.length === 0) {
    try {
      const respObras = await fetch(`${API_URL}/Obras`)
      if (respObras.ok) {
        const obras = await respObras.json()
        if (Array.isArray(obras)) {
          const comPendencia = obras.filter((o: any) =>
            String(o.status || '')
              .toLowerCase()
              .includes('pend'),
          )
          pendencias.value = comPendencia.map((o: any, idx: number) => ({
            id: o.id ?? idx + 1,
            obraId: o.id,
            numeroProjeto: o.numeroProjeto ?? `#${String(o.id ?? idx + 1).padStart(4, '0')}`,
            cliente: o.cliente?.nome ?? o.clienteNome ?? '',
            endereco: [o.rua, o.bairro, o.cidade].filter(Boolean).join(', '),
            descricao: o.observacoes || 'Obra sinalizada com pendência',
            responsavel: o.vendedor?.nome ?? 'Vendedor',
            status: 'Aberta',
          }))
        }
      }
    } catch {
      // API indisponível no momento
    }
  }
})
</script>

<style scoped>
* {
  box-sizing: border-box;
  font-family:
    'Inter',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.app-container {
  display: flex;
  height: 100vh;
  overflow: hidden;
  background-color: #f8f9fa;
}

.main-content {
  flex: 1;
  width: 100%;
  height: 100vh;
  padding: 28px 56px 24px 56px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.page-header {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 36px;
  flex-shrink: 0;
}

.page-title {
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.search-box {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 16px;
  pointer-events: none;
}

.search-box input {
  width: 100%;
  height: 44px;
  padding: 0 16px 0 44px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background-color: #ffffff;
  font-size: 13px;
  color: #1e293b;
  outline: none;
  transition: border-color 0.2s;
}

.search-box input::placeholder {
  color: #9ca3af;
}

.search-box input:focus {
  border-color: #1e3a8a;
}

/* Área da Tabela Centralizada */
.table-scroll-area {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  padding-bottom: 16px;
}

.table-wrapper {
  max-width: 960px;
  margin: 0 auto;
  width: 100%;
}

.table-card {
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  overflow-x: auto;
}

.pendencias-table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  text-align: center;
}

.pendencias-table th {
  position: sticky;
  top: 0;
  z-index: 2;
  padding: 16px 14px;
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
  background-color: #ffffff;
  border-bottom: 1px solid #d1d5db;
  border-right: 1px solid #e5e7eb;
}

.pendencias-table th:last-child {
  border-right: none;
}

.pendencias-table td {
  padding: 16px 14px;
  font-size: 13px;
  color: #4b5563;
  border-bottom: 1px solid #e5e7eb;
  border-right: 1px solid #e5e7eb;
  vertical-align: middle;
}

.pendencias-table td:last-child {
  border-right: none;
}

.pendencias-table tbody tr:last-child td {
  border-bottom: none;
}

.col-projeto {
  font-weight: 500;
  color: #374151;
}

/* Pílulas de Status */
.status-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 112px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
}

.pill-aberta {
  background-color: #fca5a5;
  color: #1f2937;
}

.pill-resolucao {
  background-color: #fef08a;
  color: #1f2937;
}

.pill-resolvido {
  background-color: #bbf7d0;
  color: #1f2937;
}

.btn-action-eye {
  background: transparent;
  border: none;
  color: #4b5563;
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition:
    color 0.2s,
    background-color 0.2s;
}

.btn-action-eye:hover {
  color: #1e3a8a;
  background-color: #eff6ff;
}

.empty-row {
  text-align: center;
  color: #94a3b8;
  padding: 36px !important;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 50;
}

.modal-card {
  width: 100%;
  max-width: 520px;
  background-color: #ffffff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 20px 35px rgba(15, 23, 42, 0.25);
}

.modal-header {
  padding: 18px 22px;
  background-color: #071126;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.modal-tag {
  display: block;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #93c5fd;
  margin-bottom: 2px;
}

.modal-title {
  font-size: 17px;
  font-weight: 700;
  margin: 0;
}

.btn-close-modal {
  background: transparent;
  border: none;
  color: #cbd5e1;
  cursor: pointer;
  padding: 4px;
  display: flex;
}

.btn-close-modal:hover {
  color: #ffffff;
}

.modal-body {
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-label {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  display: block;
  margin-bottom: 4px;
}

.info-item strong {
  font-size: 13px;
  color: #0f172a;
}

.descricao-box {
  background-color: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 12px 14px;
  font-size: 13px;
  line-height: 1.5;
  color: #1e293b;
}

.status-select {
  width: 100%;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 13px;
  color: #0f172a;
  background-color: #ffffff;
  outline: none;
}

.status-select:focus {
  border-color: #1e3a8a;
}

.modal-footer {
  padding: 14px 22px;
  border-top: 1px solid #e2e8f0;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.btn-secondary {
  background-color: #ffffff;
  color: #475569;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: #ffffff;
  color: #1e3a8a;
  border: 1px solid #1e3a8a;
  border-radius: 6px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.btn-primary {
  background-color: #1e3a8a;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

/* Responsividade Mobile */
@media (max-width: 768px) {
  .app-container {
    display: block;
    height: 100dvh;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  .main-content {
    display: block;
    height: auto;
    min-height: 100dvh;
    padding: 20px 16px 96px 16px;
    overflow: visible;
  }

  .page-header {
    margin-bottom: 20px;
  }

  .table-scroll-area {
    overflow: visible;
  }

  .modal-footer {
    flex-direction: column-reverse;
  }

  .btn-secondary,
  .btn-outline,
  .btn-primary {
    width: 100%;
    justify-content: center;
  }
}
</style>