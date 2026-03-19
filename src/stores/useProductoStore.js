import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductoStore = defineStore('productos', () => {
  const productos = ref([
    { id: 1, nombre: 'Laptop Pro 15"', precio: 18999, categoria: 'Computadoras', imagen: '💻' },
    { id: 2, nombre: 'Teclado Mecánico RGB', precio: 1450, categoria: 'Periféricos', imagen: '⌨️' },
    { id: 3, nombre: 'Monitor 4K 27"', precio: 8750, categoria: 'Monitores', imagen: '🖥️' },
    { id: 4, nombre: 'Silla Gamer Ergonómica', precio: 5200, categoria: 'Mobiliario', imagen: '🪑' },
    { id: 5, nombre: 'Audífonos Inalámbricos', precio: 2300, categoria: 'Audio', imagen: '🎧' },
    { id: 6, nombre: 'Mouse Óptico 16K DPI', precio: 980, categoria: 'Periféricos', imagen: '🖱️' },
  ])

  let nextId = 7

  function crearProducto(producto) {
    productos.value.push({ ...producto, id: nextId++ })
  }

  function actualizarProducto(id, datos) {
    const idx = productos.value.findIndex(p => p.id === Number(id))
    if (idx !== -1) {
      productos.value[idx] = { ...productos.value[idx], ...datos }
    }
  }

  function eliminarProducto(id) {
    productos.value = productos.value.filter(p => p.id !== Number(id))
  }

  const obtenerProductoPorId = computed(() => (id) => {
    return productos.value.find(p => p.id === Number(id))
  })

  return { productos, crearProducto, actualizarProducto, eliminarProducto, obtenerProductoPorId }
})
