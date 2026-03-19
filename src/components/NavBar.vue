<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <router-link to="/" class="logo">
        <span class="logo-icon">⚡</span>
        <span>TechStore</span>
      </router-link>
      <div class="nav-links">
        <router-link to="/" class="nav-link" exact-active-class="active">Inicio</router-link>
        <router-link to="/productos" class="nav-link" active-class="active">Productos</router-link>
        <router-link to="/carrito" class="nav-link cart-link" active-class="active">
          🛒 Carrito
          <span v-if="carritoStore.totalArticulos > 0" class="badge">
            {{ carritoStore.totalArticulos }}
          </span>
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useCarritoStore } from '../stores/useCarritoStore'
const carritoStore = useCarritoStore()
</script>

<style scoped>
.navbar {
  background: rgba(13, 15, 20, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}
.navbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.15rem;
  color: var(--text);
}
.logo-icon { font-size: 1.3rem; }
.logo:hover { color: var(--accent); }

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}
.nav-link {
  padding: 0.45rem 0.9rem;
  border-radius: 8px;
  font-size: 0.9rem;
  color: var(--text-muted);
  transition: all 0.2s;
  position: relative;
}
.nav-link:hover, .nav-link.active {
  color: var(--text);
  background: var(--surface);
}
.nav-link.active { color: var(--accent); }

.cart-link {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}
</style>
