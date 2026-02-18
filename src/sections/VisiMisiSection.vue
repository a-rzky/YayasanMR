<template>
  <section id="visi" class="py-28 px-6 bg-navy relative overflow-hidden">
    <!-- <div class="absolute inset-0 bg-hex-pattern pointer-events-none opacity-60"></div> -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-80
                bg-gold/8 blur-[100px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto relative z-10">

      <!-- Header -->
      <div class="text-center mb-16 reveal">
        <div class="section-tag justify-center" style="--tw-text-opacity:1;color:#F0B429;">
          <span class="block w-6 h-0.5 bg-gold-light rounded-full"></span>
          Visi & Misi
        </div>
        <h2 class="section-title text-white mt-2 mb-4">Arah Langkah Kami</h2>
        <p class="text-white/55 max-w-xl mx-auto text-base leading-relaxed">
          Setiap program, setiap lembaga, setiap dakwah — semuanya bermuara pada satu cita-cita besar.
        </p>
      </div>

      <!-- Visi card -->
      <div class="reveal mb-10">
        <div class="relative bg-gradient-to-br from-gold/20 to-gold/5
                    border border-gold/25 rounded-3xl p-10 md:p-14 text-center overflow-hidden">
          <div class="absolute inset-0 bg-mesh-pattern pointer-events-none"></div>
          <div class="relative z-10">
            <span class="inline-flex items-center gap-2 text-gold-light text-xs font-semibold
                         tracking-[0.15em] uppercase bg-gold/15 px-4 py-1.5 rounded-full mb-6">
              ✦ Visi Utama
            </span>
            <h3 class="font-display text-3xl md:text-5xl font-bold text-gold-light mb-4 leading-tight">
              "Membangun Nusantara Ajaib"
            </h3>
            <p class="text-white/65 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Membangun Indonesia Bermartabat, Sejahtera & Bahagia melalui
              2 Juta Pengamal Ilmu Magnet Rezeki di tahun 2025.
            </p>
          </div>
        </div>
      </div>

      <!-- Misi cards -->
      <div class="grid md:grid-cols-3 gap-5 reveal">
        <div
          v-for="(misi, i) in misiList"
          :key="misi.title"
          class="group relative bg-white/[0.05] border border-white/10 rounded-2xl p-8
                 hover:bg-white/[0.09] hover:border-gold/30 transition-all duration-300"
        >
          <div class="font-display text-5xl font-bold text-gold/20 mb-5 group-hover:text-gold/35
                      transition-colors duration-300">
            0{{ i + 1 }}
          </div>
          <h4 class="text-gold-light font-semibold text-base mb-3">{{ misi.title }}</h4>
          <p class="text-white/55 text-sm leading-relaxed">{{ misi.desc }}</p>
          <div class="mt-6 text-2xl">{{ misi.icon }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const misiList = [
  {
    icon: '🏛️',
    title: 'Indonesia Bermartabat',
    desc: 'Membangun bangsa melalui dakwah dan pendidikan Ilmu Magnet Rezeki yang menjunjung nilai-nilai Islam yang mulia dan luhur.',
  },
  {
    icon: '🌾',
    title: 'Indonesia Sejahtera',
    desc: 'Memberdayakan ekonomi umat secara berjama\'ah melalui Koperasi Magnet Rezeki dan ekosistem bisnis yang berkah.',
  },
  {
    icon: '❤️',
    title: 'Indonesia Bahagia',
    desc: 'Membina keluarga-keluarga bahagia dan menghidupkan kegiatan sosial dalam mengamalkan Ilmu Magnet Rezeki.',
  },
]
</script>
