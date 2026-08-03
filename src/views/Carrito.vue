<template>
  <div class="max-w-6xl mx-auto px-4 py-12">

    <!-- Header -->
    <div class="flex items-center justify-between mb-10">
      <div>
        <p class="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-1">Tu selección</p>
        <h1 class="font-display text-5xl tracking-wider">CARRITO</h1>
      </div>
      <span class="bg-zinc-900 border border-zinc-800 text-zinc-400 px-4 py-2 rounded-full text-sm font-medium">
        {{ store.totalItems }} {{ store.totalItems === 1 ? 'par' : 'pares' }}
      </span>
    </div>

    <!-- VACÍO -->
    <div v-if="store.carrito.length === 0" class="text-center py-32">
      <div class="text-7xl mb-6 animate-float inline-block">👟</div>
      <h2 class="font-display text-4xl tracking-wider mb-3">CARRITO VACÍO</h2>
      <p class="text-zinc-500 mb-8">Aún no has agregado ningún par. ¡El catálogo te espera!</p>
      <RouterLink to="/catalogo" class="btn-primary inline-flex items-center gap-2">
        <i class="fas fa-th-large"></i> Ver Catálogo
      </RouterLink>
    </div>

    <!-- CARRITO CON ITEMS -->
    <div v-else class="grid lg:grid-cols-3 gap-8">

      <!-- Lista de items -->
      <div class="lg:col-span-2 space-y-4">
        <TransitionGroup name="list">
          <div
            v-for="item in store.carritoConDetalle"
            :key="item.id"
            class="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center gap-4 group hover:border-brand-500/30 transition"
          >
            <!-- Imagen -->
            <div class="w-24 h-24 bg-zinc-800 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden">
              <img
                :src="item.imagen"
                :alt="item.nombre"
                class="h-20 object-contain group-hover:scale-110 transition-transform duration-300"
                @error="e=>e.target.src='https://placehold.co/100x100/1f1f1f/f97316?text=?'"
              />
            </div>

            <!-- Info -->
            <div class="flex-1 min-w-0">
              <div class="text-xs text-zinc-500 uppercase tracking-wider">{{ item.marca }}</div>
              <h3 class="font-semibold text-sm mt-0.5 truncate">{{ item.nombre }}</h3>
              <div class="text-xs text-zinc-600 mt-1">{{ item.color }}</div>

              <!-- Controles cantidad -->
              <div class="flex items-center gap-2 mt-3">
                <button
                  @click="store.cambiarCantidad(item.id, -1)"
                  class="w-8 h-8 bg-zinc-800 rounded-lg flex items-center justify-center hover:bg-zinc-700 transition text-zinc-400 hover:text-white"
                >
                  <i class="fas fa-minus text-xs"></i>
                </button>
                <span class="w-8 text-center font-semibold">{{ item.cantidad }}</span>
                <button
                  @click="store.cambiarCantidad(item.id, 1)"
                  class="w-8 h-8 bg-zinc-800 rounded-lg flex items-center justify-center hover:bg-zinc-700 transition text-zinc-400 hover:text-white"
                >
                  <i class="fas fa-plus text-xs"></i>
                </button>
                <span class="text-xs text-zinc-600 ml-2">× {{ item.precio }} Bs</span>
              </div>
            </div>

            <!-- Precio + quitar -->
            <div class="text-right flex-shrink-0">
              <div class="font-display text-2xl text-brand-500 mb-2">{{ item.subtotal }} Bs</div>
              <button
                @click="quitar(item)"
                class="text-zinc-600 hover:text-red-400 transition text-sm flex items-center gap-1 ml-auto"
              >
                <i class="fas fa-trash text-xs"></i> Quitar
              </button>
            </div>
          </div>
        </TransitionGroup>

        <!-- Vaciar -->
        <button
          @click="confirmarVaciar"
          class="text-xs text-zinc-600 hover:text-red-400 transition flex items-center gap-1.5 mt-4"
        >
          <i class="fas fa-trash-alt"></i> Vaciar carrito
        </button>
      </div>

      <!-- Resumen -->
      <div class="lg:col-span-1">
        <div class="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sticky top-24">
          <h2 class="font-display text-2xl tracking-wider mb-6">RESUMEN</h2>

          <div class="space-y-3 text-sm mb-6">
            <div class="flex justify-between text-zinc-400">
              <span>Subtotal ({{ store.totalItems }} pares)</span>
              <span>{{ store.totalPrecio }} Bs</span>
            </div>
            <div class="flex justify-between text-zinc-400">
              <span>Envío (Oruro)</span>
              <span class="text-green-400 font-medium">GRATIS</span>
            </div>
            <div class="flex justify-between text-zinc-400">
              <span>IVA (13%)</span>
              <span>{{ Math.round(store.totalPrecio * 0.13) }} Bs</span>
            </div>
            <div class="border-t border-zinc-800 pt-3 flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span class="text-brand-500 font-display text-3xl">{{ Math.round(store.totalPrecio * 1.13) }} Bs</span>
            </div>
          </div>

          <!-- Código descuento -->
          <div class="mb-6">
            <div class="flex gap-2">
              <input v-model="cupon" type="text" placeholder="Código de descuento"
                class="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-brand-500 placeholder-zinc-600"/>
              <button @click="aplicarCupon" class="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-sm transition font-medium">
                Aplicar
              </button>
            </div>
            <p v-if="cuponMsg" class="text-xs mt-2" :class="cuponOk?'text-green-400':'text-red-400'">{{ cuponMsg }}</p>
          </div>

          <button
            @click="finalizarCompra"
            class="w-full btn-primary text-center py-4 text-base flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"
          >
            <i class="fas fa-bolt"></i> Finalizar Compra
          </button>

          <!-- Métodos de pago -->
          <div class="mt-4 flex justify-center gap-2">
            <span class="text-xs text-zinc-600 flex items-center gap-1">
              <i class="fas fa-lock text-green-500"></i> Pago seguro
            </span>
          </div>
          <div class="flex justify-center gap-3 mt-3 text-zinc-600">
            <i class="fab fa-cc-visa text-xl"></i>
            <i class="fab fa-cc-mastercard text-xl"></i>
            <i class="fas fa-mobile-alt text-xl"></i>
          </div>
        </div>
      </div>

    </div>

    <!-- Modal confirmación compra -->
    <Transition name="modal">
      <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <div class="bg-zinc-900 border border-zinc-700 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl">
          <div class="text-5xl mb-4">🎉</div>
          <h3 class="font-display text-3xl tracking-wider mb-2">¡GRACIAS!</h3>
          <p class="text-zinc-400 text-sm mb-2">Tu pedido ha sido confirmado.</p>
          <p class="text-zinc-500 text-xs mb-6">Te contactaremos por WhatsApp al +591 74149156 para coordinar la entrega.</p>
          <RouterLink to="/" @click="showModal=false" class="btn-primary inline-block">
            Volver al inicio
          </RouterLink>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMainStore } from '../stores/store'

