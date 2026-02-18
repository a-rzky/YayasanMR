<template>
  <section id="tentang" class="py-28 px-6 bg-cream overflow-hidden">
    <div class="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

      <!-- Left: visual card stack -->
      <div class="relative reveal">
        <!-- Main dark card -->
        <div class="relative bg-navy rounded-3xl p-10 overflow-hidden">
          <!-- decorative circle -->
          <div class="absolute -top-12 -right-12 w-52 h-52 rounded-full
                      bg-gold/15 blur-2xl pointer-events-none"></div>
          <div class="absolute -bottom-8 -left-8 w-40 h-40 rounded-full
                      bg-blue-400/10 blur-2xl pointer-events-none"></div>

          <div class="relative z-10">
            <div class="inline-flex items-center gap-2 bg-gold/15 text-gold-light
                        text-xs font-semibold tracking-widest uppercase px-3 py-1.5
                        rounded-full mb-6">
              Didirikan 2015
            </div>
            <blockquote class="font-display text-2xl font-semibold text-white leading-snug mb-5">
              "Menarik Rezeki Dengan
              <span class="text-gold-light">Cara Allah</span> —
              Itulah Ilmu Magnet Rezeki"
            </blockquote>
            <p class="text-white/60 text-sm leading-relaxed">
              Dimulai dari sebuah buku mega best seller oleh Ustadz Nasrullah,
              gerakan ini tumbuh menjadi ekosistem lengkap pendidikan, sosial,
              dan bisnis yang kini menjangkau seluruh Nusantara dan Malaysia.
            </p>

            <!-- mini stats -->
            <div class="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
              <!-- <div v-for="s in miniStats" :key="s.label" class="text-center">
                <div class="font-display text-gold-light font-bold text-xl">{{ s.value }}</div>
                <div class="text-white/45 text-[11px] mt-0.5">{{ s.label }}</div>
              </div> -->
            </div>
          </div>
        </div>

        <!-- Floating card -->
        <!-- <div class="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-card-hover p-5
                    flex items-center gap-4 w-56">
          <div class="w-12 h-12 bg-gold-gradient rounded-xl flex items-center justify-center
                      text-xl flex-shrink-0">📖</div>
          <div>
            <div class="font-display font-bold text-navy text-xl leading-none">6 Buku</div>
            <div class="text-navy/50 text-xs mt-1">Karya Bestseller</div>
          </div>
        </div> -->
      </div>

      <!-- Right: content -->
      <div class="reveal" style="transition-delay:0.15s">
        <div class="section-tag">Tentang Kami</div>
        <h2 class="section-title text-navy mb-5">
          Satu Visi,<br/>Satu Gerak,<br/>
          <span class="text-transparent bg-clip-text bg-gold-gradient">Satu Tujuan</span>
        </h2>
        <p class="text-navy/60 text-base leading-relaxed mb-8">
          Kami percaya keajaiban rezeki dapat dirasakan semua orang. Ilmu Magnet Rezeki
          terus kami dakwahkan, sebarkan, dan amalkan — karena kita semua terhubung
          dalam tujuan yang sama.
        </p>

        <div class="flex flex-col gap-4">
          <div
            v-for="pillar in pillars"
            :key="pillar.title"
            class="flex gap-4 items-start card-base card-hover p-5"
          >
            <div class="w-11 h-11 rounded-xl bg-gold/10 flex items-center justify-center
                        text-xl flex-shrink-0">
              {{ pillar.icon }}
            </div>
            <div>
              <h4 class="font-semibold text-navy text-[15px]">{{ pillar.title }}</h4>
              <p class="text-navy/55 text-sm mt-1 leading-relaxed">{{ pillar.desc }}</p>
            </div>
          </div>
        </div>

        <a href="#lembaga" class="btn-ghost-dark mt-8 inline-flex text-sm">
          Lihat Ekosistem Kami
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
const miniStats = [
  { value: '6+', label: 'Tahun' },
  { value: '22+', label: 'Korwil' },
  { value: '10+', label: 'Lembaga' },
]

const pillars = [
  {
    icon: '🕌',
    title: 'Satu Tujuan — Allah SWT',
    desc: 'Segala gerak langkah berlandaskan keimanan, dengan teladan Rasulullah SAW dan pedoman Al-Qur\'an.',
  },
  {
    icon: '🤝',
    title: 'Sama & Setara',
    desc: 'Kita manusia yang sama — sama fikir, sama rasa, sama tujuan. Tidak ada perbedaan yang memisahkan.',
  },
  {
    icon: '🌐',
    title: 'Selalu Terhubung',
    desc: 'Di alam nyata maupun quantum, kita senantiasa terhubung. Apa yang kita lakukan adalah memperlakukan diri sendiri.',
  },
]
</script>
