// @vitest-environment jsdom
import { afterEach, describe, expect, test, vi } from 'vitest'
import { obtenerTokenRecaptcha } from '@/composables/useRecaptcha'

describe('useRecaptcha', () => {
  afterEach(() => {
    vi.unstubAllEnvs()//Restaura las variables del entorno
    delete (window as { grecaptcha?: unknown }).grecaptcha//Elimina el objeto simulado de reCAPTCHA
  })

  test('devuelve null si no hay clave configurada', async () => {
    vi.stubEnv('VITE_RECAPTCHA_SITE_KEY', '')//Simula que la variabe está vacia

    const token = await obtenerTokenRecaptcha('login')//espera la respuesta

    expect(token).toBeNull()//debe devolver null
  })

  test('pide el token a Google con la acción indicada', async () => {
    vi.stubEnv('VITE_RECAPTCHA_SITE_KEY', 'clave-de-prueba')//simula que tiene una clave
    //función que recuerda y responde un token cuando se llama
    const execute = vi.fn().mockResolvedValue('token-123')
    // Se simula el objeto que cargaría el script de Google
    ;(window as { grecaptcha?: unknown }).grecaptcha = {
      ready: (callback: () => void) => callback(),
      execute,
    }

    const token = await obtenerTokenRecaptcha('login')

    expect(token).toBe('token-123')//debe devolver el token simulado
    expect(execute).toHaveBeenCalledWith('clave-de-prueba', { action: 'login' })//se mandó la clave y la acción correctas
  })
})