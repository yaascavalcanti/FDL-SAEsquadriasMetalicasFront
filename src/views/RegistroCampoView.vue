<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { X, Camera, CheckCircle2, AlertCircle } from 'lucide-vue-next'

interface FotoItem {
  arquivo: File
  preview: string
}

const route = useRoute()
const router = useRouter()

const API_URL = 'http://localhost:5006'

const obraId = computed(() => Number(route.params.id || route.query.obraId || 125))
const codigoObra = computed(() => `#${String(obraId.value).padStart(5, '0')}`)
const nomeObra = computed(() => String(route.query.nome || 'Residencial Aurora'))

const inputFotoRef = ref<HTMLInputElement | null>(null)
const fotos = ref<FotoItem[]>([])
const statusSelecionado = ref<'TUDO OK' | 'ATENÇÃO' | 'PROBLEMA'>('TUDO OK')
const observacao = ref('')
const listaObservacoes = ref<string[]>([])

const enviando = ref(false)
const mensagem = ref('')
const tipoMensagem = ref<'sucesso' | 'erro'>('sucesso')

const abrirCamera = () => {
  inputFotoRef.value?.click()
}

const aoSelecionarFotos = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (!target.files) return

  Array.from(target.files).forEach((file) => {
    Fotos.value.push({
      arquivo: file,
      preview: URL.createObjectURL(file),
    })
  })

  target.value = ''
}

const removerFoto = (index: number) => {
  const removida = fotos.value.splice(index, 1)[0]
  if (removida) {
    URL.revokeObjectURL(removida.preview)
  }
}

const adicionarObservacaoRapida = () => {
  const texto = observacao.value.trim()
  if (!texto) return
  listaObservacoes.value.push(texto)
  observacao.value = ''
}

const fecharTela = () => {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push('/equipe-externa')
  }
}

