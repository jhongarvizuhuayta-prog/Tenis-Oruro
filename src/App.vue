<template>
  <div class="min-h-screen bg-zinc-950 text-white font-sans">

    <!-- NAVBAR -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur border-b border-zinc-800">
      <div class="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">

        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2 group">
          <div class="w-9 h-9 gradient-brand rounded-lg flex items-center justify-center text-white font-display text-xl">S</div>
          <span class="font-display text-2xl tracking-widest">SNEAKERHUB</span>
        </RouterLink>

        <!-- Links desktop -->
        <ul class="hidden md:flex items-center gap-1">
          <li v-for="link in links" :key="link.to">
            <RouterLink
              :to="link.to"
              class="px-4 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all"
              active-class="text-white bg-zinc-800"
            >{{ link.label }}</RouterLink>
          </li>
        </ul>

        <!-- Carrito btn -->
        <div class="flex items-center gap-3">
          <RouterLink to="/carrito" class="relative p-2 rounded-lg hover:bg-zinc-800 transition">
            <i class="fas fa-shopping-bag text-lg"></i>
            <span v-if="store.totalItems > 0"
              class="absolute -top-1 -right-1 bg-brand-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {{ store.totalItems > 9 ? '9+' : store.totalItems }}
            </span>
          </RouterLink>
          <!-- Admin pill -->
          <RouterLink to="/admin"
            class="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-full text-xs font-semibold text-zinc-400 transition">
            <i class="fas fa-chart-pie text-brand-500"></i> Admin
          </RouterLink>
          <!-- Mobile menu btn -->
          <button @click="menuOpen = !menuOpen" class="md:hidden p-2 rounded-lg hover:bg-zinc-800 transition">
            <i :class="menuOpen ? 'fas fa-times' : 'fas fa-bars'" class="text-lg"></i>
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      <Transition name="slide">
        <div v-if="menuOpen" class="md:hidden bg-zinc-900 border-t border-zinc-800 px-4 py-3 space-y-1">
          <RouterLink v-for="link in [...links, { to: '/admin', label: '⚡ Admin' }]" :key="link.to"
            :to="link.to"
            @click="menuOpen = false"
            class="block px-4 py-2 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
            active-class="text-white bg-zinc-800">
            {{ link.label }}
          </RouterLink>
        </div>
      </Transition>
    </nav>

    <!-- TOAST GLOBAL -->
    <Transition name="toast">
      <div v-if="toast.visible"
        class="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-zinc-900 border border-zinc-700 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-sm font-medium">
        <span class="text-brand-500 text-base">{{ toast.icon }}</span>
        {{ toast.msg }}
      </div>
    </Transition>

    <!-- MAIN CONTENT -->
    <main class="pt-16">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" @toast="showToast" />
        </Transition>
      </RouterView>
    </main>

    <!-- FOOTER -->
    <footer class="bg-zinc-900 border-t border-zinc-800 mt-20">
      <div class="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div class="flex items-center gap-2 mb-3">
            <div class="w-8 h-8 gradient-brand rounded-lg flex items-center justify-center font-display text-lg">S</div>
            <span class="font-display text-xl tracking-widest">SNEAKERHUB</span>
          </div>
          <p class="text-zinc-500 text-sm leading-relaxed">La tienda de tenis más completa de Oruro, Bolivia. Estilo y comodidad al mejor precio.</p>
        </div>
        <div>
          <h4 class="font-semibold mb-3 text-zinc-300">Navegación</h4>
          <ul class="space-y-2 text-sm text-zinc-500">
            <li v-for="link in links" :key="link.to">
              <RouterLink :to="link.to" class="hover:text-brand-500 transition">{{ link.label }}</RouterLink>
            </li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold mb-3 text-zinc-300">Contacto</h4>
          <ul class="space-y-2 text-sm text-zinc-500">
            <li><i class="fas fa-map-marker-alt text-brand-500 mr-2"></i>Av. 6 de Agosto #2341, Oruro</li>
            <li><i class="fab fa-whatsapp text-brand-500 mr-2"></i>+591 74149156</li>
            <li><i class="fas fa-envelope text-brand-500 mr-2"></i>hola@sneakerhub.bo</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-zinc-800 py-4 text-center text-xs text-zinc-600">
        © 2026 SneakerHub Oruro — Todos los derechos reservados
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useMainStore } from './stores/store'

const store = useMainStore()
const menuOpen = ref(false)

const links = [
  { to: '/',          label: 'Inicio'   },
  { to: '/nosotros',  label: 'Nosotros' },
  { to: '/catalogo',  label: 'Catálogo' },
  { to: '/carrito',   label: 'Carrito'  },
]

// Toast global
const toast = reactive({ visible: false, msg: '', icon: '✓' })
let toastTimer
function showToast({ msg, icon = '✓' }) {
  toast.msg = msg; toast.icon = icon; toast.visible = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.visible = false }, 3000)
}
</script>

<style scoped>
.slide-enter-active, .slide-leave-active { transition: all 0.2s ease; }
.slide-enter-from, .slide-leave-to { opacity: 0; transform: translateY(-10px); }

.page-enter-active, .page-leave-active { transition: opacity 0.2s ease; }
.page-enter-from, .page-leave-to { opacity: 0; }

.toast-enter-active, .toast-leave-active { transition: all 0.3s ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translate(-50%, 20px); }
</style>
