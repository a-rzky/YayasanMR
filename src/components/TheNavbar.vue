<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-navy/98 backdrop-blur-xl shadow-lg shadow-navy/30 py-3'
        : 'bg-transparent py-5'
    ]"
  >
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">

      <!-- Logo -->
      <a href="#" class="flex items-center gap-3 group">
        <div class="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center
                    font-display font-bold text-navy text-sm shadow-gold-glow
                    group-hover:scale-105 transition-transform duration-200">
          MR
        </div>
        <div>
          <p class="text-white font-display font-semibold text-base leading-none">Magnet Rezeki</p>
          <p class="text-gold-light/70 text-[10px] font-body tracking-[0.12em] uppercase mt-0.5">Yayasan · Satu Sama Terhubung</p>
        </div>
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden lg:flex items-center gap-1">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="text-white/70 hover:text-white text-sm font-medium px-4 py-2
                 rounded-lg hover:bg-white/8 transition-all duration-150"
        >
          {{ link.label }}
        </a>
      </nav>

      <!-- CTA -->
      <a
        href="#program"
        class="hidden lg:inline-flex items-center gap-2 bg-gold-gradient text-navy
               font-semibold text-sm px-5 py-2.5 rounded-xl shadow-gold-glow
               hover:scale-[1.03] transition-all duration-200"
      >
        Ikuti Training
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
        </svg>
      </a>

      <!-- Mobile burger -->
      <button
        @click="menuOpen = !menuOpen"
        class="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="!menuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <Transition name="slide-down">
      <div v-if="menuOpen" class="lg:hidden bg-navy/98 backdrop-blur-xl border-t border-white/10 px-6 py-4">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          @click="menuOpen = false"
          class="flex items-center text-white/80 hover:text-white text-sm py-2.5
                 border-b border-white/8 last:border-0 transition"
        >
          {{ link.label }}
        </a>
        <a href="#program" @click="menuOpen = false" class="btn-gold w-full justify-center mt-4 text-sm">
          Ikuti Training
        </a>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled  = ref(false)
const menuOpen  = ref(false)

const navLinks = [
  { href: '#tentang',   label: 'Tentang' },
  { href: '#lembaga',   label: 'Lembaga' },
  { href: '#program',   label: 'Program' },
  { href: '#buku',      label: 'Buku' },
  { href: '#komunitas', label: 'Komunitas' },
  { href: '#korwil',    label: 'Korwil' },
]

const handleScroll = () => { scrolled.value = window.scrollY > 40 }
onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.slide-down-enter-active, .slide-down-leave-active {
  transition: all 0.25s ease;
}
.slide-down-enter-from, .slide-down-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
