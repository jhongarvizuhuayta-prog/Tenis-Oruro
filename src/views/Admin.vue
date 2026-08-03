<template>
  <div class="max-w-7xl mx-auto px-4 py-12">

    <!-- Header -->
    <div class="flex items-center justify-between mb-10">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span class="text-green-500 text-xs font-medium uppercase tracking-widest">Panel activo</span>
        </div>
        <h1 class="font-display text-5xl tracking-wider">DASHBOARD</h1>
      </div>
      <div class="text-xs text-zinc-500 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2">
        <i class="fas fa-clock mr-1"></i> Datos en tiempo real
      </div>
    </div>

    <!-- STAT CARDS -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      <div v-for="card in statCards" :key="card.label"
        class="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-brand-500/30 transition">
        <div class="flex items-center justify-between mb-3">
          <div class="text-xs text-zinc-500 uppercase tracking-wider font-medium">{{ card.label }}</div>
          <div class="w-9 h-9 rounded-xl flex items-center justify-center text-sm" :class="card.iconBg">
            <i :class="card.icon"></i>
          </div>
        </div>
        <div class="font-display text-4xl" :class="card.color">{{ card.valor }}</div>
        <div class="text-xs text-zinc-600 mt-1">{{ card.sub }}</div>
      </div>
    </div>

    <!-- GRÁFICAS fila 1 -->
    <div class="grid lg:grid-cols-2 gap-6 mb-6">

      <!-- Ventas por producto -->
      <div class="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h3 class="font-semibold mb-1">Top 5 Productos Más Vendidos</h3>
        <p class="text-zinc-500 text-xs mb-6">Unidades vendidas totales (simulado)</p>
        <div class="space-y-4">
          <div v-for="(p, i) in store.top5Vendidos" :key="p.id">
            <div class="flex items-center justify-between text-sm mb-1.5">
              <div class="flex items-center gap-2">
                <span class="font-display text-lg" :class="i===0?'text-amber-400':i===1?'text-zinc-400':i===2?'text-amber-700':'text-zinc-600'">
                  {{ i + 1 }}
                </span>
                <span class="text-zinc-300 truncate max-w-[180px]">{{ p.nombre }}</span>
              </div>
              <span class="text-brand-500 font-bold text-sm flex-shrink-0">{{ p.vendidos }} u.</span>
            </div>
            <div class="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div class="h-full gradient-brand rounded-full transition-all duration-1000"
                :style="{ width: `${(p.vendidos / store.top5Vendidos[0].vendidos) * 100}%` }">
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Ingresos por categoría -->
      <div class="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h3 class="font-semibold mb-1">Ventas por Categoría</h3>
        <p class="text-zinc-500 text-xs mb-6">Unidades acumuladas por tipo</p>
        <div class="space-y-4">
          <div v-for="cat in store.ventasPorCategoria" :key="cat.cat">
            <div class="flex items-center justify-between text-sm mb-1.5">
              <span class="text-zinc-300">{{ cat.cat }}</span>
              <span class="text-zinc-400 font-medium">{{ cat.ventas }} unid.</span>
            </div>
            <div class="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div class="h-full rounded-full transition-all duration-1000"
                :style="{ width: `${(cat.ventas / maxVentasCat) * 100}%`, background: catColor(cat.cat) }">
              </div>
            </div>
          </div>
        </div>
        <!-- Leyenda colores -->
        <div class="flex flex-wrap gap-3 mt-6">
          <div v-for="cat in store.ventasPorCategoria" :key="cat.cat" class="flex items-center gap-1.5 text-xs text-zinc-500">
            <div class="w-2.5 h-2.5 rounded-sm" :style="{ background: catColor(cat.cat) }"></div>
            {{ cat.cat }}
          </div>
        </div>
      </div>

    </div>

    <!-- GRÁFICA fila 2 -->
    <div class="grid lg:grid-cols-3 gap-6 mb-6">

      <!-- Precio promedio por marca -->
      <div class="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 lg:col-span-2">
        <h3 class="font-semibold mb-1">Precio Promedio por Marca</h3>
        <p class="text-zinc-500 text-xs mb-6">Precio medio del catálogo en Bs</p>
        <div class="flex items-end gap-3 h-40">
          <div v-for="m in marcasPrecios" :key="m.marca" class="flex-1 flex flex-col items-center gap-1">
            <div class="text-xs text-brand-500 font-bold">{{ m.precio }}</div>
            <div class="w-full gradient-brand rounded-t-lg transition-all duration-700 hover:opacity-80 cursor-pointer"
              :style="{ height: `${(m.precio / maxMarcaPrecio) * 100}%` }"
              :title="`${m.marca}: ${m.precio} Bs`">
            </div>
            <div class="text-[9px] text-zinc-600 text-center leading-tight">{{ m.marca }}</div>
          </div>
        </div>
      </div>

      <!-- Donut stock -->
      <div class="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h3 class="font-semibold mb-1">Estado de Stock</h3>
        <p class="text-zinc-500 text-xs mb-6">Distribución del inventario</p>
        <div class="flex justify-center mb-6">
          <div class="relative w-32 h-32">
            <svg viewBox="0 0 36 36" class="w-full h-full -rotate-90">
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#27272a" stroke-width="3.5"/>
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f97316" stroke-width="3.5"
                stroke-dasharray="65 35" stroke-linecap="round"/>
              <circle cx="18" cy="18" r="15.915" fill="none" stroke="#ef4444" stroke-width="3.5"
                stroke-dasharray="20 80" stroke-dashoffset="-65" stroke-linecap="round"/>
            </svg>
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="text-center">
                <div class="font-display text-2xl">{{ store.totalProductos }}</div>
                <div class="text-[10px] text-zinc-500">SKUs</div>
              </div>
            </div>
          </div>
        </div>
        <div class="space-y-2 text-xs">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-sm bg-brand-500"></div> Stock normal</div>
            <span class="font-medium">{{ store.productos.length - store.stockBajo.length }} productos</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2"><div class="w-2.5 h-2.5 rounded-sm bg-red-500"></div> Stock bajo (≤6)</div>
            <span class="font-medium text-red-400">{{ store.stockBajo.length }} productos</span>
          </div>
        </div>
      </div>

    </div>

    <!-- TABLA PRODUCTOS -->
    <div class="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
      <div class="p-6 border-b border-zinc-800 flex items-center justify-between">
        <div>
          <h3 class="font-semibold">Inventario Completo</h3>
          <p class="text-zinc-500 text-xs mt-0.5">{{ store.totalProductos }} productos registrados</p>
        </div>
        <div class="flex items-center gap-2 text-xs text-zinc-500">
          <div class="w-2 h-2 bg-red-500 rounded-full"></div> Stock bajo
          <div class="w-2 h-2 bg-green-500 rounded-full ml-3"></div> Disponible
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-zinc-800/50">
            <tr class="text-left text-xs text-zinc-500 uppercase tracking-wider">
              <th class="px-6 py-3 font-medium">#</th>
              <th class="px-6 py-3 font-medium">Producto</th>
              <th class="px-6 py-3 font-medium">Marca</th>
              <th class="px-6 py-3 font-medium">Categoría</th>
              <th class="px-6 py-3 font-medium text-right">Precio</th>
              <th class="px-6 py-3 font-medium text-right">Stock</th>
              <th class="px-6 py-3 font-medium text-right">Vendidos</th>
              <th class="px-6 py-3 font-medium text-right">Ingresos</th>
              <th class="px-6 py-3 font-medium text-center">Rating</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-zinc-800">
            <tr v-for="(p, i) in store.productos" :key="p.id"
              class="hover:bg-zinc-800/40 transition">
              <td class="px-6 py-4 text-zinc-600 text-xs">{{ i + 1 }}</td>
              <td class="px-6 py-4 font-medium">{{ p.nombre }}</td>
              <td class="px-6 py-4 text-zinc-400">{{ p.marca }}</td>
              <td class="px-6 py-4">
                <span class="px-2 py-0.5 bg-zinc-800 text-zinc-400 rounded-md text-xs">{{ p.categoria }}</span>
              </td>
              <td class="px-6 py-4 text-right font-display text-brand-500 text-lg">{{ p.precio }}</td>
              <td class="px-6 py-4 text-right">
                <span class="flex items-center justify-end gap-1.5">
                  <div class="w-1.5 h-1.5 rounded-full" :class="p.stock <= 6 ? 'bg-red-500' : 'bg-green-500'"></div>
                  <span :class="p.stock <= 6 ? 'text-red-400' : 'text-zinc-300'">{{ p.stock }}</span>
                </span>
              </td>
              <td class="px-6 py-4 text-right text-zinc-300">{{ p.vendidos }}</td>
              <td class="px-6 py-4 text-right text-green-400 font-medium">{{ (p.precio * p.vendidos).toLocaleString() }} Bs</td>
              <td class="px-6 py-4 text-center">
                <span class="text-amber-400 text-xs"><i class="fas fa-star text-[10px]"></i> {{ p.rating }}</span>
              </td>
            </tr>
          </tbody>
          <tfoot class="bg-zinc-800/30">
            <tr class="text-sm font-semibold">
              <td colspan="4" class="px-6 py-4 text-zinc-400">TOTALES</td>
              <td class="px-6 py-4 text-right text-zinc-400">—</td>
              <td class="px-6 py-4 text-right text-zinc-300">{{ totalStock }}</td>
              <td class="px-6 py-4 text-right text-zinc-300">{{ totalVendidos }}</td>
              <td class="px-6 py-4 text-right text-green-400">{{ store.ingresosSimulados.toLocaleString() }} Bs</td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>

    <!-- ALERTAS -->
    <div v-if="store.stockBajo.length > 0" class="mt-6 bg-red-500/5 border border-red-500/20 rounded-2xl p-5">
      <div class="flex items-center gap-2 mb-3">
        <i class="fas fa-exclamation-triangle text-red-400"></i>
        <h4 class="font-semibold text-red-400 text-sm">Alerta de Stock Bajo</h4>
      </div>
      <div class="flex flex-wrap gap-2">
        <span v-for="p in store.stockBajo" :key="p.id"
          class="text-xs bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-1 rounded-full">
          {{ p.nombre }} ({{ p.stock }} u.)
        </span>
      </div>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useMainStore } from '../stores/store'

