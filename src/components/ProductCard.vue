<template>
  <div class="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden card-hover group">

    <!-- Badge -->
    <div class="relative bg-zinc-800 p-4 flex items-center justify-center h-48 overflow-hidden">
      <span v-if="producto.badge"
        class="absolute top-3 left-3 z-10 text-xs font-bold px-2 py-1 rounded-lg"
        :class="badgeClass">
        {{ producto.badge }}
      </span>
      <span class="absolute top-3 right-3 z-10 text-xs bg-zinc-900/80 text-zinc-400 px-2 py-1 rounded-lg">
        {{ producto.categoria }}
      </span>
      <img
        :src="producto.imagen"
        :alt="producto.nombre"
        class="h-36 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
        @error="onImgError"
      />
    </div>

    <!-- Info -->
    <div class="p-4">
      <div class="text-xs text-zinc-500 mb-1 font-medium uppercase tracking-wider">{{ producto.marca }}</div>
      <h3 class="font-semibold text-sm mb-1 leading-snug">{{ producto.nombre }}</h3>

      <div class="flex items-center gap-1 text-xs text-zinc-500 mb-3">
        <i class="fas fa-star text-amber-400 text-[10px]"></i>
        <span>{{ producto.rating }}</span>
        <span class="text-zinc-700">·</span>
        <span>{{ producto.vendidos }} vendidos</span>
      </div>

      <div class="flex items-center justify-between">
        <div>
          <div class="font-display text-2xl text-brand-500">{{ producto.precio }} Bs</div>
          <div class="text-xs mt-0.5" :class="producto.stock <= 5 ? 'text-red-400' : 'text-zinc-500'">
            {{ producto.stock <= 5 ? `¡Solo ${producto.stock} en stock!` : `Stock: ${producto.stock}` }}
          </div>
        </div>
        <button
          @click="$emit('agregar', producto)"
          :disabled="producto.stock === 0"
          class="w-10 h-10 gradient-brand rounded-xl flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-transform disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-brand-500/20"
        >
          <i class="fas fa-plus text-sm"></i>
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ producto: Object })
defineEmits(['agregar'])

const badgeClass = computed(() => {
  const map = {
    'Más Vendido': 'bg-amber-500 text-zinc-900',
    'Nuevo':       'bg-blue-500 text-white',
    'Oferta':      'bg-red-500 text-white',
    'Clásico':     'bg-zinc-600 text-white',
    'Premium':     'bg-purple-500 text-white',
  }
  return map[props.producto.badge] || 'bg-brand-500 text-white'
})

function onImgError(e) {
  e.target.src = 'https://placehold.co/200x200/1f1f1f/f97316?text=TENIS'
}
</script>
