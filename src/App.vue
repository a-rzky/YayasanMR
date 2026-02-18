<template>
  <div class="min-h-screen">
    <TheNavbar />
    <main>
      <HeroSection />
      <AboutSection />
      <VisiMisiSection />
      <LembagaSection />
      <ProgramSection />
      <BukuSection />
      <KomunitasSection />
      <KorwilSection />
      <CtaSection />
    </main>
    <TheFooter />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import TheNavbar      from '@/components/TheNavbar.vue'
import TheFooter      from '@/components/TheFooter.vue'
import HeroSection    from '@/sections/HeroSection.vue'
import AboutSection   from '@/sections/AboutSection.vue'
import VisiMisiSection from '@/sections/VisiMisiSection.vue'
import LembagaSection from '@/sections/LembagaSection.vue'
import ProgramSection from '@/sections/ProgramSection.vue'
import BukuSection    from '@/sections/BukuSection.vue'
import KomunitasSection from '@/sections/KomunitasSection.vue'
import KorwilSection  from '@/sections/KorwilSection.vue'
import CtaSection     from '@/sections/CtaSection.vue'

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible')
          }, i * 60)
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  )

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
})
</script>
