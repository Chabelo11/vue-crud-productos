<template>
  <main class="page">
    <div class="hero">
      <div class="hero-badge">Vue 3 · Pinia · Vue Router</div>
      <h1 class="hero-title">
        Bienvenido a<br>
        <span class="accent">TechStore</span>
      </h1>
      <p class="hero-sub">
        Explora nuestro catálogo, gestiona productos y arma tu carrito.<br>
        Una SPA construida con Vue 3, Pinia y Vue Router.
      </p>
      <div class="hero-actions">
        <router-link to="/productos" class="btn btn-primary">
          Ver productos →
        </router-link>
        <router-link to="/carrito" class="btn btn-outline">
          Mi carrito
        </router-link>
      </div>
    </div>

    <div class="features">
      <div class="feature-card" v-for="f in features" :key="f.icon">
        <div class="feature-icon">{{ f.icon }}</div>
        <h3>{{ f.title }}</h3>
        <p>{{ f.desc }}</p>
      </div>
    </div>

    <div class="stats">
      <div class="stat">
        <span class="stat-num">{{ productoStore.productos.length }}</span>
        <span class="stat-label">Productos</span>
      </div>
      <div class="stat">
        <span class="stat-num">{{ carritoStore.totalArticulos }}</span>
        <span class="stat-label">En carrito</span>
      </div>
      <div class="stat">
        <span class="stat-num">${{ carritoStore.totalPrecio.toLocaleString() }}</span>
        <span class="stat-label">Total acumulado</span>
      </div>
    </div>
  </main>
</template>

<script setup>
import { useProductoStore } from '../stores/useProductoStore'
import { useCarritoStore } from '../stores/useCarritoStore'

const productoStore = useProductoStore()
const carritoStore  = useCarritoStore()

const features = [
  { icon: '📦', title: 'CRUD Completo', desc: 'Crea, edita y elimina productos con validación en tiempo real.' },
  { icon: '🗃️', title: 'Estado con Pinia', desc: 'Toda la lógica centralizada en stores reactivos de Pinia.' },
  { icon: '🛒', title: 'Carrito Inteligente', desc: 'Agrega productos, ajusta cantidades y vacía tu pedido.' },
]
</script>

<style scoped>
.hero {
  text-align: center;
  padding: 4rem 1rem 3rem;
}
.hero-badge {
  display: inline-block;
  padding: 0.3rem 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
  letter-spacing: 0.04em;
}
.hero-title {
  font-size: clamp(2.2rem, 6vw, 3.8rem);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1.2rem;
}
.accent { color: var(--accent); }
.hero-sub {
  font-size: 1.05rem;
  color: var(--text-muted);
  line-height: 1.7;
  max-width: 520px;
  margin: 0 auto 2rem;
}
.hero-actions {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
}
.feature-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.75rem;
  transition: border-color 0.2s;
}
.feature-card:hover { border-color: var(--accent); }
.feature-icon { font-size: 2rem; margin-bottom: 0.75rem; }
.feature-card h3 { font-size: 1rem; margin-bottom: 0.4rem; }
.feature-card p { font-size: 0.875rem; color: var(--text-muted); line-height: 1.6; }

.stats {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
  padding: 2.5rem 0;
  border-top: 1px solid var(--border);
  margin-top: 1rem;
}
.stat { text-align: center; }
.stat-num {
  display: block;
  font-family: 'Syne', sans-serif;
  font-size: 2rem;
  font-weight: 800;
  color: var(--accent);
}
.stat-label {
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
</style>