const store = useMainStore()

// STAT CARDS
const statCards = computed(() => [
  {
    label: 'Total Productos',
    valor: store.totalProductos,
    sub: 'SKUs en catálogo',
    icon: 'fas fa-boxes',
    iconBg: 'bg-brand-500/10 text-brand-500',
    color: 'text-white',
  },
  {
    label: 'Más Vendido',
    valor: store.productoMasVendido?.vendidos + ' u.',
    sub: store.productoMasVendido?.nombre,
    icon: 'fas fa-fire',
    iconBg: 'bg-amber-500/10 text-amber-400',
    color: 'text-amber-400',
  },
  {
    label: 'Ingresos Totales',
    valor: (store.ingresosSimulados / 1000).toFixed(1) + 'K Bs',
    sub: 'Ventas simuladas acumuladas',
    icon: 'fas fa-coins',
    iconBg: 'bg-green-500/10 text-green-400',
    color: 'text-green-400',
  },
  {
    label: 'Stock Bajo',
    valor: store.stockBajo.length,
    sub: 'Productos con ≤6 unidades',
    icon: 'fas fa-exclamation-triangle',
    iconBg: 'bg-red-500/10 text-red-400',
    color: store.stockBajo.length > 0 ? 'text-red-400' : 'text-white',
  },
])

const totalStock    = computed(() => store.productos.reduce((s, p) => s + p.stock, 0))
const totalVendidos = computed(() => store.productos.reduce((s, p) => s + p.vendidos, 0))

// Precio promedio por marca
const marcasPrecios = computed(() => {
  const map = {}
  store.productos.forEach(p => {
    if (!map[p.marca]) map[p.marca] = { suma: 0, cant: 0 }
    map[p.marca].suma += p.precio
    map[p.marca].cant++
  })
  return Object.entries(map).map(([marca, v]) => ({
    marca: marca.split(' ')[0], // solo primera palabra
    precio: Math.round(v.suma / v.cant),
  })).sort((a, b) => b.precio - a.precio).slice(0, 6)
})

const maxMarcaPrecio = computed(() => Math.max(...marcasPrecios.value.map(m => m.precio)))
const maxVentasCat   = computed(() => Math.max(...store.ventasPorCategoria.map(c => c.ventas)))

const catColors = {
  Running:    '#f97316',
  Casual:     '#3b82f6',
  Lifestyle:  '#a855f7',
  Skate:      '#22c55e',
  Basketball: '#ef4444',
}
function catColor(cat) { return catColors[cat] || '#6b7280' }
</script>
