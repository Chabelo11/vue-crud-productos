<template>
  <main class="page">
    <div class="form-page">
      <div class="form-header">
        <router-link to="/productos" class="back-link">← Volver</router-link>
        <h2>Editar Producto</h2>
        <p class="sub">Modifica los datos del artículo seleccionado.</p>
      </div>

      <!-- v-if: producto no encontrado -->
      <div v-if="!productoEncontrado" class="empty-state">
        <span class="emoji">🔍</span>
        <p>Producto no encontrado.</p>
        <router-link to="/productos" class="btn btn-primary" style="margin-top:1rem">
          Ver todos
        </router-link>
      </div>

      <form v-else class="form-card card" @submit.prevent="guardar">
        <div class="form-group">
          <label>Nombre del producto *</label>
          <input v-model="producto.nombre" type="text" required />
        </div>

        <div class="form-group">
          <label>Precio (MXN) *</label>
          <input v-model.number="producto.precio" type="number" min="1" required />
        </div>

        <div class="form-group">
          <label>Categoría</label>
          <select v-model="producto.categoria">
            <option v-for="cat in categorias" :key="cat" :value="cat">{{ cat }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Emoji / Ícono</label>
          <div class="emoji-grid">
            <button
              type="button"
              class="emoji-btn"
              v-for="e in emojis"
              :key="e"
              :class="{ selected: producto.imagen === e }"
              @click="producto.imagen = e"
            >{{ e }}</button>
          </div>
        </div>

        <div class="preview card">
          <p class="preview-label">Vista previa</p>
          <div class="preview-content">
            <span style="font-size:2rem">{{ producto.imagen }}</span>
            <div>
              <p class="preview-nombre">{{ producto.nombre }}</p>
              <p class="preview-precio">${{ (producto.precio || 0).toLocaleString() }}</p>
              <span class="tag">{{ producto.categoria }}</span>
            </div>
          </div>
        </div>

        <div class="form-actions">
          <router-link to="/productos" class="btn btn-outline">Cancelar</router-link>
          <button type="submit" class="btn btn-primary">Actualizar producto</button>
        </div>
      </form>
    </div>
  </main>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductoStore } from '../stores/useProductoStore'

const route  = useRoute()
const router = useRouter()
const productoStore = useProductoStore()

const categorias = ['Computadoras', 'Periféricos', 'Monitores', 'Audio', 'Mobiliario', 'Otro']
const emojis = ['💻', '🖥️', '⌨️', '🖱️', '🎧', '📱', '🖨️', '📷', '🎮', '🪑']

const productoEncontrado = computed(() =>
  productoStore.obtenerProductoPorId(route.params.id)
)

const base = productoEncontrado.value || {}
const producto = reactive({
  nombre:    base.nombre    || '',
  precio:    base.precio    || 0,
  categoria: base.categoria || 'Computadoras',
  imagen:    base.imagen    || '💻',
})

function guardar() {
  productoStore.actualizarProducto(route.params.id, { ...producto })
  router.push('/productos')
}
</script>

<style scoped>
.form-page { max-width: 580px; margin: 0 auto; }
.back-link { font-size: 0.85rem; color: var(--text-muted); display: inline-block; margin-bottom: 1rem; }
.back-link:hover { color: var(--accent); }
.form-header { margin-bottom: 1.5rem; }
.form-header h2 { font-size: 1.6rem; font-weight: 800; }
.sub { color: var(--text-muted); font-size: 0.875rem; margin-top: 0.25rem; }
.form-card { padding: 2rem; }

.emoji-grid { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.25rem; }
.emoji-btn {
  width: 42px; height: 42px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface2);
  font-size: 1.3rem;
  display: flex; align-items: center; justify-content: center;
  transition: all 0.15s;
}
.emoji-btn:hover { border-color: var(--accent); }
.emoji-btn.selected { border-color: var(--accent); background: rgba(249,115,22,0.15); }

.preview { margin-bottom: 1.25rem; background: var(--surface2); }
.preview-label { font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; }
.preview-content { display: flex; align-items: center; gap: 1rem; }
.preview-nombre { font-weight: 700; }
.preview-precio { font-family: 'Syne', sans-serif; color: var(--accent); font-size: 1.2rem; font-weight: 800; }

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--border);
  margin-top: 1rem;
}
</style>
