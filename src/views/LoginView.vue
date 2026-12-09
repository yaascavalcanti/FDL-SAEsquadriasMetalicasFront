<template>
  <div class="pagina">
    <!-- LADO ESQUERDO: IMAGEM DE FUNDO + LOGO SOBREPOSTO -->
    <section class="lado-imagem">
      <img
        :src="imagemFundo"
        alt="Casa com esquadrias de alumínio"
        class="imagem-fundo"
      />

      <div class="overlay-imagem"></div>

      <div class="conteudo-logo">
        <img
          :src="logoTitulo"
          alt="Logo SA"
          class="logo-titulo"
        />
        <h2>Esquadrias de aluminio</h2>
      </div>
    </section>

    <!-- LADO DIREITO: CARTÃO DE LOGIN -->
    <section class="lado-login">
      <div class="card-login">
        <div class="titulo">
          <h1>Acesse o sistema</h1>
          <p>Informe seus dados para continuar.</p>
        </div>

        <form @submit.prevent="fazerLogin" autocomplete="off">
          <!-- CAMPO E-MAIL -->
          <div class="campo">
            <svg
              class="icone"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>

            <input
              v-model.trim="email"
              type="email"
              placeholder="Insira seu Email"
              autocomplete="off"
              required
            />
          </div>

          <!-- CAMPO SENHA -->
          <div class="campo">
            <svg
              class="icone"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>

            <input
              v-model="senha"
              type="password"
              placeholder="Senha"
              autocomplete="new-password"
              required
            />
          </div>

          <!-- CAMPO PERFIL (SELECT) -->
          <div class="campo campo-select">
            <svg
              class="icone"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>

            <select
              v-model="perfil"
              required
              :class="{ placeholder: !perfil }"
            >
              <option value="" disabled>Selecione seu perfil</option>
              <option value="ADM">Administrador</option>
              <option value="VENDEDOR">Vendedor</option>
              <option value="EQUIPE_EXTERNA">Equipe Externa</option>
              <option value="CLIENTE">Cliente</option>
            </select>
          </div>

          <!-- BOTÃO ENTRAR -->
          <button type="submit" class="botao-entrar" :disabled="carregando">
            {{ carregando ? 'Entrando...' : 'Entrar' }}
          </button>

          <!-- MENSAGEM DE FEEDBACK -->
          <p v-if="mensagem" :class="['mensagem', tipoMensagem]">
            {{ mensagem }}
          </p>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { HOME_POR_PERFIL, type PerfilUsuario } from '@/router'

import imagemFundo from '../assets/imagelogin.png'
import logoTitulo from '../logotitulo.png'

const router = useRouter()

const perfil = ref<PerfilUsuario | ''>('')
const email = ref('')
const senha = ref('')
const mensagem = ref('')
const tipoMensagem = ref<'erro' | 'sucesso'>('erro')
const carregando = ref(false)

const fazerLogin = async () => {
  mensagem.value = ''

  if (!perfil.value || !email.value || !senha.value) {
    tipoMensagem.value = 'erro'
    mensagem.value = 'Por favor, preencha todos os campos.'
    return
  }

  carregando.value = true

  try {
    const resposta = await fetch('http://localhost:5006/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.value,
        senha: senha.value,
        // Se escolher ADM na tela, consulta como VENDEDOR na API sem precisar mudar o back-end
        perfil: perfil.value === 'ADM' ? 'VENDEDOR' : perfil.value,
      }),
    })

    const texto = await resposta.text()
    let dados: any = {}
    try {
      dados = texto ? JSON.parse(texto) : {}
    } catch {
      dados = { message: texto }
    }

    if (resposta.ok) {
      const usuarioObj = dados.usuario || dados
      const tokenApi = dados.token || dados.accessToken || usuarioObj?.token

      localStorage.setItem(
        'token',
        tokenApi && String(tokenApi).trim() !== '' ? String(tokenApi) : 'sessao-autenticada'
      )

      const perfilFinal = (
        perfil.value === 'ADM'
          ? 'ADM'
          : usuarioObj?.perfil || dados.perfil || perfil.value
      ).toUpperCase() as PerfilUsuario

      if (usuarioObj) {
        localStorage.setItem('usuario', JSON.stringify({ ...usuarioObj, perfil: perfilFinal }))
      }

      localStorage.setItem('userRole', perfilFinal)

      if (perfilFinal === 'CLIENTE') {
        tipoMensagem.value = 'sucesso'
        mensagem.value = 'Login realizado! A tela de Andamento de Obra está em construção.'
        return
      }

      tipoMensagem.value = 'sucesso'
      mensagem.value = 'Login realizado com sucesso! Redirecionando...'

      const rotaDestino = HOME_POR_PERFIL[perfilFinal] || '/inicio'

      setTimeout(() => {
        router.push(rotaDestino)
      }, 600)
    } else {
      tipoMensagem.value = 'erro'
      mensagem.value = dados.message || dados.mensagem || 'E-mail, senha ou perfil incorretos.'
    }
  } catch (error) {
    console.error('Erro na requisição:', error)
    tipoMensagem.value = 'erro'
    mensagem.value = 'Erro ao conectar com o servidor. Verifique o console (F12).'
  } finally {
    carregando.value = false
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');

.pagina {
  position: fixed;
  inset: 0;
  z-index: 999;
  display: flex;
  width: 100%;
  min-height: 100vh;
  overflow-y: auto;
  background-color: #050d21;
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
}

.lado-imagem {
  position: relative;
  width: 50vw;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.imagem-fundo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}

.overlay-imagem {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  z-index: 2;
}

.conteudo-logo {
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-top: 160px;
  padding: 0 24px;
}

.logo-titulo {
  width: 490px;
  height: auto;
  margin-bottom: 16px;
}

.conteudo-logo h2 {
  font-family: 'Playfair Display', Georgia, serif;
  color: #ffffff;
  font-size: 62px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.7);
}

