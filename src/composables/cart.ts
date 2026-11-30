import { computed, ref } from 'vue'
import type { AccountInfo } from '@/stores/session'

//Se le pasa a cartfather
export interface CheckoutRequest {
  account: AccountInfo
  total: number
}

export const quantities = ref<Record<number, number>>({})//Objeto con id de producto y cantidad
export const isCartOpen = ref(false)

export const cartItemCount = computed(() =>
  Object.values(quantities.value).reduce((total, quantity) => total + quantity, 0),
)//Numero del global del nav

export function incrementar(productId: number) {
  quantities.value[productId] = (quantities.value[productId] ?? 0) + 1
}

export function decrementar(productId: number) {
  quantities.value[productId] = Math.max(0, (quantities.value[productId] ?? 0) - 1)
}

export function limpiarCarrito() {
  quantities.value = {}
}
