<template>
  <section id="komunitas" class="py-28 px-6 bg-navy relative overflow-hidden">
    <div class="absolute inset-0 bg-hex-pattern opacity-50 pointer-events-none"></div>
    <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-64
                bg-gold/8 blur-[80px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto relative z-10">

      <div class="text-center mb-14 reveal">
        <div class="section-tag justify-center text-gold-light">
          <span class="block w-6 h-0.5 bg-gold-light rounded-full"></span>
          Komunitas
        </div>
        <h2 class="section-title text-white mt-2 mb-4">
          Bergabung dalam<br/>Gerakan Kebaikan
        </h2>
        <p class="text-white/55 max-w-xl mx-auto text-base leading-relaxed">
          Ada tempat untuk semua — baru mengenal, sudah mengamalkan,
          atau siap menjadi penggerak Ilmu MR.
        </p>
      </div>

      <!-- Journey path -->
      <div class="grid md:grid-cols-3 gap-5 relative reveal">
        <!-- Connecting line (desktop) -->
        <!-- <div class="hidden md:block absolute top-16 left-[33%] right-[33%] h-0.5
                    bg-gradient-to-r from-gold/40 via-gold to-gold/40 z-0"></div> -->

        <div
          v-for="(kom, i) in komunitasList"
          :key="kom.title"
          class="relative group bg-white/[0.06] border border-white/12 rounded-2xl p-8
                 hover:bg-white/[0.10] hover:border-gold/30 transition-all duration-300"
        >
          <!-- Step circle -->
          <div class="relative z-10 w-12 h-12 bg-gold-gradient rounded-xl flex items-center
                      justify-center font-bold text-navy text-lg mb-6 shadow-gold-glow
                      group-hover:scale-110 transition-transform duration-200">
            {{ i + 1 }}
          </div>

          <h4 class="font-semibold text-white text-base mb-3">{{ kom.title }}</h4>
          <p class="text-white/55 text-sm leading-relaxed mb-5">{{ kom.desc }}</p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2">
            <span v-for="tag in kom.tags" :key="tag"
                  class="text-[11px] bg-white/10 text-white/70 px-3 py-1 rounded-full font-medium">
              {{ tag }}
            </span>
          </div>
        </div>
      </div>

      <!-- MRPreneur & Sociopreneur streams -->
      <div class="grid md:grid-cols-2 gap-5 mt-10 reveal">
        <div
          v-for="stream in streams"
          :key="stream.title"
          class="bg-white/[0.04] border border-white/10 rounded-2xl p-7
                 hover:border-gold/25 transition-all duration-300"
        >
          <div class="text-2xl mb-4">{{ stream.icon }}</div>
          <h4 class="font-semibold text-gold-light text-base mb-2">{{ stream.title }}</h4>
          <p class="text-white/55 text-sm leading-relaxed mb-5">{{ stream.desc }}</p>
          <div class="flex flex-wrap gap-2">
            <span v-for="tag in stream.tags" :key="tag"
                  class="text-[11px] bg-gold/15 text-gold-light px-3 py-1.5 rounded-lg font-semibold tracking-wide">
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const komunitasList = [
  {
    title: 'Komunitas Pemerhati',
    desc: 'Sudah berinteraksi dengan Ilmu Magnet Rezeki — melalui media sosial atau pertemuan langsung — namun belum mengikuti training.',
    tags: ['Social Media', 'Konten MR', 'Pemula'],
  },
  {
    title: 'Komunitas Pengamal',
    desc: 'Telah mengikuti pendidikan atau pelatihan Magnet Rezeki secara offline maupun online dan aktif mengamalkan ilmunya.',
    tags: ['Alumni Training', 'Aktif Mengamal'],
  },
  {
    title: 'Komunitas Penggerak',
    desc: 'Diamanahkan sebagai CTMR, Wakil Resmi, SBMR, atau MRBA — aktif menyebarkan Ilmu MR ke seluruh Nusantara.',
    tags: ['CTMR', 'Wakil Resmi', 'SBMR', 'MRBA'],
  },
]

const streams = [
  {
    icon: '🚀',
    title: 'Komunitas MRPreneur',
    desc: 'Jalur bisnis untuk membangun kemandirian ekonomi berjama\'ah. Dimulai dari MRBA, berkembang ke SBMR, lalu menjadi Wakil Resmi.',
    tags: ['MRBA', 'SBMR', 'Wakil Resmi (WR)'],
  },
  {
    icon: '🌍',
    title: 'Komunitas MR Sociopreneur',
    desc: 'Jalur sosial untuk menggerakkan kepedulian dan wakaf. Dari Pejuang MR Box hingga Pejuang Wakaf Magnet Rezeki.',
    tags: ['PMB', 'MR Box', 'PWMR (Wakaf)'],
  },
]
</script>
