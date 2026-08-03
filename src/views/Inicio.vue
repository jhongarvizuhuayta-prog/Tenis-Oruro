<template>
  <div>

    <!-- HERO -->
    <section class="relative min-h-screen flex items-center overflow-hidden bg-zinc-950">
      <!-- Fondo decorativo -->
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-0 right-0 w-[700px] h-[700px] bg-brand-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-600/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>
        <!-- Grid lines decorativas -->
        <svg class="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" stroke-width="1"/>
          </pattern></defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      <div class="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center py-24 relative z-10">

        <!-- Texto hero -->
        <div class="fade-up">
          <span class="inline-block px-3 py-1 bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-semibold rounded-full mb-6 tracking-widest uppercase">
            📍 Oruro, Bolivia
          </span>
          <h1 class="font-display text-7xl lg:text-8xl leading-none tracking-wider mb-6">
            TENIS<br/>
            <span class="text-stroke">SIN</span><br/>
            LÍMITES
          </h1>
          <p class="text-zinc-400 text-lg leading-relaxed mb-8 max-w-lg">
            La colección más exclusiva de sneakers en Oruro. Marcas premium, precios reales, entrega en 24 horas a todo Bolivia.
          </p>
          <div class="flex flex-wrap gap-4">
            <RouterLink to="/catalogo" class="btn-primary text-base inline-flex items-center gap-2 shadow-lg shadow-brand-500/20">
              <i class="fas fa-th-large"></i> Ver Catálogo
            </RouterLink>
            <RouterLink to="/nosotros" class="btn-outline text-base inline-flex items-center gap-2">
              <i class="fas fa-store"></i> Conocernos
            </RouterLink>
          </div>

          <!-- Mini stats -->
          <div class="flex gap-8 mt-12 pt-8 border-t border-zinc-800">
            <div v-for="s in stats" :key="s.label" class="text-center">
              <div class="font-display text-3xl text-brand-500">{{ s.num }}</div>
              <div class="text-xs text-zinc-500 uppercase tracking-wider mt-1">{{ s.label }}</div>
            </div>
          </div>
        </div>

        <!-- Visual hero -->
        <div class="relative hidden lg:flex justify-center items-center">
          <div class="relative">
            <!-- Círculo glow -->
            <div class="absolute inset-0 rounded-full bg-brand-500/10 blur-2xl scale-110 animate-pulse"></div>
            <!-- Hexágono decorativo -->
            <div class="w-80 h-80 rounded-[40%] bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 flex items-center justify-center relative overflow-hidden shadow-2xl">
              <img
                src="https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/4f37fca8-6bce-43e7-ad07-f57ae3c13142/calzado-air-max-270-kMzXSd.png"
                alt="Hero sneaker"
                class="w-72 object-contain drop-shadow-2xl animate-float"
              />
            </div>
            <!-- Tags flotantes -->
            <div class="absolute -left-12 top-12 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 text-xs shadow-lg">
              <div class="text-zinc-400">Nike Air Max 270</div>
              <div class="text-brand-500 font-bold">890 Bs</div>
            </div>
            <div class="absolute -right-8 bottom-16 bg-brand-500 rounded-xl px-3 py-2 text-xs text-white shadow-lg">
              <i class="fas fa-star mr-1"></i> 4.8 · Más Vendido
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- MARCAS -->
    <section class="py-12 border-y border-zinc-800 bg-zinc-900/40">
      <div class="max-w-7xl mx-auto px-4">
        <p class="text-center text-xs text-zinc-600 uppercase tracking-widest mb-8">Marcas disponibles</p>
        <div class="flex flex-wrap justify-center items-center gap-10 opacity-40">
          <span v-for="m in marcas" :key="m" class="font-display text-2xl tracking-widest">{{ m }}</span>
        </div>
      </div>
    </section>

    <!-- PRODUCTOS DESTACADOS -->
    <section class="py-20 max-w-7xl mx-auto px-4">
      <div class="flex items-end justify-between mb-12">
        <div>
          <p class="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-2">Colección</p>
          <h2 class="font-display text-5xl tracking-wide">MÁS VENDIDOS</h2>
        </div>
        <RouterLink to="/catalogo" class="text-sm text-zinc-400 hover:text-brand-500 transition flex items-center gap-1">
          Ver todo <i class="fas fa-arrow-right text-xs"></i>
        </RouterLink>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="p in destacados"
          :key="p.id"
          :producto="p"
          @agregar="agregarProducto"
        />
      </div>
    </section>

    <!-- CTA BANNER -->
    <section class="mx-4 mb-20 rounded-3xl overflow-hidden relative bg-gradient-to-br from-brand-600 to-brand-900 p-12 lg:p-16 text-center">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div class="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full blur-3xl"></div>
      </div>
      <div class="relative z-10">
        <h2 class="font-display text-5xl lg:text-6xl tracking-wider mb-4">¿LISTO PARA<br/>TU PRÓXIMO PAR?</h2>
        <p class="text-white/70 text-lg mb-8 max-w-lg mx-auto">Regístrate y obtén un 10% de descuento en tu primera compra. Envío gratis a Oruro.</p>
        <div class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            v-model="email"
            type="email"
            placeholder="tu@correo.com"
            class="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/60 text-sm"
          />
          <button @click="suscribir" class="px-6 py-3 bg-white text-brand-700 font-bold rounded-xl hover:bg-zinc-100 transition text-sm whitespace-nowrap">
            Obtener descuento
          </button>
        </div>
      </div>
    </section>

    <!-- CATEGORÍAS -->
    <section class="py-20 max-w-7xl mx-auto px-4">
      <p class="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-2">Explora por</p>
      <h2 class="font-display text-5xl tracking-wide mb-12">CATEGORÍAS</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <RouterLink
          v-for="cat in categorias"
          :key="cat.nombre"
          to="/catalogo"
          class="group bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center card-hover hover:border-brand-500/50"
        >
          <div class="text-3xl mb-3">{{ cat.emoji }}</div>
          <div class="font-semibold text-sm">{{ cat.nombre }}</div>
          <div class="text-xs text-zinc-500 mt-1">{{ cat.cantidad }} productos</div>
        </RouterLink>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMainStore } from '../stores/store'
import ProductCard from '../components/ProductCard.vue'

const emit = defineEmits(['toast'])
const store = useMainStore()
const email = ref('')

const stats = [
  { num: '8+',  label: 'Marcas' },
  { num: '200+', label: 'Modelos' },
  { num: '4.8★', label: 'Calificación' },
]

const marcas = ['NIKE', 'ADIDAS', 'PUMA', 'CONVERSE', 'VANS', 'NEW BALANCE', 'SKECHERS']

const destacados = computed(() =>
  [...store.productos].sort((a, b) => b.vendidos - a.vendidos).slice(0, 4)
)

const categorias = [
  { nombre: 'Running',    emoji: '🏃', cantidad: 2 },
  { nombre: 'Casual',    emoji: '👟', cantidad: 3 },
  { nombre: 'Skate',     emoji: '🛹', cantidad: 1 },
  { nombre: 'Basketball',emoji: '🏀', cantidad: 1 },
]

function agregarProducto(producto) {
  store.agregarAlCarrito(producto)
  emit('toast', { msg: `${producto.nombre} agregado al carrito`, icon: '🛒' })
}

function suscribir() {
  if (!email.value.includes('@')) {
    emit('toast', { msg: 'Ingresa un correo válido', icon: '⚠️' })
    return
  }
  emit('toast', { msg: '¡Listo! Revisa tu correo para el descuento', icon: '🎉' })
  email.value = ''
}
</script>
