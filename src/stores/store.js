import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// ── DATOS SIMULADOS ──────────────────────────────────────────────────────────
const PRODUCTOS_INICIALES = [
  {
    id: 1,
    nombre: 'Nike Air Max 270',
    marca: 'Nike',
    precio: 890,
    stock: 14,
    vendidos: 142,
    descripcion: 'Amortiguación Air Max con cámara visible de 270°. Perfecta para el día a día.',
    categoria: 'Running',
    color: 'Blanco/Negro',
    imagen: 'https://i.ibb.co/BVhmtrZt/image.png',
    rating: 4.8,
    badge: 'Más Vendido',
  },
  {
    id: 2,
    nombre: 'Adidas Ultraboost 23',
    marca: 'Adidas',
    precio: 1150,
    stock: 8,
    vendidos: 98,
    descripcion: 'Tecnología BOOST para máxima energía y retorno. Upper Primeknit adaptable.',
    categoria: 'Running',
    color: 'Negro/Naranja',
    imagen: 'https://i.ibb.co/WWXd70NN/image.png',
    rating: 4.7,
    badge: 'Nuevo',
  },
  {
    id: 3,
    nombre: 'New Balance 574',
    marca: 'New Balance',
    precio: 650,
    stock: 20,
    vendidos: 76,
    descripcion: 'Clásico urbano con suela ENCAP. Versatilidad y comodidad sin límites.',
    categoria: 'Casual',
    color: 'Gris/Celeste',
    imagen: 'https://nb.scene7.com/is/image/NB/ml574evg_nb_02_i?$pdpflexf2$&qlt=70&fmt=webp&wid=440&hei=440',
    rating: 4.6,
    badge: null,
  },
  {
    id: 4,
    nombre: 'Puma RS-X³',
    marca: 'Puma',
    precio: 720,
    stock: 6,
    vendidos: 55,
    descripcion: 'Diseño retro-futuro con tecnología Running System. Chunky y atrevido.',
    categoria: 'Lifestyle',
    color: 'Blanco/Rojo',
    imagen: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/369449/01/sv01/fnd/EEA/fmt/png/RS-X3-Puzzle-Sneakers',
    rating: 4.4,
    badge: 'Oferta',
  },
  {
    id: 5,
    nombre: 'Converse Chuck 70',
    marca: 'Converse',
    precio: 480,
    stock: 30,
    vendidos: 210,
    descripcion: 'El ícono americano en su versión premium. Lona gruesa y suela de goma.',
    categoria: 'Casual',
    color: 'Negro',
    imagen: 'https://www.converse.com/dw/image/v2/BCZC_PRD/on/demandware.static/-/Sites-cnv-master-catalog/default/dw3e2673b0/images/a_107/162050C_A_107X1.jpg?sw=440',
    rating: 4.9,
    badge: 'Clásico',
  },
  {
    id: 6,
    nombre: 'Vans Old Skool',
    marca: 'Vans',
    precio: 420,
    stock: 25,
    vendidos: 188,
    descripcion: 'Skate shoe icónico con la raya lateral. Cuero y lona para mayor durabilidad.',
    categoria: 'Skate',
    color: 'Negro/Blanco',
    imagen: 'https://i.ibb.co/Xr4rBnr7/image.png',
    rating: 4.7,
    badge: null,
  },
  {
    id: 7,
    nombre: 'Skechers D\'Lites',
    marca: 'Skechers',
    precio: 390,
    stock: 18,
    vendidos: 63,
    descripcion: 'Chunky retro con plantilla Memory Foam. La comodidad hecha tenis.',
    categoria: 'Casual',
    color: 'Blanco/Plateado',
    imagen: 'https://i.ibb.co/xSkD2b1w/image.png',
    rating: 4.3,
    badge: null,
  },
  {
    id: 8,
    nombre: 'Jordan 1 Retro High',
    marca: 'Nike Jordan',
    precio: 1580,
    stock: 4,
    vendidos: 34,
    descripcion: 'El legendario Air Jordan 1 en colorway retro. Cuero premium y Air-Sole.',
    categoria: 'Basketball',
    color: 'Rojo/Negro/Blanco',
    imagen: 'https://i.ibb.co/spbVrzk7/image.png',
    rating: 4.9,
    badge: 'Premium',
  },
]

