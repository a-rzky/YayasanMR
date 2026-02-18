<template>
  <footer class="bg-[#060e24] text-white/55 pt-16 pb-8 px-6">
    <div class="max-w-7xl mx-auto">

      <!-- Top grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

        <!-- Brand -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3 mb-5">
            <div class="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center
                        font-display font-bold text-navy text-sm">MR</div>
            <div>
              <div class="text-white font-display font-semibold">Yayasan Magnet Rezeki</div>
              <div class="text-gold-light/60 text-[10px] tracking-[0.1em] uppercase mt-0.5">Membangun Nusantara Ajaib</div>
            </div>
          </div>
          <p class="text-sm leading-relaxed max-w-xs mb-6">
            Rukan Graha Depok Mas, Blok B6-7,<br/>
            Jl. Arief Rahman Hakim No. 3,<br/>
            Depok, Jawa Barat 16431
          </p>
          <div class="flex gap-3">
            <a
              v-for="s in socials"
              :key="s.label"
              :href="s.href"
              :title="s.label"
              class="w-9 h-9 bg-white/6 hover:bg-gold/25 rounded-lg flex items-center
                     justify-center text-sm transition-all duration-200 hover:text-white"
            >
              {{ s.icon }}
            </a>
          </div>
        </div>

        <!-- Links -->
        <div v-for="col in footerCols" :key="col.title">
          <h5 class="text-white text-sm font-semibold mb-4">{{ col.title }}</h5>
          <ul class="space-y-2.5">
            <li v-for="link in col.links" :key="link">
              <a href="#" class="text-sm hover:text-white transition-colors duration-150">{{ link }}</a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-3
                  pt-8 border-t border-white/8 text-xs text-white/35">
        <p>© 2024 <span class="text-gold/70">Yayasan Magnet Rezeki</span>. Semua Hak Dilindungi.</p>
        <div class="flex items-center gap-2">
          <span class="text-gold-light/50 text-[10px] tracking-[0.15em] uppercase">Satu · Sama · Terhubung</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const socials = [
  { icon: '▶', label: 'YouTube',   href: '#' },
  { icon: 'f', label: 'Facebook',  href: '#' },
  { icon: '◎', label: 'Instagram', href: '#' },
  { icon: '✈', label: 'Telegram',  href: '#' },
]

const footerCols = [
  {
    title: 'Program',
    links: ['Kajian', 'Seminar', 'Training', 'Camp', 'TFT / CTMR', 'MRBA'],
  },
  {
    title: 'Lembaga',
    links: ['Yayasan MR', 'Akademi MR', 'Koperasi MR', 'PT Dinar KR', 'PT AWMR', 'Azaib Enterprise'],
  },
]
</script>
