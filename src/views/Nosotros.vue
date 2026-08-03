<template>
  <div>

    <!-- HERO -->
    <section class="relative bg-zinc-950 pt-20 pb-32 overflow-hidden">
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-0 right-0 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl"></div>
      </div>
      <div class="max-w-4xl mx-auto px-4 text-center relative z-10">
        <span class="inline-block px-3 py-1 bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-semibold rounded-full mb-6 tracking-widest uppercase">Desde 2010 en Oruro</span>
        <h1 class="font-display text-6xl lg:text-7xl tracking-wider mb-6">NUESTRA<br/><span class="text-stroke">HISTORIA</span></h1>
        <p class="text-zinc-400 text-lg leading-relaxed max-w-2xl mx-auto">
          SneakerHub nació en el corazón de Oruro con una misión clara: llevar los mejores sneakers del mundo a Bolivia, sin intermediarios y con la garantía que mereces.
        </p>
      </div>
    </section>

    <!-- VALORES -->
    <section class="max-w-7xl mx-auto px-4 py-20">
      <div class="grid md:grid-cols-3 gap-6">
        <div v-for="v in valores" :key="v.titulo"
          class="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-brand-500/30 transition-all">
          <div class="text-3xl mb-4">{{ v.emoji }}</div>
          <h3 class="font-display text-2xl tracking-wide mb-3">{{ v.titulo }}</h3>
          <p class="text-zinc-400 text-sm leading-relaxed">{{ v.desc }}</p>
        </div>
      </div>
    </section>

    <!-- TIMELINE -->
    <section class="bg-zinc-900/40 py-20">
      <div class="max-w-3xl mx-auto px-4">
        <h2 class="font-display text-5xl tracking-wider text-center mb-16">NUESTRO CAMINO</h2>
        <div class="relative">
          <div class="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500 via-brand-500/40 to-transparent"></div>
          <div v-for="(ev, i) in timeline" :key="i" class="flex gap-8 mb-10 group">
            <div class="relative flex-shrink-0">
              <div class="w-8 h-8 gradient-brand rounded-full flex items-center justify-center text-xs font-bold shadow-lg shadow-brand-500/30 relative z-10">
                {{ i + 1 }}
              </div>
            </div>
            <div class="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex-1 group-hover:border-brand-500/30 transition">
              <div class="text-brand-500 text-xs font-bold mb-1 uppercase tracking-widest">{{ ev.año }}</div>
              <h4 class="font-semibold mb-1">{{ ev.titulo }}</h4>
              <p class="text-zinc-400 text-sm leading-relaxed">{{ ev.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- EQUIPO -->
    <section class="max-w-7xl mx-auto px-4 py-20">
      <div class="text-center mb-12">
        <p class="text-brand-500 text-sm font-semibold uppercase tracking-widest mb-2">Las personas detrás</p>
        <h2 class="font-display text-5xl tracking-wide">NUESTRO EQUIPO</h2>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="m in equipo" :key="m.nombre"
          class="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center card-hover">
          <div class="w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center text-3xl font-display text-2xl"
            :style="{ background: m.color }">
            {{ m.iniciales }}
          </div>
          <h4 class="font-semibold mb-1">{{ m.nombre }}</h4>
          <div class="text-xs text-brand-500 font-medium mb-2">{{ m.cargo }}</div>
          <p class="text-xs text-zinc-500 leading-relaxed">{{ m.bio }}</p>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section class="bg-gradient-to-br from-brand-600 to-brand-900 mx-4 mb-20 rounded-3xl p-12 lg:p-16">
      <h2 class="font-display text-4xl tracking-wider text-center mb-12">EN NÚMEROS</h2>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        <div v-for="s in numeros" :key="s.label">
          <div class="font-display text-5xl mb-2">{{ s.num }}</div>
          <div class="text-white/60 text-sm uppercase tracking-wider">{{ s.label }}</div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
const valores = [
  { emoji: '🏆', titulo: 'CALIDAD',    desc: 'Solo trabajamos con distribuidores oficiales. Cada par viene con garantía del fabricante y certificado de autenticidad.' },
  { emoji: '🚀', titulo: 'VELOCIDAD',  desc: 'Entrega en 24h en Oruro y 48–72h al resto de Bolivia. Tu pedido sale el mismo día si compras antes de las 2pm.' },
  { emoji: '💚', titulo: 'CONFIANZA',  desc: 'Más de 3,000 clientes satisfechos nos respaldan. Si no estás conforme, te devolvemos el dinero sin preguntas.' },
]

const timeline = [
  { año: '2010', titulo: 'El inicio',         desc: 'Marco Chávez abre el primer local de 20m² en el Mercado Campero de Oruro con solo 15 pares de tenis.' },
  { año: '2014', titulo: 'Primera expansión', desc: 'Abrimos nuestra tienda física en Av. 6 de Agosto. Comenzamos a importar directamente de distribuidores de Chile y Perú.' },
  { año: '2018', titulo: 'Tienda en línea',   desc: 'Lanzamos nuestro primer sitio web. Las ventas online superaron a las físicas en el primer año.' },
  { año: '2021', titulo: 'Cobertura nacional',desc: 'Alcanzamos las 9 capitales de departamento de Bolivia con entregas puerta a puerta.' },
  { año: '2024', titulo: 'SneakerHub 2.0',    desc: 'Nueva plataforma, catálogo ampliado a 200+ modelos y programa de fidelidad para clientes frecuentes.' },
]

const equipo = [
  { iniciales: 'MC', nombre: 'Jhon Garvizu',   cargo: 'Fundador & CEO',       bio: '14 años construyendo la cultura sneaker en Oruro.',          color: 'linear-gradient(135deg,#f97316,#ea580c)' },
  { iniciales: 'LT', nombre: 'Andres Huayta',   cargo: 'Director de Compras', bio: 'Experto en tendencias globales y relaciones con marcas.',    color: 'linear-gradient(135deg,#3b82f6,#1d4ed8)' },
  { iniciales: 'RA', nombre: 'Rodrigo Apaza',  cargo: 'Atención al Cliente',  bio: 'Garantiza que cada cliente quede 100% satisfecho.',          color: 'linear-gradient(135deg,#22c55e,#15803d)' },
  { iniciales: 'NM', nombre: 'Nataly Mamani',  cargo: 'Marketing Digital',    bio: 'Crea la identidad visual y lleva la voz de SneakerHub.',     color: 'linear-gradient(135deg,#a855f7,#7e22ce)' },
]

const numeros = [
  { num: '14+', label: 'Años de experiencia' },
  { num: '3K+', label: 'Clientes felices' },
  { num: '200+', label: 'Modelos disponibles' },
  { num: '8',   label: 'Marcas oficiales' },
]
</script>
