<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { pedidosDe } from '@/stores/historial'
import { isRegistered, userAccount } from '@/stores/session'

const router = useRouter()//para navegar

// Sin sesión iniciada no hay historial: manda al inicio de sesión (y luego regresa aquí).
onMounted(() => {
  if (!isRegistered.value) void router.replace({ name: 'sesion' })
})

const misPedidos = computed(() =>
  userAccount.value ? pedidosDe(userAccount.value.email) : [],//devuelve los pedidos con el correo, si no vacio
)

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
  }).format(amount)
}

function formatFecha(fecha: string) {
  return new Intl.DateTimeFormat('es', { dateStyle: 'long', timeStyle: 'short' }).format(
    new Date(fecha),
  )
}
</script>

<template>
  <section v-if="isRegistered" class="history-page">
    <header class="history-heading">
      <p class="eyebrow">Tu cuenta</p>
      <h1>Mis pedidos</h1>
    </header>

    <ul v-if="misPedidos.length" class="order-list">
      <li v-for="pedido in misPedidos" :key="`${pedido.numero}-${pedido.fecha}`" class="order-card">
        <header class="order-top">
          <div>
            <p class="order-number">Pedido {{ pedido.numero }}</p>
            <p class="order-date">{{ formatFecha(pedido.fecha) }}</p>
          </div>
          <strong class="order-total">{{ formatCurrency(pedido.total) }}</strong>
        </header>

        <ul class="order-items">
          <li v-for="producto in pedido.productos" :key="producto.id">
            <span>{{ producto.cantidad }} × {{ producto.titulo }}</span>
            <span>{{ formatCurrency(producto.precio * producto.cantidad) }}</span>
          </li>
        </ul>

        <p class="order-payment">Método de pago: {{ pedido.metodoPago }}</p>
      </li>
    </ul>

    <div v-else class="empty-history">
      <h2>Aún no tienes compras</h2>
      <p>Cuando finalices una compra, aparecerá aquí.</p>
      <RouterLink class="shop-link" :to="{ name: 'merch' }">Explorar tienda</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.history-page {
  width: min(100%, 52rem);
  min-height: 60vh;
  margin: 0 auto;
  padding: clamp(0.75rem, 2vw, 1.25rem) 0;
}

.history-heading {
  margin-bottom: 2rem;
}

.eyebrow {
  margin: 0 0 0.4rem;
  color: #f42c84;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.history-heading h1 {
  margin: 0;
  color: #171321;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 900;
  line-height: 1.1;
}

.history-heading > p:last-child {
  margin: 0.65rem 0 0;
  color: #625a68;
}

.order-list {
  display: grid;
  gap: 1.25rem;
  padding: 0;
  margin: 0;
  list-style: none;
}

.order-card {
  padding: 1.25rem 1.5rem;
  border: 1px solid rgb(23 19 33 / 9%);
  border-radius: 1rem;
  background: #fff;
  box-shadow: 0 0.75rem 2rem rgb(23 19 33 / 10%);
}

.order-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid #f0d7e9;
}

.order-top p {
  margin: 0;
}

.order-number {
  color: #171321;
  font-weight: 800;
}

.order-date {
  margin-top: 0.2rem;
  color: #625a68;
  font-size: 0.9rem;
}

.order-total {
  color: #f42c84;
  font-size: 1.25rem;
}

.order-items {
  display: grid;
  gap: 0.5rem;
  padding: 0.9rem 0;
  margin: 0;
  list-style: none;
}

.order-items li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: #171321;
}

.order-payment {
  margin: 0;
  color: #625a68;
  font-size: 0.9rem;
}

.empty-history {
  display: grid;
  justify-items: center;
  gap: 0.5rem;
  padding: 3rem 1rem;
  border: 1px dashed #f0d7e9;
  border-radius: 1rem;
  background: #fff;
  text-align: center;
}

.empty-history h2 {
  margin: 0;
  color: #171321;
}

.empty-history p {
  margin: 0;
  color: #625a68;
}

.shop-link {
  display: inline-block;
  margin-top: 0.75rem;
  padding: 0.7rem 1.4rem;
  border-radius: 999px;
  background: #f42c84;
  color: #fff;
  font-weight: 800;
  text-decoration: none;
}

.shop-link:hover {
  background: #171321;
}

.shop-link:focus-visible {
  outline: 3px solid #f42c84;
  outline-offset: 2px;
}

@media (max-width: 520px) {
  .order-card {
    padding: 1rem;
  }

  .order-top {
    flex-direction: column;
  }
}
</style>