<template>
  <section id="buku" class="py-28 px-6 bg-cream">
    <div class="max-w-7xl mx-auto">

      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
        <div class="reveal">
          <div class="section-tag">Koleksi Buku</div>
          <h2 class="section-title text-navy">
            Karya yang Mengubah<br/>
            <span class="text-transparent bg-clip-text bg-gold-gradient">Jutaan Kehidupan</span>
          </h2>
        </div>
      </div>

      <!-- Buku list -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal">
        <div
          v-for="(buku, i) in bukuList"
          :key="buku.title"
          class="group card-base card-hover flex flex-col p-7 relative overflow-hidden"
        >
          <!-- Number watermark -->
          <span class="absolute top-4 right-5 font-display font-bold text-5xl
                       text-gold/10 group-hover:text-gold/20 transition-colors duration-300 select-none">
            {{ String(i + 1).padStart(2, '0') }}
          </span>

          <!-- Color stripe -->
          <div class="h-1 w-10 rounded-full mb-5 transition-all duration-300
                      group-hover:w-14"
               :style="{ background: `linear-gradient(90deg, ${buku.color1}, ${buku.color2})` }">
          </div>

          <div class="text-2xl mb-3">{{ buku.icon }}</div>
          <h4 class="font-semibold text-navy text-base mb-2 leading-snug">{{ buku.title }}</h4>
          <p class="text-navy/50 text-sm leading-relaxed flex-1">{{ buku.desc }}</p>

          <div class="mt-5 pt-4 border-t border-navy/6 flex items-center gap-2">
            <span class="text-[11px] font-semibold text-navy/40 uppercase tracking-wider">
              {{ buku.by }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const bukuList = [
  {
    icon: '📘',
    title: 'Rahasia Magnet Rezeki',
    desc: 'Buku mega best seller — kisah spiritual Pak Nasrullah dalam menemukan cara menarik rezeki dengan cara Allah.',
    by: 'Nasrullah',
    color1: '#C9921A', color2: '#F0B429',
  },
  {
    icon: '📗',
    title: 'Kajian Magnet Rezeki',
    desc: 'Mendalami konsep rezeki yang sesungguhnya. Syukur adalah salah satu jalan utama menuju kehidupan yang bahagia.',
    by: 'Nasrullah',
    color1: '#16a34a', color2: '#4ade80',
  },
  {
    icon: '📔',
    title: 'Diary Garputala',
    desc: 'Mengupas konsep Garputala: bahwa Al-Qur\'an adalah jawaban dari setiap permasalahan dalam kehidupan kita.',
    by: 'Nasrullah',
    color1: '#7c3aed', color2: '#a78bfa',
  },
  {
    icon: '📙',
    title: 'Khoirur Rooziqiin',
    desc: 'Ditulis bersama tim CTMR. Diterbitkan Elex Media Komputindo, didistribusikan langsung oleh Koperasi Magnet Rezeki.',
    by: 'Nasrullah & Tim CTMR',
    color1: '#0B1F4A', color2: '#4a6ceb',
  },
  {
    icon: '📕',
    title: 'Quantum Miracle',
    desc: '7 langkah terjadinya keajaiban — ditulis oleh Ustadz Abuss, orang kedua Magnet Rezeki yang menginspirasi jutaan jiwa.',
    by: 'Ustadz Abuss',
    color1: '#dc2626', color2: '#f87171',
  },
  {
    icon: '📓',
    title: 'Diary Magnet Rezeki',
    desc: 'Tools coaching harian: menemukan ketenangan, mengelola emosi, membuka perisai rezeki — dan merasakan Allah itu dekat.',
    by: 'Nasrullah',
    color1: '#0891b2', color2: '#38bdf8',
  },
]
</script>
