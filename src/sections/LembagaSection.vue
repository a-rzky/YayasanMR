<template>
  <section id="lembaga" class="py-28 px-6 bg-cream">
    <div class="max-w-7xl mx-auto">

      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
        <div class="reveal">
          <div class="section-tag">Ekosistem</div>
          <h2 class="section-title text-navy">
            Lembaga &<br/>
            <span class="text-transparent bg-clip-text bg-gold-gradient">Perusahaan</span>
          </h2>
        </div>
        <p class="text-navy/55 text-sm leading-relaxed max-w-xs reveal" style="transition-delay:0.1s">
          Dari pendidikan hingga bisnis, dari sosial hingga spiritual —
          satu ekosistem yang saling mendukung dan menguatkan.
        </p>
      </div>

      <!-- Category tabs -->
      <div class="flex flex-wrap gap-2 mb-10 reveal">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="activeCategory = cat"
          :class="[
            'px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200',
            activeCategory === cat
              ? 'bg-navy text-white shadow-card'
              : 'bg-white text-navy/60 border border-navy/10 hover:border-navy/25 hover:text-navy'
          ]"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal">
        <TransitionGroup name="card-fade">
          <div
            v-for="item in filteredLembaga"
            :key="item.name"
            class="card-base card-hover group p-6 cursor-default"
          >
            <!-- Top bar accent -->
            <div class="h-1 w-10 rounded-full bg-gold-gradient mb-5
                        group-hover:w-16 transition-all duration-300"></div>
            <div class="text-3xl mb-4">{{ item.icon }}</div>
            <h4 class="font-semibold text-navy text-sm mb-2 leading-snug">{{ item.name }}</h4>
            <p class="text-navy/50 text-xs leading-relaxed">{{ item.tagline }}</p>
            <div class="mt-4 inline-flex items-center gap-1 text-gold text-[11px] font-semibold
                        tracking-wider uppercase">
              {{ item.category }}
            </div>
          </div>
        </TransitionGroup>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeCategory = ref('Semua')

const lembagaList = [
  { icon: '🏛️', name: 'Yayasan Magnet Rezeki', tagline: 'Satu, Sama, dan Terhubung — penggerak utama program dakwah dan sosial nasional.', category: 'Yayasan' },
  { icon: '🌿', name: 'Yayasan Khoirur Rooziqiin', tagline: 'Satukan asa, umat berdaya — mengelola SDKR, Ziswaf, dan Pesantren.', category: 'Yayasan' },
  { icon: '🎓', name: 'Akademi Magnet Rezeki', tagline: 'Pusat pendidikan yang mencetak Certified Trainer Magnet Rezeki berkualitas.', category: 'Pendidikan' },
  { icon: '🏫', name: 'Pesantren Khoirur Rooziqiin', tagline: 'Pesantren berkembang dengan wakaf dan pendidikan tanpa biaya untuk umat.', category: 'Pendidikan' },
  { icon: '🤝', name: 'Koperasi Magnet Rezeki', tagline: 'Menjadi tuan di negeri sendiri — merchandise, buku, tabungan umroh & haji.', category: 'Bisnis' },
  { icon: '🪙', name: 'PT Dinar Khoirur Rooziqiin', tagline: 'Simpan, Amankan, Muliakan — mensyiarkan emas 24K dalam bentuk Dinar.', category: 'Bisnis' },
  { icon: '✨', name: 'PT Emas Magnet Rezeki', tagline: 'Emaskan impianmu! Solusi investasi emas yang berkah untuk seluruh umat.', category: 'Bisnis' },
  { icon: '🌾', name: 'PT Agrowisata MR', tagline: 'Mengolah anugerah menjadi berkah — wisata, berkebun, dan pengamalan ilmu MR.', category: 'Bisnis' },
  { icon: '🕋', name: 'Azaib Enterprise', tagline: 'Miracle inspiration — Azaibkan harimu lewat layanan umroh, haji, dan wisata islami.', category: 'Bisnis' },
]

const categories = ['Semua', 'Yayasan', 'Pendidikan', 'Bisnis']

const filteredLembaga = computed(() =>
  activeCategory.value === 'Semua'
    ? lembagaList
    : lembagaList.filter(l => l.category === activeCategory.value)
)
</script>

<style scoped>
.card-fade-enter-active, .card-fade-leave-active {
  transition: all 0.3s ease;
}
.card-fade-enter-from {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}
.card-fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
