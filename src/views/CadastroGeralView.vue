<template>
  <div class="app-container">
    <main class="main-content">
      <h1 class="page-title">Cadastro Geral</h1>

      <form @submit.prevent="cadastrarRegistro" class="form-wrapper">
        <div class="form-scroll-area">
          <!-- SEÇÃO 1: Seleção do Tipo -->
          <section class="form-section">
            <div class="section-header">
              <h2 class="section-title active-underline">Tipo de Cadastro</h2>
              <div class="section-line"></div>
            </div>
            

            <div class="grid-row-3">
              <div class="form-group">
                <label>Perfil *</label>
                <select v-model="tipoCadastro" required>
                  <option value="cliente">Cliente</option>
                  <option value="vendedor">Vendedor</option>
                  <option value="adm">Administrador (Adm)</option>
                  <option value="equipe_externa">Equipe Externa</option>
                </select>
              </div>
            </div>
          </section>

          <!-- SEÇÃO 2: Dados Dinâmicos -->
          <section class="form-section">
            <div class="section-header">
              <h2 class="section-title">
                {{ isEquipeExterna ? 'Dados da Equipe Externa' : 'Dados Gerais' }}
              </h2>
              <div class="section-line"></div>
            </div>

            <!-- FORMULÁRIO ESPECÍFICO: EQUIPE EXTERNA -->
            <div v-if="isEquipeExterna">
              <div class="grid-row-4">
                <div class="form-group">
                  <label>Nome da Equipe / Empresa *</label>
                  <input
                    v-model="form.nomeEquipe"
                    type="text"
                    placeholder="Ex. Nersos Montagens"
                    required
                  />
                </div>

                <div class="form-group">
                  <label>Líder / Responsável *</label>
                  <input
                    v-model="form.responsavel"
                    type="text"
                    placeholder="Ex. Carlos Silva"
                    required
                  />
                </div>

                <div class="form-group">
                  <label>CNPJ *</label>
                  <input
                    v-model="form.documento"
                    type="text"
                    placeholder="00.000.000/0001-00"
                    required
                  />
                </div>

                <div class="form-group">
                  <label>Qtd. de Integrantes</label>
                  <input
                    v-model.number="form.qtdIntegrantes"
                    type="number"
                    min="1"
                    placeholder="Ex. 4"
                  />
                </div>
              </div>

              <div class="grid-row-3 mt-4">
                <div class="form-group">
                  <label>Especialidade / Serviço *</label>
                  <input
                    v-model="form.especialidade"
                    type="text"
                    placeholder="Ex. Instalação de Esquadrias"
                    required
                  />
                </div>

                <div class="form-group">
                  <label>Telefone / WhatsApp *</label>
                  <input
                    v-model="form.telefone"
                    type="text"
                    placeholder="(14) 99999-9999"
                    required
                  />
                </div>

                <div class="form-group">
                  <label>E-mail</label>
                  <input
                    v-model="form.email"
                    type="email"
                    placeholder="equipe@exemplo.com"
                  />
                </div>
              </div>
            </div>

            <!-- FORMULÁRIO PADRÃO: CLIENTE, VENDEDOR OU ADM -->
            <div v-else>
              <div class="grid-row-3">
                <div class="form-group">
                  <label>
                    {{ tipoCadastro === 'cliente' ? 'Nome / Razão Social *' : 'Nome Completo *' }}
                  </label>
                  <input
                    v-model="form.nome"
                    type="text"
                    :placeholder="tipoCadastro === 'cliente' ? 'Ex. Construtora Alfa' : 'Ex. Ana Souza'"
                    required
                  />
                </div>

                <div class="form-group">
                  <label>{{ tipoCadastro === 'cliente' ? 'CPF / CNPJ *' : 'CPF *' }}</label>
                  <input
                    v-model="form.documento"
                    type="text"
                    placeholder="000.000.000-00"
                    required
                  />
                </div>

                <div class="form-group">
                  <label>Telefone *</label>
                  <input
                    v-model="form.telefone"
                    type="text"
                    placeholder="(14) 99999-9999"
                    required
                  />
                </div>
              </div>

              <div class="grid-row-3 mt-4">
                <div class="form-group">
                  <label>E-mail *</label>
                  <input
                    v-model="form.email"
                    type="email"
                    placeholder="email@exemplo.com"
                    required
                  />
                </div>

                <div v-if="tipoCadastro !== 'cliente'" class="form-group">
                  <label>Senha de Acesso *</label>
                  <input
                    v-model="form.senha"
                    type="password"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
            </div>
          </section>

          <!-- SEÇÃO 3: Localização e Observações -->
          <section class="form-section">
            <div class="section-header">
              <h2 class="section-title">Localização e Observações</h2>
              <div class="section-line"></div>
            </div>

            <div class="grid-row-3">
              <div class="form-group">
                <label>Cidade</label>
                <input v-model="form.cidade" type="text" placeholder="Ex. Marília" />
              </div>

              <div class="form-group">
                <label>Estado</label>
                <select v-model="form.estado">
                  <option value="" disabled>Selecione o Estado</option>
                  <option v-for="uf in estados" :key="uf" :value="uf">{{ uf }}</option>
                </select>
              </div>
            </div>

            <div class="form-group mt-4">
              <label>Observações</label>
              <textarea
                v-model="form.observacoes"
                rows="3"
                placeholder="Observações gerais..."
              ></textarea>
            </div>
          </section>
        </div>

        <div class="form-footer">
          <button type="button" class="btn-cancel" @click="cancelar" :disabled="salvando">
            Cancelar
          </button>
          <button type="submit" class="btn-submit" :disabled="salvando">
            {{ salvando ? 'Cadastrando...' : 'Cadastrar' }}
          </button>
        </div>
      </form>
    </main>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

