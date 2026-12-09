<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'

type TipoCadastro = 'cliente' | 'vendedor' | 'adm' | 'equipe_externa'

const router = useRouter()
const tipoCadastro = ref<TipoCadastro>('cliente')

const isEquipeExterna = computed(() => tipoCadastro.value === 'equipe_externa')

const form = reactive({
  // Padrão (Cliente, Vendedor, Adm)
  nome: '',
  documento: '',
  email: '',
  telefone: '',
  senha: '',
  // Específico (Equipe Externa)
  nomeEquipe: '',
  responsavel: '',
  especialidade: '',
  qtdIntegrantes: '',
  // Comuns
  cidade: '',
  estado: 'SP',
  observacoes: ''
})

function handleSubmit() {
  const payload = isEquipeExterna.value
    ? {
        tipo: tipoCadastro.value,
        nomeEquipe: form.nomeEquipe,
        responsavel: form.responsavel,
        cnpj: form.documento,
        especialidade: form.especialidade,
        qtdIntegrantes: Number(form.qtdIntegrantes) || 1,
        telefone: form.telefone,
        cidade: form.cidade,
        estado: form.estado,
        observacoes: form.observacoes
      }
    : {
        tipo: tipoCadastro.value,
        nome: form.nome,
        documento: form.documento,
        email: form.email,
        telefone: form.telefone,
        ...(tipoCadastro.value !== 'cliente' && { senha: form.senha }),
        cidade: form.cidade,
        estado: form.estado,
        observacoes: form.observacoes
      }

  console.log('Payload pronto para API:', payload)
  alert('Cadastro realizado com sucesso!')
}
</script>

