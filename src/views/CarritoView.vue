<template>
  <main class="page">
    <div class="page-header">
      <div>
        <h2>Carrito de compras</h2>
        <p class="sub">{{ carritoStore.totalArticulos }} artículo(s) seleccionado(s)</p>
      </div>
      <button
        v-if="carritoStore.carrito.length > 0"
        class="btn btn-danger"
        @click="carritoStore.vaciarCarrito()"
      >
        🗑️ Vaciar carrito
      </button>
    </div>

    <!-- v-if: carrito vacío -->
    <div v-if="carritoStore.carrito.length === 0" class="empty-state">
      <span class="emoji">🛒</span>
      <p>Tu carrito está vacío.</p>
      <router-link to="/productos" class="btn btn-primary" style="margin-top:1rem">
        Ver productos
      </router-link>
    </div>

    <!-- v-else: contenido del carrito -->
    <div v-else class="carrito-layout">
      <div class="carrito-lista">
        <!-- v-for: items del carrito -->
        <div
          class="card item-card"
          v-for="item in carritoStore.carrito"
          :key="item.id"
        >
          <span class="item-emoji">{{ item.imagen }}</span>
          <div class="item-info">
            <span class="tag">{{ item.categoria }}</span>
            <p class="item-nombre">{{ item.nombre }}</p>
            <p class="item-precio-unit">${{ item.precio.toLocaleString() }} c/u</p>
          </div>
          <div class="item-right">
            <div class="cantidad-control">
              <button class="qty-btn" @click="decrementar(item)">−</button>
              <span class="qty">{{ item.cantidad }}</span>
              <button class="qty-btn" @click="carritoStore.agregarAlCarrito(item)">+</button>
            </div>
            <p class="item-subtotal">${{ (item.precio * item.cantidad).toLocaleString() }}</p>
            <button class="btn btn-danger" @click="carritoStore.eliminarDelCarrito(item.id)">
              🗑️
            </button>
          </div>
        </div>
      </div>

      <div class="resumen-panel card">
        <h3>Resumen del pedido</h3>
        <div class="resumen-lineas">
          <div
            class="resumen-linea"
            v-for="item in carritoStore.carrito"
            :key="item.id"
          >
            <span>{{ item.imagen }} {{ item.nombre }} ×{{ item.cantidad }}</span>
            <span>${{ (item.precio * item.cantidad).toLocaleString() }}</span>
          </div>
        </div>
        <div class="resumen-total">
          <span>Total</span>
          <span class="total-precio">${{ carritoStore.totalPrecio.toLocaleString() }}</span>
        </div>
        <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:1rem" @click="confirmarPedido">
          Confirmar pedido ✓
        </button>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="pedidoConfirmado" class="modal-overlay" @click.self="pedidoConfirmado = false">
        <div class="modal-confirm">
          <span style="font-size:3rem">🎉</span>
          <h3>¡Pedido confirmado!</h3>
          <p>Tu pedido por <strong>${{ totalFinal.toLocaleString() }}</strong> fue procesado correctamente.</p>
          <button class="btn btn-primary" @click="pedidoConfirmado = false; carritoStore.vaciarCarrito()">
            Cerrar
          </button>
        </div>
      </div>
    </Teleport>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useCarritoStore } from '../stores/useCarritoStore'

const carritoStore = useCarritoStore()
const pedidoConfirmado = ref(false)
const totalFinal = ref(0)

function decrementar(item) {
  if (item.cantidad <= 1) {
    carritoStore.eliminarDelCarrito(item.id)
  } else {
    item.cantidad--
  }
}

function confirmarPedido() {
  totalFinal.value = carritoStore.totalPrecio
  pedidoConfirmado.value = true
}
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}
.page-header h2 { font-size: 1.6rem; font-weight: 800; }
.sub { color: var(--text-muted); font-size: 0.875rem; margin-top: 0.2rem; }

.carrito-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 1.5rem;
  align-items: start;
}
@media (max-width: 768px) {
  .carrito-layout { grid-template-columns: 1fr; }
}

.item-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}
.item-emoji { font-size: 2.2rem; flex-shrink: 0; }
.item-info { flex: 1; min-width: 120px; }
.item-nombre { font-weight: 700; margin: 0.25rem 0; }
.item-precio-unit { font-size: 0.8rem; color: var(--text-muted); }
.item-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}

.cantidad-control {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 0.2rem 0.5rem;
}
.qty-btn {
  background: none;
  border: none;
  color: var(--text);
  font-size: 1.1rem;
  width: 24px; height: 24px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 4px;
  transition: background 0.15s;
}
.qty-btn:hover { background: var(--surface); }
.qty { font-weight: 600; min-width: 20px; text-align: center; }

.item-subtotal {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  color: var(--accent);
  font-size: 1.1rem;
}

.resumen-panel { padding: 1.5rem; position: sticky; top: 80px; }
.resumen-panel h3 { font-size: 1rem; margin-bottom: 1rem; }
.resumen-lineas { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
.resumen-linea {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: var(--text-muted);
  gap: 0.5rem;
}
.resumen-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
  padding-top: 0.75rem;
  font-weight: 700;
}
.total-precio {
  font-family: 'Syne', sans-serif;
  font-size: 1.4rem;
  color: var(--accent);
  font-weight: 800;
}

.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.65);
  display: flex; align-items: center; justify-content: center;
  z-index: 200;
}
.modal-confirm {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 2.5rem 2rem;
  text-align: center;
  max-width: 380px;
  width: 90%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}
.modal-confirm h3 { font-size: 1.4rem; }
.modal-confirm p { color: var(--text-muted); }
</style>