type TipoCadastro = 'cliente' | 'vendedor' | 'adm' | 'equipe_externa'

const API_URL = 'http://localhost:5006/api'

const route = useRoute()
const router = useRouter()

const tiposValidos: TipoCadastro[] = ['cliente', 'vendedor', 'adm', 'equipe_externa']

const obterTipoInicial = (): TipoCadastro => {
  const tipoQuery = String(route.query.tipo || '') as TipoCadastro
  return tiposValidos.includes(tipoQuery) ? tipoQuery : 'cliente'
}

const tipoCadastro = ref<TipoCadastro>(obterTipoInicial())
const salvando = ref(false)

watch(
  () => route.query.tipo,
  () => {
    tipoCadastro.value = obterTipoInicial()
  },
)

const isEquipeExterna = computed(() => tipoCadastro.value === 'equipe_externa')

const estados = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG',
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
]

const form = reactive({
  nome: '',
  documento: '',
  email: '',
  telefone: '',
  senha: '',
  nomeEquipe: '',
  responsavel: '',
  especialidade: '',
  qtdIntegrantes: 1,
  cidade: '',
  estado: 'SP',
  observacoes: '',
})

const cadastrarRegistro = async () => {
  salvando.value = true

  let endpoint = `${API_URL}/Clientes`
  let payload: Record<string, any> = {}

  if (tipoCadastro.value === 'equipe_externa') {
    endpoint = `${API_URL}/Equipe`
    payload = {
      nome: form.nomeEquipe,
      responsavel: form.responsavel,
      cnpj: form.documento,
      especialidade: form.especialidade,
      qtdIntegrantes: Number(form.qtdIntegrantes) || 1,
      telefone: form.telefone,
      email: form.email || null,
      cidade: form.cidade || null,
      estado: form.estado || null,
      observacoes: form.observacoes || null,
    }
  } else if (tipoCadastro.value === 'vendedor') {
    endpoint = `${API_URL}/Vendedores`
    payload = {
      nome: form.nome,
      cpf: form.documento,
      telefone: form.telefone,
      email: form.email,
      senha: form.senha,
      cidade: form.cidade || null,
      estado: form.estado || null,
      observacoes: form.observacoes || null,
    }
  } else if (tipoCadastro.value === 'adm') {
    endpoint = `${API_URL}/Usuarios`
    payload = {
      nome: form.nome,
      cpf: form.documento,
      telefone: form.telefone,
      email: form.email,
      senha: form.senha,
      perfil: 'Admin',
      cidade: form.cidade || null,
      estado: form.estado || null,
      observacoes: form.observacoes || null,
    }
  } else {
    endpoint = `${API_URL}/Clientes`
    payload = {
      nome: form.nome,
      documento: form.documento,
      telefone: form.telefone,
      email: form.email,
      cidade: form.cidade || null,
      estado: form.estado || null,
      observacoes: form.observacoes || null,
    }
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      const erroTexto = await response.text()
      throw new Error(erroTexto || `Erro HTTP: ${response.status}`)
    }

    alert('Cadastro realizado com sucesso!')
    router.back()
  } catch (error: any) {
    console.error('Erro ao cadastrar:', error)
    alert(error.message || 'Erro ao conectar com a API em localhost:5006.')
  } finally {
    salvando.value = false
  }
}

const cancelar = () => {
  router.back()
}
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
  padding: 24px 48px 0 48px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 18px 0;
  flex-shrink: 0;
}

.form-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.form-scroll-area {
  flex: 1;
  overflow-y: auto;
  padding-right: 6px;
  padding-bottom: 16px;
}

.form-section {
  margin-bottom: 18px;
}

.section-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
  white-space: nowrap;
  padding-bottom: 2px;
}

.section-title.active-underline {
  border-bottom: 2px solid #0284c7;
}

.section-line {
  flex: 1;
  height: 1px;
  background-color: #475569;
  margin-left: 14px;
}

.grid-row-4 {
  display: grid;
  grid-template-columns: 1.5fr 1.2fr 1fr 0.8fr;
  gap: 20px;
}

.grid-row-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.mt-4 {
  margin-top: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group label {
  font-size: 13px;
  font-weight: 600;
  color: #475569;
  margin-bottom: 5px;
}

input,
select,
textarea {
  width: 100%;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 13px;
  color: #1e293b;
  background-color: #ffffff;
  outline: none;
  transition: border-color 0.2s;
}

input::placeholder,
textarea::placeholder {
  color: #cbd5e1;
}

select {
  color: #1e293b;
}

input:focus,
select:focus,
textarea:focus {
  border-color: #1d4ed8;
}

textarea {
  resize: vertical;
}

.form-footer {
  display: flex;
  justify-content: flex-end;
  gap: 14px;
  padding: 14px 0 20px 0;
  background-color: #f8f9fa;
  border-top: 1px solid #e2e8f0;
  flex-shrink: 0;
}

.btn-cancel {
  background-color: #ffffff;
  color: #1e3a8a;
  border: 1px solid #1e3a8a;
  border-radius: 6px;
  padding: 8px 24px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.btn-cancel:hover {
  background-color: #f8fafc;
}

.btn-submit {
  background-color: #1e3a8a;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 8px 26px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.btn-submit:hover {
  background-color: #172554;
}

.btn-submit:disabled,
.btn-cancel:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 1024px) {
  .grid-row-4,
  .grid-row-3 {
    grid-template-columns: 1fr;
  }
  .main-content {
    padding: 24px 24px 0 24px;
  }
}
</style>