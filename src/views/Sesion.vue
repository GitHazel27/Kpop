<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { markUserAsRegistered, tomarPaginaAnterior } from '@/stores/session'
import { obtenerTokenRecaptcha, precargarRecaptcha } from '@/composables/useRecaptcha'

const router = useRouter()
const mode = ref<'login' | 'register'>('login')
const name = ref('')
const email = ref('')
const password = ref('')

const enviando = ref(false)
const errorCaptcha = ref('')

// Carga reCAPTCHA al abrir la página para que el token esté listo al enviar.
onMounted(precargarRecaptcha)

async function submitForm() {
  errorCaptcha.value = ''
  enviando.value = true
  try {
    // reCAPTCHA v3 es invisible: Google devuelve un token por cada acción.
    const token = await obtenerTokenRecaptcha(mode.value)
    // El token debe enviarse a un servidor para verificarlo con la clave secreta.
    console.info('Token reCAPTCHA v3:', token)

    markUserAsRegistered({
      name: name.value || email.value.split('@')[0] || 'Usuario',
      email: email.value,
    })
    // Vuelve a la página en la que estaba; si no hay, va al inicio.
    void router.push(tomarPaginaAnterior() ?? { name: 'inicio' })
  } catch {
    errorCaptcha.value = 'No se pudo verificar que no eres un robot. Intenta de nuevo.'
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <section class="session-page">
    <form class="session-card" @submit.prevent="submitForm">
      <h1>{{ mode === 'login' ? '¡Qué bueno verte!' : 'Únete a la comunidad' }}</h1>
      <p class="intro">
        {{
          mode === 'login'
            ? 'Inicia sesión para continuar.'
            : 'Crea tu cuenta para disfrutar de K-POP.'
        }}
      </p>

      <div class="mode-switch" aria-label="Tipo de formulario">
        <button
          type="button"
          :class="{ active: mode === 'login' }"
          :aria-pressed="mode === 'login'"
          @click="mode = 'login'"
        >
          Iniciar sesión
        </button>
        <button
          type="button"
          :class="{ active: mode === 'register' }"
          :aria-pressed="mode === 'register'"
          @click="mode = 'register'"
        >
          Registrarse
        </button>
      </div>

      <label v-if="mode === 'register'" class="field">
        Nombre
        <input
          v-model.trim="name"
          autocomplete="name"
          name="name"
          placeholder="Tu nombre"
          required
          type="text"
        />
      </label>

      <label class="field">
        Correo electrónico
        <input
          v-model.trim="email"
          autocomplete="email"
          name="email"
          placeholder="tu@correo.com"
          required
          type="email"
        />
      </label>

      <label class="field">
        Contraseña
        <input
          v-model="password"
          :autocomplete="mode === 'login' ? 'current-password' : 'new-password'"
          name="password"
          placeholder="Tu contraseña"
          required
          type="password"
        />
      </label>

      <p v-if="errorCaptcha" class="captcha-error" role="alert">{{ errorCaptcha }}</p>

      <button class="submit-button" type="submit" :disabled="enviando">
        {{ enviando ? 'Verificando...' : mode === 'login' ? 'Entrar' : 'Crear cuenta' }}
      </button>
      <p class="captcha-note">
        Este sitio está protegido por reCAPTCHA y se aplican la
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Política de privacidad</a>
        y los
        <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Términos de servicio</a>
        de Google.
      </p>
    </form>
  </section>
</template>

<style scoped>
.session-page {
  display: grid;
  min-height: 65vh;
  place-items: center;
  padding: 2rem 1rem;
}

.session-card {
  width: min(100%, 440px);
  padding: clamp(1.5rem, 5vw, 2.5rem);
  border: 1px solid #f0d7e9;
  border-radius: 1.25rem;
  background: #fff;
  box-shadow: 0 1rem 3rem rgb(23 19 33 / 10%);
}

h1 {
  margin: 0;
  color: #171321;
  font-size: clamp(1.7rem, 5vw, 2.2rem);
}

.intro {
  margin: 0.65rem 0 1.5rem;
  color: #625a68;
}

.mode-switch {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.35rem;
  padding: 0.35rem;
  margin-bottom: 1.5rem;
  border-radius: 0.75rem;
  background: #f8eef5;
}

.mode-switch button {
  min-height: 2.75rem;
  border: 0;
  border-radius: 0.55rem;
  background: transparent;
  color: #625a68;
  cursor: pointer;
  font: inherit;
  font-weight: 600;
}

.mode-switch button.active {
  background: #fff;
  color: #f42c84;
  box-shadow: 0 2px 8px rgb(23 19 33 / 10%);
}

.field {
  display: grid;
  gap: 0.45rem;
  margin-top: 1rem;
  color: #302a35;
  font-size: 0.95rem;
  font-weight: 600;
}

.field input {
  width: 100%;
  min-height: 2.9rem;
  padding: 0.7rem 0.8rem;
  border: 1px solid #d9ced8;
  border-radius: 0.6rem;
  background: #fff;
  color: #171321;
  font: inherit;
}

.field input:focus {
  border-color: #f42c84;
  outline: 3px solid rgb(244 44 132 / 18%);
}

.submit-button {
  width: 100%;
  min-height: 3rem;
  margin-top: 1.5rem;
  border: 0;
  border-radius: 0.65rem;
  background: #f42c84;
  color: #fff;
  cursor: pointer;
  font: inherit;
  font-weight: 700;
}

.submit-button:hover {
  background: #d91c6c;
}

.submit-button:focus-visible,
.mode-switch button:focus-visible {
  outline: 3px solid #f42c84;
  outline-offset: 3px;
}

.submit-button:disabled {
  cursor: wait;
  opacity: 0.7;
}

.captcha-error {
  margin: 1rem 0 0;
  color: #c0245f;
  font-size: 0.9rem;
  text-align: center;
}

.captcha-note {
  margin: 0.5rem 0 0;
  color: #746b77;
  font-size: 0.72rem;
  line-height: 1.5;
  text-align: center;
}

.captcha-note a {
  color: #f42c84;
}

</style>

<!-- Sin "scoped": la insignia de reCAPTCHA la crea Google fuera de este componente.
     Se oculta porque el aviso con los enlaces ya aparece en el formulario. -->
<style>
.grecaptcha-badge {
  visibility: hidden;
}
</style>