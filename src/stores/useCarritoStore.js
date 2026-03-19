import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCarritoStore = defineStore('carrito', () => {
  const carrito = ref([])

  function agregarAlCarrito(producto) {
    const existe = carrito.value.find(p => p.id === producto.id)
    if (existe) {
      existe.cantidad = (existe.cantidad || 1) + 1
    } else {
      carrito.value.push({ ...producto, cantidad: 1 })
    }
  }

  function eliminarDelCarrito(id) {
    carrito.value = carrito.value.filter(p => p.id !== id)
  }

  function vaciarCarrito() {
    carrito.value = []
  }

  const totalArticulos = computed(() =>
    carrito.value.reduce((acc, p) => acc + (p.cantidad || 1), 0)
  )

  const totalPrecio = computed(() =>
    carrito.value.reduce((acc, p) => acc + p.precio * (p.cantidad || 1), 0)
  )

  return { carrito, agregarAlCarrito, eliminarDelCarrito, vaciarCarrito, totalArticulos, totalPrecio }
})
