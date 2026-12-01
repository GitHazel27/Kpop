import { ref } from 'vue'

export interface ProductoComprado {
  id: number
  titulo: string
  precio: number
  cantidad: number
}

export interface Pedido {
  numero: string
  fecha: string // fecha ISO, por ejemplo '2026-11-30T10:00:00.000Z'
  cuenta: string // correo de la cuenta que hizo la compra
  metodoPago: string
  total: number
  productos: ProductoComprado[]
}

// Lista global de pedidos. Vive en memoria: se reinicia al recargar la página.
export const pedidos = ref<Pedido[]>([])

export function agregarPedido(pedido: Pedido) {
  pedidos.value.unshift(pedido) // el más reciente va primero
}

export function pedidosDe(cuenta: string) {//recube el correo
  return pedidos.value.filter((pedido) => pedido.cuenta === cuenta)//devuelve los pedidos de esa cuenta
}