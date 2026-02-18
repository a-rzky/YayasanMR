<template>
  <section class=" relative min-h-screen flex flex-col items-center justify-center
                  bg-navy overflow-hidden pt-24 pb-16 px-6">
    
    <!-- backgroung image layer -->
     <div class="absolute inset-0 bg-[url('/images/FILE0117.webp')] bg-cover opacity-10">
     </div>

    <!-- Background layers
    <div class="absolute inset-0 bg-hex-pattern opacity-100 pointer-events-none"></div>
    <div class="absolute inset-0 bg-mesh-pattern pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 right-0 h-80
                bg-gradient-to-t from-[#060e24]/60 to-transparent pointer-events-none"></div> -->

    <!-- Floating orbs -->
    <div class="absolute top-1/4 left-[8%] w-72 h-72 rounded-full
                bg-gold/10 blur-[80px] animate-float pointer-events-none"></div>
    <div class="absolute bottom-1/4 right-[8%] w-96 h-96 rounded-full
                bg-blue-500/5 blur-[100px] animate-float pointer-events-none"
         style="animation-delay:-3s"></div>

    <!-- Content -->
    <div class="relative z-10 max-w-5xl mx-auto text-center">

      <!-- Badge -->
      <!-- <div class="inline-flex items-center gap-2.5 bg-gold/10 border border-gold/30
                  text-gold-light px-4 py-1.5 rounded-full text-xs font-semibold
                  tracking-[0.12em] uppercase mb-8 animate-fade-up"> -->
        <!-- <span class="w-1.5 h-1.5 rounded-full bg-gold-light animate-pulse"></span> -->
        <!-- Sejak 2015 · Menyebarkan Ilmu <br>Magnet Rezeki
      </div> -->

      <!-- Title -->
      <h1 class="font-display font-bold text-white leading-[1.08] mb-6
                 text-5xl sm:text-6xl md:text-7xl animate-fade-up"
          style="animation-delay:0.1s">
        Membangun
        <span class="relative inline-block">
          <span>
            Nusantara
          </span>
        </span>
        <br/>yang Ajaib
      </h1>

      <!-- Sub -->
      <p class="text-white/65 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed
                animate-fade-up" style="animation-delay:0.2s">
        Ekosistem pendidikan, sosial, dan bisnis berjama'ah yang mencetak jutaan
        pengamal Ilmu Magnet Rezeki — untuk Indonesia bermartabat, sejahtera, dan bahagia.
      </p>

      <!-- Motto chips -->
      <div class="flex items-center justify-center gap-3 mt-7 flex-wrap animate-fade-up"
           style="animation-delay:0.3s">
        <span v-for="m in motto" :key="m"
              class="flex items-center gap-1.5 bg-white/8 border border-white/12
                     text-white/80 text-xs font-medium px-4 py-1.5 rounded-full">
          <span class="text-gold-light text-[10px]">✦</span> {{ m }}
        </span>
      </div>

      <!-- CTAs -->
      <div class="flex flex-wrap items-center justify-center gap-4 mt-10
                  animate-fade-up" style="animation-delay:0.4s">
        <a href="#program" class="btn-gold text-sm shadow-gold-glow">
          Mulai Training
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </a>
        <a href="#tentang" class="btn-ghost-light text-sm">
          Kenali Kami
        </a>
      </div>

      <!-- hero image
       <div class="py-10">
        <img src="/public/images/FILE0117.webp" alt="imej" >

       </div> -->

      <!-- Stats bar -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 rounded-2xl
                  overflow-hidden mt-16 animate-fade-up border border-white/10"
           style="animation-delay:0.5s">
        <div v-for="stat in stats" :key="stat.label"
             class="flex flex-col items-center py-5 px-4 bg-white/[0.04]
                    hover:bg-white/[0.08] transition-colors duration-200">
          <span class="font-display font-bold text-gold-light text-2xl md:text-3xl">{{ stat.value }}</span>
          <span class="text-white/55 text-xs mt-1 text-center">{{ stat.label }}</span>
        </div>
      </div>
    </div>

    <!-- Scroll indicator
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center
                gap-2 text-white/30 animate-bounce">
      <span class="text-[10px] tracking-widest uppercase">Scroll</span>
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
      </svg>
    </div> -->
  </section>
</template>

<script setup>
const motto = ['Satu', 'Sama', 'Terhubung']

const stats = [
  { value: '6+',    label: 'Tahun Berkiprah' },
  { value: '22+',   label: 'Korwil Indonesia & Malaysia' },
  { value: '2 Juta', label: 'Target Pengamal 2025' },
  { value: '10+',   label: 'Lembaga & Perusahaan' },
]
</script>

<style scoped>
@keyframes shimmer {
  0%   { background-position: 0% center }
  100% { background-position: 200% center }
}
</style>