const finalizarRegistro = async () => {
  mensagem.value = ''
  enviando.value = true

  const todasObservacoes = [...listaObservacoes.value]
  if (observacao.value.trim()) {
    todasObservacoes.push(observacao.value.trim())
  }
  const observacaoFinal = todasObservacoes.join(' | ')

  const formData = new FormData()
  formData.append('ObraId', String(obraId.value))
  formData.append('Status', statusSelecionado.value)
  formData.append('Observacoes', observacaoFinal)

  Fotos.value.forEach((item) => {
    formData.append('Fotos', item.arquivo)
  })

  const token = localStorage.getItem('token')
  const headers: Record<string, string> = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }

    try {
    const resposta = await fetch('http://localhost:5006/registros/obra', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        Status: Status.value,
        Observacoes: Observacoes.value,
        Fotos: Fotos.value
      }),
    })

    if (resposta.ok) {
      tipoMensagem.value = 'sucesso'
      mensagem.value = 'Registo e fotos enviados com sucesso!'

      Fotos.value.forEach((f) => URL.revokeObjectURL(f.preview))
      Fotos.value = []
      Observacao.value = ''
      listaObservacoes.value = []

      setTimeout(() => {
        router.push('/inicio')
      }, 1000)
    } else {
      const erroTexto = await resposta.text()
      console.error('Erro ao enviar registo:', resposta.status, erroTexto)
      tipoMensagem.value = 'erro'
      mensagem.value = erroTexto || `Erro ao enviar registo (${resposta.status}).`
    }
  } catch (error) {
    console.error('Erro de ligação com a API:', error)
    tipoMensagem.value = 'erro'
    mensagem.value = 'Não foi possível ligar ao servidor (localhost:5006).'
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <div class="pagina-campo">
    <header class="top-bar">
      <div class="top-bar-inner">
        <div class="top-bar-titulo" :title="`S.A- Campo | ${codigoObra}-${nomeObra}`">
          <span class="titulo-fixo">S.A- Campo</span>
          <span class="divisor">|</span>
          <span class="titulo-obra">{{ codigoObra }}-{{ nomeObra }}</span>
        </div>
        <button type="button" class="btn-fechar" @click="fecharTela" aria-label="Fechar">
          <X :size="24" />
        </button>
      </div>
    </header>

    <main class="conteudo-wrapper">
      <div class="cartao-conteudo">
        <div v-if="mensagem" :class="['alerta-feedback', tipoMensagem]">
          <CheckCircle2 v-if="tipoMensagem === 'sucesso'" :size="18" class="icone-alerta" />
          <AlertCircle v-else :size="18" class="icone-alerta" />
          <span>{{ mensagem }}</span>
        </div>

        <section class="secao">
          <h2 class="titulo-secao">1.Foto do serviço</h2>

          <input
            ref="inputFotoRef"
            type="file"
            accept="image/*"
            capture="environment"
            multiple
            hidden
            @change="aoSelecionarFotos"
          />

          <div class="area-camera-wrapper">
            <button type="button" class="card-tirar-foto" @click="abrirCamera">
              <Camera :size="48" :stroke-width="2" class="icone-camera" />
              <span class="texto-tirar-foto">Tirar foto</span>
            </button>
          </div>

          <div v-if="Fotos.length > 0" class="grid-fotos">
            <div v-for="(foto, index) in fotos" :key="index" class="foto-card">
              <img :src="Foto.preview" alt="Foto do serviço" />
              <button
                type="button"
                class="btn-remover-foto"
                @click="removerFoto(index)"
                title="Remover foto"
              >
                <X :size="14" />
              </button>
            </div>
          </div>
        </section>

        <section class="secao">
          <h2 class="titulo-secao">2.Status Rápido</h2>

          <div class="grupo-status">
            <button
              type="button"
              :class="['pill-status', 'ok', { selecionado: statusSelecionado === 'TUDO OK' }]"
              @click="statusSelecionado = 'TUDO OK'"
            >
              <CheckCircle2 :size="17" class="icone-status" />
              <span>TUDO OK</span>
            </button>

            <button
              type="button"
              :class="['pill-status', 'atencao', { selecionado: statusSelecionado === 'ATENÇÃO' }]"
              @click="statusSelecionado = 'ATENÇÃO'"
            >
              <AlertCircle :size="17" class="icone-status" />
              <span>ATENÇÃO</span>
            </button>

            <button
              type="button"
              :class="['pill-status', 'problema', { selecionado: statusSelecionado === 'PROBLEMA' }]"
              @click="statusSelecionado = 'PROBLEMA'"
            >
              <span>PROBLEMA</span>
            </button>
          </div>
        </section>

        <section class="secao">
          <h2 class="titulo-secao">3.Observações</h2>

          <div class="caixa-observacao">
            <textarea
              v-model="observacao"
              placeholder="O que aconteceu...."
              rows="3"
            ></textarea>
            <button
              type="button"
              class="btn-enviar-obs"
              @click="adicionarObservacaoRapida"
            >
              Enviar
            </button>
          </div>

          <ul v-if="listaObservacoes.length > 0" class="lista-observacoes">
            <li v-for="(item, idx) in listaObservacoes" :key="idx">
              {{ item }}
            </li>
          </ul>
        </section>

        <div class="area-finalizar">
          <button
            type="button"
            class="btn-finalizar"
            :disabled="enviando"
            @click="finalizarRegistro"
          >
            {{ enviando ? 'Enviando...' : 'Finalizar e Enviar Registro' }}
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.pagina-campo {
  min-height: 100dvh;
  width: 100%;
  background-color: #ffffff;
  color: #1e293b;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.top-bar {
  position: sticky;
  top: 0;
  z-index: 20;
  background-color: #0b1324;
  color: #ffffff;
  width: 100%;
  padding-top: env(safe-area-inset-top, 0px);
}

.top-bar-inner {
  max-width: 680px;
  margin: 0 auto;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.top-bar-titulo {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: clamp(0.92rem, 3.8vw, 1.08rem);
  font-weight: 500;
  min-width: 0;
}

.titulo-fixo {
  flex-shrink: 0;
}

.divisor {
  color: #94a3b8;
  font-weight: 300;
  flex-shrink: 0;
}

.titulo-obra {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.btn-fechar {
  background: transparent;
  border: none;
  color: #ffffff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  margin-right: -6px;
  flex-shrink: 0;
  border-radius: 8px;
}

.btn-fechar:active {
  background-color: rgba(255, 255, 255, 0.12);
}

.conteudo-wrapper {
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.cartao-conteudo {
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
  padding: 20px 16px calc(28px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 24px;
  flex: 1;
}

.alerta-feedback {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
}

.icone-alerta {
  flex-shrink: 0;
}

.alerta-feedback.sucesso {
  background-color: #dcfce7;
  color: #166534;
}

.alerta-feedback.erro {
  background-color: #fee2e2;
  color: #991b1b;
}

.secao {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.titulo-secao {
  font-size: clamp(1rem, 4vw, 1.1rem);
  font-weight: 500;
  color: #1e293b;
}

.area-camera-wrapper {
  display: flex;
  justify-content: center;
  width: 100%;
}

.card-tirar-foto {
  width: min(100%, 250px);
  height: 112px;
  background-color: #747882;
  border: none;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: transform 0.15s, opacity 0.2s;
  -webkit-tap-highlight-color: transparent;
}

.card-tirar-foto:active {
  transform: scale(0.98);
}

.icone-camera {
  color: #000000;
}

.texto-tirar-foto {
  color: #000000;
  font-size: 0.88rem;
  font-weight: 700;
}

.grid-fotos {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 6px;
}

.foto-card {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background-color: #f8fafc;
}

.foto-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.btn-remover-foto {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: rgba(15, 23, 42, 0.78);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.grupo-status {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.pill-status {
  min-height: 44px;
  padding: 6px 8px;
  border-radius: 999px;
  border: 2px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: clamp(0.7rem, 2.9vw, 0.82rem);
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 0.15s, box-shadow 0.15s;
  -webkit-tap-highlight-color: transparent;
}

.icone-status {
  flex-shrink: 0;
}

.pill-status.ok {
  background-color: #93f079;
  color: #0f172a;
}

.pill-status.atencao {
  background-color: #f9e38c;
  color: #1e293b;
}

.pill-status.problema {
  background-color: #ef3b3b;
  color: #ffffff;
}

.pill-status.selecionado {
  border-color: #0b1324;
  box-shadow: 0 2px 8px rgba(11, 19, 36, 0.25);
  transform: scale(1.02);
}

.caixa-observacao {
  position: relative;
  border: 1px solid #9ca3af;
  border-radius: 8px;
  background-color: #ffffff;
  padding: 10px 12px 38px;
  transition: border-color 0.2s;
}

.caixa-observacao:focus-within {
  border-color: #16337d;
}

.caixa-observacao textarea {
  width: 100%;
  border: none;
  outline: none;
  resize: vertical;
  min-height: 64px;
  font-family: inherit;
  font-size: 16px;
  color: #1e293b;
}

.caixa-observacao textarea::placeholder {
  color: #cbd5e1;
}

.btn-enviar-obs {
  position: absolute;
  right: 0;
  bottom: 0;
  background-color: #e2e4e8;
  color: #334155;
  border: none;
  border-top-left-radius: 6px;
  border-bottom-right-radius: 7px;
  padding: 6px 18px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-enviar-obs:hover {
  background-color: #cbd5e1;
}

.lista-observacoes {
  list-style: disc;
  padding-left: 20px;
  font-size: 0.9rem;
  color: #334155;
  display: flex;
  flex-direction: column;
  gap: 6px;
  word-break: break-word;
}

.area-finalizar {
  display: flex;
  justify-content: center;
  margin-top: auto;
  padding-top: 8px;
}

.btn-finalizar {
  width: 100%;
  max-width: 300px;
  min-height: 50px;
  padding: 12px 20px;
  background-color: #16337d;
  color: #ffffff;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, transform 0.15s;
}

.btn-finalizar:hover:not(:disabled) {
  background-color: #10265e;
}

.btn-finalizar:active:not(:disabled) {
  transform: scale(0.99);
}

.btn-finalizar:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

@media (max-width: 350px) {
  .grupo-status {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 640px) {
  .pagina-campo {
    background-color: #f1f5f9;
  }

  .conteudo-wrapper {
    padding: 28px 20px 40px;
  }

  .cartao-conteudo {
    background-color: #ffffff;
    border-radius: 16px;
    padding: 28px 32px;
    box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06);
    flex: initial;
  }

  .grid-fotos {
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }

  .grupo-status {
    gap: 14px;
  }
}
</style>