<template>
  <section id="program" class="py-28 px-6" style="background:#F0EDE6;">
    <div class="max-w-7xl mx-auto">

      <div class="text-center mb-14 reveal">
        <div class="section-tag justify-center">Program Pendidikan</div>
        <h2 class="section-title text-navy mt-2 mb-4">
          Belajar, Amal &<br/>
          <span class="text-transparent bg-clip-text bg-gold-gradient">Berkembang Bersama</span>
        </h2>
        <p class="text-navy/55 max-w-xl mx-auto text-base leading-relaxed">
          Program bertahap dari kajian gratis hingga kaderisasi CTMR nasional.
          Ada jalan untuk semua — offline maupun online.
        </p>
      </div>

      <!-- Programs -->
      <div class="grid md:grid-cols-2 xl:grid-cols-3 gap-5 reveal">
        <div
          v-for="(prog, i) in programs"
          :key="prog.title"
          :class="[
            'group relative bg-white rounded-2xl border border-navy/[0.07] p-7',
            'hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300',
            i === 0 ? 'md:col-span-2 xl:col-span-1' : ''
          ]"
        >
          <!-- Icon + badge -->
          <div class="flex items-start justify-between mb-5">
            <div class="w-14 h-14 bg-navy rounded-xl flex items-center justify-center
                        text-2xl group-hover:scale-105 transition-transform duration-200">
              {{ prog.icon }}
            </div>
            <span class="inline-flex items-center text-[11px] font-semibold tracking-wider
                         uppercase bg-gold/10 text-gold px-3 py-1 rounded-full">
              {{ prog.badge }}
            </span>
          </div>

          <h4 class="font-semibold text-navy text-base mb-2">{{ prog.title }}</h4>
          <p class="text-navy/55 text-sm leading-relaxed mb-5">{{ prog.desc }}</p>

          <!-- Meta -->
          <div class="flex items-center gap-4 pt-4 border-t border-navy/6">
            <div class="flex items-center gap-1.5 text-navy/45 text-xs">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              {{ prog.duration }}
            </div>
            <div class="flex items-center gap-1.5 text-navy/45 text-xs">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
              </svg>
              {{ prog.mode }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const programs = [
  {
    icon: '📿',
    title: 'Kajian Magnet Rezeki',
    desc: 'Pendidikan melalui metode dakwah kepada majelis, komunitas, dan kelompok. Ringan, mencerahkan, dan tanpa biaya.',
    badge: 'Gratis',
    duration: '2 Jam',
    mode: 'Offline & Online',
  },
  {
    icon: '🎤',
    title: 'Seminar Magnet Rezeki',
    desc: 'Pendidikan semi-intensif melalui metode seminar hybrid. Membuka wawasan tentang konsep rezeki yang sesungguhnya.',
    badge: 'Hybrid',
    duration: '2–4 Jam',
    mode: 'Offline & Online',
  },
  {
    icon: '⚡',
    title: 'Training Magnet Rezeki',
    desc: 'Pelatihan intensif penuh praktek. Energinya besar, efeknya dahsyat — dipimpin langsung Ustadz Nasrullah.',
    badge: 'Intensif',
    duration: '7–8 Jam',
    mode: 'Offline & Online',
  },
  {
    icon: '🏕️',
    title: 'Camp Magnet Rezeki',
    desc: 'Pengalaman transformasi total. Pendidikan paling lengkap dalam mengamalkan seluruh Ilmu Magnet Rezeki.',
    badge: 'Premium',
    duration: '3 Hari 2 Malam',
    mode: 'Offline',
  },
  {
    icon: '🏅',
    title: 'TFT — Training For Trainer',
    desc: 'Program kaderisasi untuk mencetak CTMR yang tersertifikasi dan siap menyebarkan Ilmu MR ke seluruh Nusantara.',
    badge: 'Sertifikasi',
    duration: '3 Hari 2 Malam',
    mode: 'Offline',
  },
  {
    icon: '💼',
    title: 'MRBA — MR Business Academy',
    desc: 'Pendidikan bisnis ala Magnet Rezeki khusus untuk CTMR setiap hari. Gratis — karena bisnis yang berkah adalah ibadah.',
    badge: 'Gratis · CTMR',
    duration: 'Harian',
    mode: 'Online',
  },
]
</script>
