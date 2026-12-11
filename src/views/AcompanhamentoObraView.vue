<script setup lang="ts">
const obra = {
  nome: 'Residencial Jardim das Flores',
  progresso: 45
}

const etapas = [
  {
    nome: 'Medição realizada',
    status: 'Concluído',
    tipo: 'concluido'
  },
  {
    nome: 'Produtos definidos',
    status: 'Concluído',
    tipo: 'concluido'
  },
  {
    nome: 'Preparação dos produtos',
    status: 'em andamento',
    tipo: 'andamento'
  },
  {
    nome: 'Instalação na obra',
    status: 'pendente',
    tipo: 'pendente'
  },
  {
    nome: 'Finalização do serviço',
    status: 'pendente',
    tipo: 'pendente'
  }
]

function voltar() {
  window.history.back()
}
</script>

<template>
  <main class="tela-acompanhamento">
    <div class="barra-celular">
      <span>14:25</span>

      <div class="icones-celular">
        <span class="sinal"></span>
        <span>◔</span>
        <span class="bateria">▰</span>
      </div>
    </div>

    <header class="cabecalho">
      <button class="botao-voltar" @click="voltar" aria-label="Voltar">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M19 12H5M5 12L12 19M5 12L12 5"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <h1>Acompanhamento da Obra</h1>
    </header>

    <section class="conteudo">
      <h2 class="nome-obra">{{ obra.nome }}</h2>

      <div class="progresso">
        <div class="progresso-textos">
          <span>Andamento geral</span>
          <strong>{{ obra.progresso }}% Concluído</strong>
        </div>

        <div
          class="barra-progresso"
          role="progressbar"
          :aria-valuenow="obra.progresso"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div
            class="barra-preenchida"
            :style="{ width: obra.progresso + '%' }"
          ></div>
        </div>
      </div>

      <section class="servicos">
        <h2>Serviços da Obra</h2>

        <div class="lista-etapas">
          <div
            v-for="(etapa, index) in etapas"
            :key="etapa.nome"
            class="etapa"
          >
            <div class="indicador" :class="etapa.tipo">
              <svg
                v-if="etapa.tipo === 'concluido'"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M5 12.5L10 17L19 7"
                  stroke="white"
                  stroke-width="2.3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>

            <span class="numero">{{ index + 1 }}.</span>

            <div class="informacoes-etapa">
              <span class="nome-etapa">{{ etapa.nome }}</span>

              <span
                class="status"
                :class="etapa.tipo"
              >
                {{ etapa.status }}
              </span>
            </div>
          </div>
        </div>
      </section>
    </section>
  </main>
</template>

<style scoped>
*,
*::before,
*::after {
  box-sizing: border-box;
}

.tela-acompanhamento {
  width: 100%;
  max-width: 432px;
  min-height: 100vh;
  margin: 0 auto;
  background: #ffffff;
  color: #080808;
  font-family: Arial, Helvetica, sans-serif;
}

.barra-celular {
  height: 34px;
  padding: 0 27px;
  background: #050b20;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 15px;
}

.icones-celular {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 17px;
}

.sinal {
  width: 13px;
  height: 15px;
  background: white;
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
}

.bateria {
  border: 1.5px solid white;
  border-radius: 2px;
  font-size: 10px;
  padding: 0 3px;
}

.cabecalho {
  height: 44px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  gap: 15px;
  background: #050b20;
  color: #ffffff;
}

.botao-voltar {
  width: 22px;
  height: 30px;
  padding: 0;
  border: none;
  background: transparent;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.botao-voltar svg {
  width: 21px;
  height: 21px;
}

.cabecalho h1 {
  font-size: 18px;
  font-weight: 400;
  margin: 0;
}

.conteudo {
  padding: 24px 15px 40px;
}

.nome-obra {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

.progresso {
  margin-top: 27px;
}

.progresso-textos {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2px;
  color: #777777;
  font-size: 14px;
  margin-bottom: 5px;
}

.progresso-textos strong {
  font-size: 13px;
  font-weight: 600;
}

.barra-progresso {
  width: 100%;
  height: 20px;
  border-radius: 20px;
  background: #d5d5d5;
  overflow: hidden;
}

.barra-preenchida {
  height: 100%;
  border-radius: 20px;
  background: #99e88d;
}

.servicos {
  margin-top: 64px;
}

.servicos h2 {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 23px 2px;
}

.lista-etapas {
  display: flex;
  flex-direction: column;
  gap: 37px;
}

.etapa {
  min-height: 44px;
  display: grid;
  grid-template-columns: 35px 15px 1fr;
  align-items: start;
  column-gap: 12px;
  padding-left: 10px;
}

.indicador {
  width: 29px;
  height: 29px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.indicador svg {
  width: 21px;
  height: 21px;
}

.indicador.concluido {
  background: #20a317;
}

.indicador.andamento {
  background: #ffdc8b;
}

.indicador.pendente {
  background: #7c7c7c;
}

.numero {
  color: #777777;
  font-size: 14px;
  padding-top: 5px;
}

.informacoes-etapa {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  padding-top: 3px;
}

.nome-etapa {
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.status {
  font-size: 12px;
  color: #777777;
}

.status.concluido,
.status.andamento {
  padding: 4px 11px;
  border-radius: 15px;
}

.status.concluido {
  background: #b6f3a8;
  color: #668b60;
}

.status.andamento {
  background: #ffdf9b;
  color: #8c7753;
}

.status.pendente {
  padding-left: 10px;
}

@media (max-width: 360px) {
  .conteudo {
    padding-left: 12px;
    padding-right: 12px;
  }

  .cabecalho {
    padding: 0 17px;
  }

  .cabecalho h1 {
    font-size: 16px;
  }

  .nome-obra {
    font-size: 16px;
  }

  .etapa {
    column-gap: 8px;
  }

  .nome-etapa {
    font-size: 12px;
  }
}

@media (min-width: 600px) {
  .tela-acompanhamento {
    min-height: 100vh;
    box-shadow: 0 0 15px rgba(0, 0, 0, 0.08);
  }
}
</style>
