import { beforeEach, describe, expect, test } from 'vitest'
import { agregarPedido, pedidos, pedidosDe, type Pedido } from '@/stores/historial'

const crearPedido = (numero: string, cuenta = 'ana@correo.com'): Pedido => ({
  numero,
  fecha: '2026-11-30T10:00:00.000Z',
  cuenta,
  metodoPago: 'Tarjeta',
  total: 500,
  productos: [{ id: 1, titulo: 'Lightstick', precio: 500, cantidad: 1 }],
})

describe('historial de compras', () => {
  // se vacía antes de cada prueba.
  beforeEach(() => {
    pedidos.value = []
  })

  test('agrega un pedido', () => {
    agregarPedido(crearPedido('KPB-000001'))

    expect(pedidos.value).toHaveLength(1)//1 elemento
    expect(pedidos.value[0]?.numero).toBe('KPB-000001')
  })

  test('el pedido más reciente aparece primero', () => {
    agregarPedido(crearPedido('KPB-000001'))
    agregarPedido(crearPedido('KPB-000002'))

    expect(pedidos.value[0]?.numero).toBe('KPB-000002')//mas reciente
  })

  test('pedidosDe devuelve solo los pedidos de esa cuenta', () => {
    agregarPedido(crearPedido('KPB-000001', 'ana@correo.com'))
    agregarPedido(crearPedido('KPB-000002', 'luis@correo.com'))

    const deAna = pedidosDe('ana@correo.com')

    expect(deAna).toHaveLength(1)
    expect(deAna[0]?.numero).toBe('KPB-000001')
  })

  test('pedidosDe devuelve una lista vacía si la cuenta no ha comprado', () => {
    expect(pedidosDe('nadie@correo.com')).toEqual([])
  })
})