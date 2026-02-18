<template>
  <section id="korwil" class="py-28 px-6 bg-cream">
    <div class="max-w-7xl mx-auto">

      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
        <div class="reveal">
          <div class="section-tag">Jaringan Wilayah</div>
          <h2 class="section-title text-navy">
            Hadir di Seluruh<br/>
            <span class="text-transparent bg-clip-text bg-gold-gradient">Nusantara & Malaysia</span>
          </h2>
        </div>
        <div class="reveal lg:max-w-xs" style="transition-delay:0.1s">
          <p class="text-navy/55 text-sm leading-relaxed mb-4">
            Dengan motto Satu, Sama, dan Terhubung — lebih dari 22 Koordinator Wilayah
            aktif membangun komunitas Magnet Rezeki di daerahnya masing-masing.
          </p>
          <div class="flex gap-4">
            <div class="bg-navy/5 rounded-xl px-5 py-3 text-center">
              <div class="font-display font-bold text-navy text-2xl">22+</div>
              <div class="text-navy/45 text-xs mt-0.5">Korwil Aktif</div>
            </div>
            <div class="bg-gold/10 rounded-xl px-5 py-3 text-center">
              <div class="font-display font-bold text-gold text-2xl">2</div>
              <div class="text-navy/45 text-xs mt-0.5">Negara</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Pulau groups -->
      <div class="space-y-8 reveal">
        <div
          v-for="group in korwilGroups"
          :key="group.region"
        >
          <div class="flex items-center gap-3 mb-4">
            <span class="text-lg">{{ group.emoji }}</span>
            <span class="font-semibold text-navy/70 text-sm tracking-wide uppercase">{{ group.region }}</span>
            <div class="flex-1 h-px bg-navy/10"></div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div
              v-for="korwil in group.list"
              :key="korwil.name"
              class="group card-base p-4 hover:border-gold/30 hover:shadow-card cursor-default transition-all duration-200"
            >
              <div class="font-semibold text-navy text-xs mb-1 group-hover:text-gold
                          transition-colors duration-200">{{ korwil.name }}</div>
              <div class="text-navy/45 text-[11px] leading-snug">{{ korwil.pic }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const korwilGroups = [
  {
    region: 'Jabodetabek & Banten',
    emoji: '🌆',
    list: [
      { name: 'DKI Jakarta',  pic: 'Yoliandino' },
      { name: 'Banten',       pic: 'Denny Dahlan' },
      { name: 'Sikapura',     pic: 'Bekasi, Karawang, Purwakarta' },
      { name: 'Bocimi',       pic: 'Bogor, Cianjur, Sukabumi' },
      { name: 'Depok',        pic: 'P. Hadi Pradono' },
    ],
  },
  {
    region: 'Jawa Barat & Tengah',
    emoji: '🏝️',
    list: [
      { name: 'Bandung Priangan', pic: 'Nurul Huda' },
      { name: 'Josokla',          pic: 'Jogyakarta, Solo, Klaten' },
      { name: 'Jawa Tengah',      pic: 'Novel Latif' },
      { name: 'Madiun, Ponorogo', pic: 'Syamsuddin' },
    ],
  },
  {
    region: 'Jawa Timur',
    emoji: '🌋',
    list: [
      { name: 'Arema (Malang)',    pic: 'Catur' },
      { name: 'Surapada',          pic: 'Surabaya, Madura & Tapal Kuda' },
      { name: 'Tubojolamogres',    pic: 'Tuban, Bojonegoro, Lamongan' },
    ],
  },
  {
    region: 'Sumatra',
    emoji: '🌿',
    list: [
      { name: 'Aceh',              pic: 'Muhammad Maryudi' },
      { name: 'Sumatra Utara',     pic: "Syafi'i" },
      { name: 'Sumbar & Jambi',    pic: 'Ernawati' },
      { name: 'Riau & Kepri',      pic: 'Elvia Susri' },
      { name: 'Lampung & Palembang', pic: 'Solichen' },
      { name: 'Bengkulu',          pic: 'Elvi Yanuarista' },
    ],
  },
  {
    region: 'Kalimantan, Sulawesi & Timur Indonesia',
    emoji: '🌏',
    list: [
      { name: 'Kalimantan',        pic: 'Taufan Djibril' },
      { name: 'Kaltara',           pic: 'Andy Risma' },
      { name: 'Kalsel',            pic: 'Rosyad' },
      { name: 'Sulampapua',        pic: 'Sulawesi, Maluku, Papua' },
      { name: 'Bali Nusra',        pic: '(Calon Korwil)' },
    ],
  },
  {
    region: 'Internasional',
    emoji: '🇲🇾',
    list: [
      { name: 'Malaysia', pic: 'Korwil Special' },
    ],
  },
]
</script>