const emit = defineEmits(['toast'])
const store = useMainStore()
const showModal = ref(false)
const cupon = ref('')
const cuponMsg = ref('')
const cuponOk = ref(false)

function quitar(item) {
  store.quitarDelCarrito(item.id)
  emit('toast', { msg: `${item.nombre} eliminado`, icon: '🗑️' })
}

function confirmarVaciar() {
  if (confirm('¿Vaciar todo el carrito?')) {
    store.vaciarCarrito()
    emit('toast', { msg: 'Carrito vaciado', icon: '🗑️' })
  }
}

function aplicarCupon() {
  if (cupon.value.toUpperCase() === 'ORURO10') {
    cuponMsg.value = '¡10% de descuento aplicado!'
    cuponOk.value = true
  } else {
    cuponMsg.value = 'Código inválido'
    cuponOk.value = false
  }
}

function finalizarCompra() {
  store.finalizarCompra()
  showModal.value = true
  emit('toast', { msg: '¡Pedido confirmado!', icon: '🎉' })
}
</script>

<style scoped>
.list-enter-active, .list-leave-active { transition: all 0.3s ease; }
.list-enter-from { opacity: 0; transform: translateX(-20px); }
.list-leave-to   { opacity: 0; transform: translateX(20px); }

.modal-enter-active, .modal-leave-active { transition: all 0.3s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.95); }
</style>