.lado-login {
  width: 64vw;
  min-height: 100vh;
  background-color: #050d21;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.card-login {
  background-color: #151d30;
  width: 100%;
  max-width: 500px;
  padding: 40px 64px;
  border-radius: 20px;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.4);
}

.titulo {
  margin-bottom: 46px;
}

.titulo h1 {
  color: #ffffff;
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 10px;
  line-height: 1.2;
}

.titulo p {
  color: #cbd5e1;
  font-size: 18px;
}

.campo {
  display: flex;
  align-items: center;
  background-color: #3b4254;
  border-radius: 10px;
  padding: 12px;
  margin-bottom: 28px;
  border: 1px solid transparent;
  transition: border-color 0.2s ease;
}

.campo:focus-within {
  border-color: #d4b038;
}

.campo .icone {
  width: 24px;
  height: 24px;
  color: #9ca3af;
  margin-right: 16px;
  flex-shrink: 0;
}

.campo input,
.campo select {
  background: transparent;
  border: none;
  outline: none;
  color: #ffffff;
  font-size: 0.92rem !important;
  font-family: 'Inter', sans-serif !important;
  width: 100%;
}

.campo select {
  cursor: pointer;
}

.campo select.placeholder {
  color: #9ca3af;
}

.campo select option {
  background-color: #151d30;
  color: #ffffff;
}

.campo input::placeholder {
  color: #9ca3af;
}

.campo input:-webkit-autofill,
.campo input:-webkit-autofill:hover,
.campo input:-webkit-autofill:focus,
.campo input:-webkit-autofill:active {
  -webkit-text-fill-color: #ffffff !important;
  -webkit-box-shadow: 0 0 0px 1000px #3b4254 inset !important;
  font-size: 0.92rem !important;
  font-family: 'Inter', sans-serif !important;
  transition: background-color 5000s ease-in-out 0s;
}

.botao-entrar {
  width: 100%;
  padding: 16px 0;
  margin-bottom: 6px;
  margin-top: 22px;
  background-color: #d4b038;
  color: #0f172a;
  font-size: 18px;
  font-weight: 600;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.1s ease, opacity 0.2s ease;
}

.botao-entrar:hover:not(:disabled) {
  background-color: #e0bd46;
}

.botao-entrar:active:not(:disabled) {
  transform: scale(0.99);
}

.botao-entrar:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.mensagem {
  margin-top: 20px;
  text-align: center;
  font-size: 18px;
  font-weight: 500;
}

.mensagem.erro {
  color: #f87171;
}

.mensagem.sucesso {
  color: #4ade80;
}

@media (max-width: 900px) {
  .pagina {
    flex-direction: column;
  }

  .lado-imagem {
    width: 100%;
    min-height: 260px;
    height: 32vh;
  }

  .conteudo-logo {
    margin-top: 0;
  }

  .logo-titulo {
    width: 120px;
  }

  .conteudo-logo h2 {
    font-size: 28px;
  }

  .lado-login {
    width: 100%;
    min-height: auto;
    flex: 1;
    padding: 32px 20px 48px;
  }

  .card-login {
    padding: 40px 28px;
  }

  .titulo h1 {
    font-size: 30px;
  }

  .titulo p {
    font-size: 16px;
  }
}
</style>