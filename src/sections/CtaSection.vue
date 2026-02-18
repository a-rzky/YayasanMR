<template>
  <section id="cta" class="py-32 px-6 relative overflow-hidden bg-navy">
    <div class="absolute inset-0 bg-hex-pattern pointer-events-none opacity-70"></div>
    <!-- Gold glow center -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                w-[700px] h-[400px] bg-gold/15 blur-[120px] pointer-events-none rounded-full"></div>

    <div class="max-w-4xl mx-auto text-center relative z-10 reveal">

      <div class="inline-flex items-center gap-2 bg-gold/15 border border-gold/30
                  text-gold-light text-xs font-semibold tracking-[0.12em] uppercase
                  px-4 py-1.5 rounded-full mb-8">
        <span class="w-1.5 h-1.5 rounded-full bg-gold-light animate-pulse"></span>
        Bergabung Sekarang
      </div>

      <h2 class="font-display font-bold text-white text-4xl md:text-6xl
                 leading-[1.1] mb-6">
        Siap Merasakan<br/>
        <span >
          Keajaiban Rezeki?
        </span>
      </h2>

      <p class="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
        Bergabunglah bersama ratusan ribu pengamal dari seluruh Nusantara.
        Satu langkah menuju rezeki berkah dan kehidupan yang bahagia.
      </p>

      <div class="flex flex-wrap items-center justify-center gap-4">
        <a href="#program" class="btn-gold px-10 py-4 text-base shadow-gold-glow">
          Ikuti Training Pertamamu
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </a>
        <a href="#komunitas" class="btn-ghost-light px-10 py-4 text-base">
          Lihat Komunitas
        </a>
      </div>

      <!-- Social proof -->
      <div class="flex flex-wrap items-center justify-center gap-6 mt-14 pt-10
                  border-t border-white/10">
        <a
          v-for="social in socials"
          :key="social.label"
          :href="social.href"
          class="flex items-center gap-2.5 text-white/50 hover:text-white/80
                 transition-colors duration-200 text-sm"
        >
          <span class="text-lg">{{ social.icon }}</span>
          {{ social.label }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
const socials = [
  { icon: '▶️', label: 'Magnet Rezeki TV', href: '#' },
  { icon: '💬', label: 'Magnet Rezeki Official', href: '#' },
  { icon: '📸', label: '@magnetrezekicenter', href: '#' },
  { icon: '✈️', label: 'rahasiamagnetrezeki', href: '#' },
]
</script>

<style scoped>
@keyframes shimmer {
  0%   { background-position: 0% center }
  100% { background-position: 200% center }
}
</style>
