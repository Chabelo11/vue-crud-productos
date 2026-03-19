<template>
  <main class="page">
    <div class="page-header">
      <div>
        <h2>Productos</h2>
        <p class="sub">{{ productoStore.productos.length }} artículo(s) en catálogo</p>
      </div>
      <router-link to="/productos/crear" class="btn btn-primary">
        + Nuevo producto
      </router-link>
    </div>

    <!-- v-if: sin productos -->
    <div v-if="productoStore.productos.length === 0" class="empty-state">
      <span class="emoji">📦</span>
      <p>No hay productos registrados aún.</p>
      <router-link to="/productos/crear" class="btn btn-primary" style="margin-top:1rem">
        Agregar el primero
      </router-link>
    </div>

    <!-- v-for: lista de productos -->
    <div v-else class="grid">
      <div
        class="card producto-card"
        v-for="producto in productoStore.productos"
        :key="producto.id"
      >
        <div class="producto-emoji">{{ producto.imagen }}</div>
        <div class="producto-info">
          <span class="tag">{{ producto.categoria }}</span>
          <h3 class="producto-nombre">{{ producto.nombre }}</h3>
          <p class="producto-precio">${{ producto.precio.toLocaleString() }}</p>
        </div>
        <div class="producto-acciones">
          <button class="btn btn-success" @click="agregarAlCarrito(producto)">
            🛒 Agregar
          </button>
          <router-link :to="`/productos/${producto.id}`" class="btn btn-outline">
            ✏️ Editar
          </router-link>
          <button class="btn btn-danger" @click="confirmarEliminar(producto)">
            🗑️ Eliminar
          </button>
        </div>
      </div>
    </div>

    <!-- Modal de confirmación -->
    <Teleport to="body">
      <div v-if="modalVisible" class="modal-overlay" @click.self="modalVisible = false">
        <div class="modal">
          <h3>¿Eliminar producto?</h3>
          <p>¿Seguro que deseas eliminar <strong>{{ productoAEliminar?.nombre }}</strong>?</p>
          <div class="modal-actions">
            <button class="btn btn-outline" @click="modalVisible = false">Cancelar</button>
            <button class="btn btn-danger" @click="eliminar">Sí, eliminar</button>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Toast de notificación -->
    <Teleport to="body">
      <div v-if="toast" class="toast">{{ toast }}</div>
    </Teleport>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useProductoStore } from '../stores/useProductoStore'
import { useCarritoStore } from '../stores/useCarritoStore'

const productoStore = useProductoStore()
const carritoStore  = useCarritoStore()

const modalVisible     = ref(false)
const productoAEliminar = ref(null)
const toast            = ref('')

function confirmarEliminar(producto) {
  productoAEliminar.value = producto
  modalVisible.value = true
}

function eliminar() {
  productoStore.eliminarProducto(productoAEliminar.value.id)
  modalVisible.value = false
  showToast(`"${productoAEliminar.value.nombre}" eliminado`)
}

function agregarAlCarrito(producto) {
  carritoStore.agregarAlCarrito(producto)
  showToast(`"${producto.nombre}" agregado al carrito ✓`)
}

function showToast(msg) {
  toast.value = msg
  setTimeout(() => toast.value = '', 2500)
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

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

.producto-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.producto-emoji { font-size: 2.8rem; }
.producto-info { flex: 1; }
.producto-nombre {
  font-size: 1rem;
  font-weight: 700;
  margin: 0.35rem 0 0.2rem;
}
.producto-precio {
  font-family: 'Syne', sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--accent);
}
.producto-acciones {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border);
}

.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex; align-items: center; justify-content: center;
  z-index: 200;
}
.modal {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 2rem;
  max-width: 400px;
  width: 90%;
}
.modal h3 { margin-bottom: 0.75rem; }
.modal p { color: var(--text-muted); margin-bottom: 1.5rem; }
.modal-actions { display: flex; gap: 0.75rem; justify-content: flex-end; }

.toast {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: var(--surface2);
  border: 1px solid var(--border);
  border-left: 3px solid var(--success);
  color: var(--text);
  padding: 0.75rem 1.25rem;
  border-radius: 8px;
  font-size: 0.875rem;
  z-index: 300;
  animation: slideIn 0.25s ease;
}
@keyframes slideIn {
  from { opacity: 0; transform: translateX(20px); }
  to   { opacity: 1; transform: translateX(0); }
}
</style>
