import { createRouter, createWebHashHistory } from 'vue-router'
import InicioView from '../views/InicioView.vue'
import ProductosView from '../views/ProductosView.vue'
import CrearProductoView from '../views/CrearProductoView.vue'
import EditarProductoView from '../views/EditarProductoView.vue'
import CarritoView from '../views/CarritoView.vue'

const routes = [
  { path: '/', name: 'Inicio', component: InicioView },
  { path: '/productos', name: 'Productos', component: ProductosView },
  { path: '/productos/crear', name: 'CrearProducto', component: CrearProductoView },
  { path: '/productos/:id', name: 'EditarProducto', component: EditarProductoView },
  { path: '/carrito', name: 'Carrito', component: CarritoView },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
