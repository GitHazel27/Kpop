interface Grecaptcha {
  ready(callback: () => void): void
  execute(siteKey: string, opciones: { action: string }): Promise<string>
}
type RecaptchaWindow = Window & { grecaptcha?: Grecaptcha }

// La clave del sitio (pública) se lee de .env.local: VITE_RECAPTCHA_SITE_KEY=...
// Se lee dentro de una función para poder cambiarla en las pruebas.
const obtenerSiteKey = (): string => import.meta.env.VITE_RECAPTCHA_SITE_KEY ?? ''

let cargando: Promise<void> | null = null

// Carga el script de reCAPTCHA una sola vez.
function cargarScript(siteKey: string): Promise<void> {
  if ((window as RecaptchaWindow).grecaptcha) return Promise.resolve()

  if (!cargando) {
    cargando = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script')
      script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`
      script.async = true
      script.onload = () => resolve()
      script.onerror = () => {
        cargando = null // permite reintentar
        reject(new Error('No se pudo cargar reCAPTCHA'))
      }
      document.head.appendChild(script)
    })
  }
  return cargando
}

// Carga el script con anticipación para que el token esté listo al enviar el formulario.
export function precargarRecaptcha() {
  const siteKey = obtenerSiteKey()
  if (!siteKey) return
  cargarScript(siteKey).catch(() => {})
}

// Pide un token a Google para una acción ('login', 'register'...).
// Devuelve null si no hay clave configurada.
export async function obtenerTokenRecaptcha(accion: string): Promise<string | null> {
  const siteKey = obtenerSiteKey()
  if (!siteKey) {
    console.warn('reCAPTCHA: falta VITE_RECAPTCHA_SITE_KEY en .env.local')
    return null
  }

  await cargarScript(siteKey)

  const grecaptcha = (window as RecaptchaWindow).grecaptcha
  if (!grecaptcha) throw new Error('reCAPTCHA no está disponible')

  await new Promise<void>((resolve) => grecaptcha.ready(resolve))
  return grecaptcha.execute(siteKey, { action: accion })
}