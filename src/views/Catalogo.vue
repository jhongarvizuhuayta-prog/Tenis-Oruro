<template>
  <div class="max-w-7xl mx-auto px-4 py-12">

    <!-- Header -->
    <div class="mb-10">
      <p class="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-2">Explora</p>
      <h1 class="font-display text-5xl lg:text-6xl tracking-wider">CATÁLOGO</h1>
    </div>

    <!-- Buscador + Filtros -->
    <div class="flex flex-col sm:flex-row gap-4 mb-8">
      <div class="relative flex-1">
        <i class="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm"></i>
        <input
          v-model="store.busqueda"
          type="text"
          placeholder="Buscar por nombre o marca..."
          class="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-brand-500 transition placeholder-zinc-600"
        />
      </div>
      <select v-model="ordenar"
        class="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-500 transition min-w-[180px]">
        <option value="default">Orden predeterminado</option>
        <option value="precio-asc">Precio: menor a mayor</option>
        <option value="precio-desc">Precio: mayor a menor</option>
        <option value="vendidos">Más vendidos</option>
        <option value="rating">Mejor valorados</option>
      </select>
    </div>

    <!-- Categorías -->
    <div class="flex flex-wrap gap-2 mb-8">
      <button
        v-for="cat in store.categorias"
        :key="cat"
        @click="store.categoriaActiva = cat"
        class="px-4 py-1.5 rounded-full text-sm font-medium transition-all border"
        :class="store.categoriaActiva === cat
          ? 'bg-brand-500 border-brand-500 text-white'
          : 'border-zinc-700 text-zinc-400 hover:border-brand-500/50 hover:text-white'"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Resultados info -->
    <div class="flex items-center justify-between mb-6">
      <p class="text-zinc-500 text-sm">
        <span class="text-white font-semibold">{{ productosOrdenados.length }}</span> productos encontrados
      </p>
      <div class="flex gap-2">
        <button @click="vista='grid'" :class="vista==='grid'?'text-brand-500':'text-zinc-600'" class="hover:text-brand-500 transition">
          <i class="fas fa-th-large text-lg"></i>
        </button>
        <button @click="vista='list'" :class="vista==='list'?'text-brand-500':'text-zinc-600'" class="hover:text-brand-500 transition">
          <i class="fas fa-list text-lg"></i>
        </button>
      </div>
    </div>

    <!-- Sin resultados -->
    <div v-if="productosOrdenados.length === 0" class="text-center py-24">
      <div class="text-6xl mb-4">👟</div>
      <h3 class="font-display text-3xl tracking-wider mb-2">SIN RESULTADOS</h3>
      <p class="text-zinc-500 text-sm">Prueba con otro término o categoría</p>
      <button @click="resetFiltros" class="mt-6 btn-outline text-sm">Limpiar filtros</button>
    </div>

    <!-- Grid vista -->
    <div v-else-if="vista === 'grid'" class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <ProductCard
        v-for="p in productosOrdenados"
        :key="p.id"
        :producto="p"
        @agregar="agregarProducto"
      />
    </div>

    <!-- List vista -->
    <div v-else class="space-y-4">
      <div
        v-for="p in productosOrdenados"
        :key="p.id"
        class="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center gap-5 hover:border-brand-500/30 transition card-hover"
      >
        <div class="w-24 h-24 bg-zinc-800 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden">
          <img :src="p.imagen" :alt="p.nombre" class="h-20 object-contain" @error="e=>e.target.src='https://placehold.co/100x100/1f1f1f/f97316?text=?'"/>
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-xs text-zinc-500 uppercase tracking-wider">{{ p.marca }} · {{ p.categoria }}</div>
          <h3 class="font-semibold mt-0.5 truncate">{{ p.nombre }}</h3>
          <p class="text-xs text-zinc-500 mt-1 line-clamp-1">{{ p.descripcion }}</p>
          <div class="flex items-center gap-3 mt-2">
            <span class="text-xs text-amber-400"><i class="fas fa-star text-[10px]"></i> {{ p.rating }}</span>
            <span class="text-xs text-zinc-600">{{ p.vendidos }} vendidos</span>
            <span class="text-xs" :class="p.stock<=5?'text-red-400':'text-zinc-600'">Stock: {{ p.stock }}</span>
          </div>
        </div>
        <div class="text-right flex-shrink-0">
          <div class="font-display text-3xl text-brand-500 mb-2">{{ p.precio }} Bs</div>
          <button
            @click="agregarProducto(p)"
            :disabled="p.stock === 0"
            class="btn-primary text-sm px-4 py-2 disabled:opacity-40"
          >
            <i class="fas fa-cart-plus mr-1"></i> Agregar
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMainStore } from '../stores/store'
import ProductCard from '../components/ProductCard.vue'

const emit = defineEmits(['toast'])
const store = useMainStore()
const ordenar = ref('default')
const vista = ref('grid')

const productosOrdenados = computed(() => {
  let lista = [...store.productosFiltrados]
  if (ordenar.value === 'precio-asc')  lista.sort((a,b) => a.precio - b.precio)
  if (ordenar.value === 'precio-desc') lista.sort((a,b) => b.precio - a.precio)
  if (ordenar.value === 'vendidos')    lista.sort((a,b) => b.vendidos - a.vendidos)
  if (ordenar.value === 'rating')      lista.sort((a,b) => b.rating - a.rating)
  return lista
})

function agregarProducto(p) {
  store.agregarAlCarrito(p)
  emit('toast', { msg: `${p.nombre} agregado al carrito`, icon: '🛒' })
}

function resetFiltros() {
  store.busqueda = ''
  store.categoriaActiva = 'Todos'
}
</script>