// ── STORE PRINCIPAL ──────────────────────────────────────────────────────────
export const useMainStore = defineStore('main', () => {

  // STATE
  const productos = ref(PRODUCTOS_INICIALES)
  const carrito   = ref([])
  const busqueda  = ref('')
  const categoriaActiva = ref('Todos')

  // ── CARRITO GETTERS ──────────────────────────────────────────────────────
  const totalItems = computed(() =>
    carrito.value.reduce((sum, i) => sum + i.cantidad, 0)
  )

  const totalPrecio = computed(() =>
    carrito.value.reduce((sum, i) => sum + i.precio * i.cantidad, 0)
  )

  const carritoConDetalle = computed(() =>
    carrito.value.map(item => ({
      ...item,
      subtotal: item.precio * item.cantidad,
    }))
  )

  // ── PRODUCTOS GETTERS ────────────────────────────────────────────────────
  const categorias = computed(() => {
    const cats = [...new Set(productos.value.map(p => p.categoria))]
    return ['Todos', ...cats]
  })

  const productosFiltrados = computed(() => {
    let lista = productos.value
    if (categoriaActiva.value !== 'Todos')
      lista = lista.filter(p => p.categoria === categoriaActiva.value)
    if (busqueda.value.trim())
      lista = lista.filter(p =>
        p.nombre.toLowerCase().includes(busqueda.value.toLowerCase()) ||
        p.marca.toLowerCase().includes(busqueda.value.toLowerCase())
      )
    return lista
  })

  // ── ADMIN STATS ──────────────────────────────────────────────────────────
  const totalProductos = computed(() => productos.value.length)

  const productoMasVendido = computed(() =>
    [...productos.value].sort((a, b) => b.vendidos - a.vendidos)[0]
  )

  const ingresosSimulados = computed(() =>
    productos.value.reduce((sum, p) => sum + p.precio * p.vendidos, 0)
  )

  const stockBajo = computed(() =>
    productos.value.filter(p => p.stock <= 6)
  )

  const ventasPorCategoria = computed(() => {
    const map = {}
    productos.value.forEach(p => {
      map[p.categoria] = (map[p.categoria] || 0) + p.vendidos
    })
    return Object.entries(map).map(([cat, ventas]) => ({ cat, ventas }))
  })

  const top5Vendidos = computed(() =>
    [...productos.value].sort((a, b) => b.vendidos - a.vendidos).slice(0, 5)
  )

  // ── CARRITO ACTIONS ──────────────────────────────────────────────────────
  function agregarAlCarrito(producto) {
    const existente = carrito.value.find(i => i.id === producto.id)
    if (existente) {
      if (existente.cantidad < producto.stock) existente.cantidad++
    } else {
      carrito.value.push({ ...producto, cantidad: 1 })
    }
  }

  function cambiarCantidad(id, delta) {
    const item = carrito.value.find(i => i.id === id)
    if (!item) return
    const prod = productos.value.find(p => p.id === id)
    item.cantidad = Math.max(1, Math.min(item.cantidad + delta, prod?.stock || 99))
  }

  function quitarDelCarrito(id) {
    carrito.value = carrito.value.filter(i => i.id !== id)
  }

  function vaciarCarrito() {
    carrito.value = []
  }

  function finalizarCompra() {
    // Simular: restar stock y sumar vendidos
    carrito.value.forEach(item => {
      const prod = productos.value.find(p => p.id === item.id)
      if (prod) {
        prod.stock    = Math.max(0, prod.stock - item.cantidad)
        prod.vendidos += item.cantidad
      }
    })
    vaciarCarrito()
  }

  return {
    // state
    productos, carrito, busqueda, categoriaActiva,
    // getters
    totalItems, totalPrecio, carritoConDetalle,
    categorias, productosFiltrados,
    totalProductos, productoMasVendido, ingresosSimulados,
    stockBajo, ventasPorCategoria, top5Vendidos,
    // actions
    agregarAlCarrito, cambiarCantidad, quitarDelCarrito, vaciarCarrito, finalizarCompra,
  }
})