<template>
  <div class="cadastro-container">
    <h1 class="page-title">Cadastro de Usuários e Equipes</h1>

    <form @submit.prevent="handleSubmit" class="form-wrapper">
      <!-- Seleção do Tipo -->
      <section class="form-section">
        <div class="section-header">
          <h2 class="section-title active">Tipo de Cadastro</h2>
          <div class="divider"></div>
        </div>

        <div class="grid-3">
          <div class="field-group">
            <label>Selecione o Perfil <span class="required">*</span></label>
            <select v-model="tipoCadastro" class="form-control">
              <option value="cliente">Cliente</option>
              <option value="vendedor">Vendedor</option>
              <option value="adm">Administrador (Adm)</option>
              <option value="equipe_externa">Equipe Externa</option>
            </select>
          </div>
        </div>
      </section>

      <!-- Dados Dinâmicos -->
      <section class="form-section">
        <div class="section-header">
          <h2 class="section-title">
            {{ isEquipeExterna ? 'Dados da Equipe Externa' : 'Dados Gerais' }}
          </h2>
          <div class="divider"></div>
        </div>

        <!-- Campos exclusivos: Equipe Externa -->
        <div v-if="isEquipeExterna" class="grid-4">
          <div class="field-group span-2">
            <label>Nome da Equipe / Empresa <span class="required">*</span></label>
            <input
              v-model="form.nomeEquipe"
              type="text"
              required
              placeholder="Ex. Nersos Montagens"
              class="form-control"
            />
          </div>

          <div class="field-group">
            <label>Líder / Responsável <span class="required">*</span></label>
            <input
              v-model="form.responsavel"
              type="text"
              required
              placeholder="Ex. Carlos Silva"
              class="form-control"
            />
          </div>

          <div class="field-group">
            <label>CNPJ <span class="required">*</span></label>
            <input
              v-model="form.documento"
              type="text"
              required
              placeholder="00.000.000/0001-00"
              class="form-control"
            />
          </div>

          <div class="field-group span-2">
            <label>Especialidade / Serviço <span class="required">*</span></label>
            <input
              v-model="form.especialidade"
              type="text"
              required
              placeholder="Ex. Instalação de Esquadrias Metálicas"
              class="form-control"
            />
          </div>

          <div class="field-group">
            <label>Telefone / WhatsApp <span class="required">*</span></label>
            <input
              v-model="form.telefone"
              type="text"
              required
              placeholder="(14) 99999-9999"
              class="form-control"
            />
          </div>

          <div class="field-group">
            <label>Qtd. de Integrantes</label>
            <input
              v-model="form.qtdIntegrantes"
              type="number"
              min="1"
              placeholder="Ex. 4"
              class="form-control"
            />
          </div>
        </div>

        <!-- Campos padrão: Cliente, Vendedor ou Adm -->
        <div v-else class="grid-4">
          <div class="field-group span-2">
            <label>
              {{ tipoCadastro === 'cliente' ? 'Nome / Razão Social' : 'Nome Completo' }}
              <span class="required">*</span>
            </label>
            <input
              v-model="form.nome"
              type="text"
              required
              :placeholder="tipoCadastro === 'cliente' ? 'Ex. Construtora Alfa' : 'Ex. Ana'"
              class="form-control"
            />
          </div>

          <div class="field-group">
            <label>
              {{ tipoCadastro === 'cliente' ? 'CPF ou CNPJ' : 'CPF' }}
              <span class="required">*</span>
            </label>
            <input
              v-model="form.documento"
              type="text"
              required
              placeholder="000.000.000-00"
              class="form-control"
            />
          </div>

          <div class="field-group">
            <label>Telefone <span class="required">*</span></label>
            <input
              v-model="form.telefone"
              type="text"
              required
              placeholder="(14) 99999-9999"
              class="form-control"
            />
          </div>

          <div class="field-group span-2">
            <label>E-mail <span class="required">*</span></label>
            <input
              v-model="form.email"
              type="email"
              required
              placeholder="email@exemplo.com"
              class="form-control"
            />
          </div>

          <div v-if="tipoCadastro !== 'cliente'" class="field-group span-2">
            <label>Senha de Acesso <span class="required">*</span></label>
            <input
              v-model="form.senha"
              type="password"
              required
              placeholder="••••••••"
              class="form-control"
            />
          </div>
        </div>
      </section>

      <!-- Localização e Observações -->
      <section class="form-section">
        <div class="section-header">
          <h2 class="section-title">Localização e Observações</h2>
          <div class="divider"></div>
        </div>

        <div class="grid-3">
          <div class="field-group">
            <label>Cidade</label>
            <input
              v-model="form.cidade"
              type="text"
              placeholder="Ex. Marília"
              class="form-control"
            />
          </div>

          <div class="field-group">
            <label>Estado</label>
            <select v-model="form.estado" class="form-control">
              <option value="SP">SP</option>
              <option value="PR">PR</option>
              <option value="MG">MG</option>
              <option value="RJ">RJ</option>
            </select>
          </div>
        </div>

        <div class="field-group" style="margin-top: 16px;">
          <label>Observações</label>
          <textarea
            v-model="form.observacoes"
            rows="3"
            placeholder="Observações gerais..."
            class="form-control"
          ></textarea>
        </div>
      </section>

      <!-- Rodapé de Ações -->
      <div class="form-actions">
        <button type="button" @click="router.back()" class="btn-outline">
          Cancelar
        </button>
        <button type="submit" class="btn-primary">
          Cadastrar
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.cadastro-container {
  padding: 2rem;
  background-color: #ffffff;
  min-height: 100vh;
}
.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 1.5rem;
}
.form-section {
  margin-bottom: 2rem;
}
.section-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}
.section-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: #0f172a;
  white-space: nowrap;
}
.section-title.active {
  border-bottom: 2px solid #0f294a;
  padding-bottom: 4px;
}
.divider {
  flex: 1;
  height: 1px;
  background-color: #e2e8f0;
}
.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}
.span-2 {
  grid-column: span 2;
}
.field-group {
  display: flex;
  flex-direction: column;
}
.field-group label {
  font-size: 0.78rem;
  font-weight: 700;
  color: #334155;
  margin-bottom: 0.35rem;
}
.required {
  color: #ef4444;
}
.form-control {
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  color: #1e293b;
  background-color: #fff;
}
.form-control:focus {
  outline: none;
  border-color: #0f294a;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e2e8f0;
}
.btn-outline {
  padding: 0.5rem 1.5rem;
  border: 1px solid #0f294a;
  background: transparent;
  color: #0f294a;
  font-weight: 600;
  font-size: 0.875rem;
  border-radius: 6px;
  cursor: pointer;
}
.btn-primary {
  padding: 0.5rem 1.5rem;
  border: none;
  background: #0f294a;
  color: #ffffff;
  font-weight: 600;
  font-size: 0.875rem;
  border-radius: 6px;
  cursor: pointer;
}
.btn-primary:hover {
  background: #1a3d6b;
}
</style>